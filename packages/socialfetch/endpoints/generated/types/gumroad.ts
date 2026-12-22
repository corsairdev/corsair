// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Categorie = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	parentId?: string | null;
	path?: string | null;
};
export type CommentsPage = {
	number?: number | null;
	totalPages?: number | null;
	totalItems?: number | null;
	hasMore?: boolean | null;
	nextCursor?: string | null;
	moreVia?: string | null;
};
export type Creator = {
	id?: string | null;
	username?: string | null;
	name?: string | null;
	url?: string | null;
	avatarUrl?: string | null;
	isVerified?: boolean | null;
};
export type Creator2 = {
	id?: string | null;
	username?: string | null;
	name?: string | null;
	url?: string | null;
};
export type Facet = {
	tags?: Array<{
		name?: string | null;
		count?: number | null;
	}> | null;
	fileTypes?: Array<{
		name?: string | null;
		count?: number | null;
	}> | null;
	attributes?: Array<{
		name?: string | null;
		label?: string | null;
		filters?: Array<{
			key?: string | null;
			label?: string | null;
			count?: number | null;
		}> | null;
	}> | null;
};
export type Item = {
	id?: string | null;
	product?: Product | null;
	option?: string | null;
	recurrence?: string | null;
	quantity?: number | null;
	rent?: boolean | null;
	addedAt?: string | null;
	purchasable?: boolean | null;
	giftable?: boolean | null;
};
export type Label = {
	question?: boolean | null;
	complaint?: boolean | null;
	purchaseIntent?: boolean | null;
	sponsored?: boolean | null;
	sentiment?: 'positive' | 'neutral' | 'negative' | (string & {}) | null;
};
export type Landing = {
	name?: string | null;
	description?: string | null;
	imageUrl?: string | null;
	creatorId?: string | null;
};
export type Page = {
	number?: number | null;
	totalPages?: number | null;
	totalItems?: number | null;
	hasMore?: boolean | null;
	nextCursor?: string | null;
	moreVia?: string | null;
};
export type Post = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	publishedAt?: string | null;
	truncatedDescription?: string | null;
};
export type Price = {
	amount?: number | null;
	currency?: string | null;
	formatted?: string | null;
	originalAmount?: number | null;
	payWhatYouWant?: boolean | null;
	suggestedAmount?: number | null;
	defaultAmount?: number | null;
};
export type Product = {
	id?: string | null;
	permalink?: string | null;
	name?: string | null;
	type?: string | null;
	url?: string | null;
	thumbnailUrl?: string | null;
	coverUrl?: string | null;
	summary?: string | null;
	creator?: Creator | null;
	ratings?: {
		average?: number | null;
		count?: number | null;
	} | null;
	price?: Price | null;
	saleLabel?: string | null;
	stock?: Stock | null;
	subscription?: {
		recurrence?: string | null;
		durationInMonths?: number | null;
	} | null;
};
export type Reputation = {
	average?: number | null;
	count?: number | null;
	productsCount?: number | null;
};
export type Stock = {
	remaining?: number | null;
	quantityEnabled?: boolean | null;
	isLimited?: boolean | null;
};
export type GumroadInputs = {
	'gumroad.getCreator': {
		creator: string;
	};
	'gumroad.getPost': {
		url?: string;
		creator?: string;
		slug?: string;
	};
	'gumroad.getProduct': {
		url?: string;
		creator?: string;
		permalink?: string;
	};
	'gumroad.getProductDetails': {
		url?: string;
		creator?: string;
		permalink?: string;
	};
	'gumroad.getWishlist': {
		url: string;
	};
	'gumroad.listCategories': Record<string, never>;
	'gumroad.listCreatorPosts': {
		creator: string;
	};
	'gumroad.listCreatorProducts': {
		creator: string;
		sectionId?: string | number;
		sort?:
			| 'featured'
			| 'newest'
			| 'highest_rated'
			| 'most_reviewed'
			| 'price_asc'
			| 'price_desc'
			| 'curated'
			| 'hot_and_new';
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'gumroad.listPostComments': {
		postId: string | number;
		creator: string;
		page?: number;
		cursor?: string;
		labels?: boolean;
	};
	'gumroad.listProductCallSlots': {
		url?: string;
		creator?: string;
		permalink?: string;
	};
	'gumroad.listProductRelated': {
		productIds: Array<string | number> | string;
		limit?: number;
	};
	'gumroad.listProductReviews': {
		productId: string | number;
		page?: number;
		cursor?: string;
		labels?: boolean;
	};
	'gumroad.listSearchSuggestions': {
		query?: string;
	};
	'gumroad.listWishlistItems': {
		wishlistId: string | number;
		owner: string;
		page?: number;
		cursor?: string;
	};
	'gumroad.search': {
		query?: string;
		sort?:
			| 'featured'
			| 'newest'
			| 'highest_rated'
			| 'most_reviewed'
			| 'price_asc'
			| 'price_desc'
			| 'curated'
			| 'hot_and_new';
		category?: string;
		tags?: Array<string> | string;
		fileTypes?: Array<string> | string;
		minPrice?: number | null;
		maxPrice?: number | null;
		minRating?: number;
		attributeFilters?: Array<string> | string;
		page?: number;
		limit?: number;
		cursor?: string;
	};
	'gumroad.searchTags': {
		query?: string;
	};
};
export type GumroadOutputs = {
	'gumroad.getCreator': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		creator?: {
			id?: string | null;
			username?: string | null;
			name?: string | null;
			url?: string | null;
			avatarUrl?: string | null;
			bio?: string | null;
			isVerified?: boolean | null;
			socials?: {
				twitter?: string | null;
				youtubeChannelId?: string | null;
			} | null;
			reputation?: Reputation | null;
			tabs?: Array<{
				name?: string | null;
				sections?: Array<string> | null;
			}> | null;
			sections?: Array<{
				id?: string | null;
				header?: string | null;
				type?:
					| 'products'
					| 'posts'
					| 'text'
					| 'subscribe'
					| 'featuredProduct'
					| 'unknown'
					| (string & {})
					| null;
				rawType?: string | null;
				total?: number | null;
				products?: Array<Product> | null;
				facets?: Facet | null;
				posts?: Array<Post> | null;
				text?: string | null;
				buttonLabel?: string | null;
				featuredProduct?: Product | null;
			}> | null;
			layout?: 'profile' | 'landing' | (string & {}) | null;
			landing?: Landing | null;
		} | null;
	}>;
	'gumroad.getPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: {
			id?: string | null;
			slug?: string | null;
			title?: string | null;
			bodyHtml?: string | null;
			publishedAt?: string | null;
			creator?: Creator2 | null;
			recentPosts?: Array<Post> | null;
			commentsEnabled?: boolean | null;
			comments?: Array<{
				id?: string | null;
				parentId?: string | null;
				depth?: number | null;
				body?: string | null;
				bodyHtml?: string | null;
				author?: {
					name?: string | null;
					avatarUrl?: string | null;
				} | null;
				postedAt?: string | null;
			}> | null;
			commentsPage?: CommentsPage | null;
		} | null;
	}>;
	'gumroad.getProduct': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		product?: {
			id?: string | null;
			permalink?: string | null;
			name?: string | null;
			type?: string | null;
			url?: string | null;
			thumbnailUrl?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			creator?: Creator | null;
			price?: Price | null;
			subscription?: {
				isRecurring?: boolean | null;
				isTiered?: boolean | null;
				recurrences?: {
					default?: string | null;
					enabled?: Array<{
						id?: string | null;
						recurrence?: string | null;
						priceAmount?: number | null;
					}> | null;
				} | null;
				freeTrial?: unknown;
			} | null;
			descriptionHtml?: string | null;
			description?: string | null;
			summary?: string | null;
			media?: Array<{
				type?: string | null;
				url?: string | null;
				originalUrl?: string | null;
				thumbnailUrl?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
			attributes?: Array<{
				name?: string | null;
				value?: string | null;
			}> | null;
			ratings?: {
				average?: number | null;
				count?: number | null;
				distribution?: Array<number> | null;
			} | null;
			reviews?: Array<{
				id?: string | null;
				rating?: number | null;
				body?: string | null;
				postedAt?: string | null;
				author?: {
					name?: string | null;
					avatarUrl?: string | null;
				} | null;
				creatorReply?: {
					body?: string | null;
				} | null;
				isNew?: boolean | null;
			}> | null;
			salesCount?: number | null;
			options?: Array<{
				id?: string | null;
				name?: string | null;
				description?: string | null;
				priceDifference?: number | null;
				isPwyw?: boolean | null;
				quantityLeft?: number | null;
				durationInMinutes?: number | null;
				recurrencePriceValues?: Record<
					string,
					{
						amount?: number | null;
						suggestedAmount?: number | null;
					}
				> | null;
			}> | null;
			stock?: Stock | null;
			isPhysical?: boolean | null;
			refundPolicy?: {
				title?: string | null;
				finePrint?: string | null;
				updatedAt?: string | null;
			} | null;
		} | null;
	}>;
	'gumroad.getProductDetails': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		details?: {
			productId?: string | null;
			layout?: 'product' | 'landing' | (string & {}) | null;
			fileSummaries?: {
				product?: {
					formats?: Array<string> | null;
					count?: number | null;
					totalSize?: number | null;
				} | null;
				options?: Array<{
					formats?: Array<string> | null;
					count?: number | null;
					totalSize?: number | null;
					optionId?: string | null;
				}> | null;
			} | null;
			previewFiles?: Array<{
				id?: string | null;
				name?: string | null;
				extension?: string | null;
				fileSize?: number | null;
				url?: string | null;
				status?: string | null;
			}> | null;
			bundleItems?: Array<{
				id?: string | null;
				name?: string | null;
				price?: string | null;
				quantity?: number | null;
				type?: string | null;
				ratings?: {
					average?: number | null;
					count?: number | null;
				} | null;
				thumbnailUrl?: string | null;
				url?: string | null;
				variant?: string | null;
			}> | null;
			payWhatYouWant?: {
				suggestedAmount?: number | null;
				defaultAmount?: number | null;
			} | null;
			sellerReputation?: Reputation | null;
			salesCount?: number | null;
			longUrl?: string | null;
			durationInMonths?: number | null;
			installmentPlan?: {
				numberOfInstallments?: number | null;
				recurrence?: string | null;
			} | null;
			collaborator?: {
				id?: string | null;
				name?: string | null;
				url?: string | null;
				avatarUrl?: string | null;
				isVerified?: boolean | null;
			} | null;
			flags?: {
				isStreamOnly?: boolean | null;
				isLicensed?: boolean | null;
			} | null;
			landing?: Landing | null;
		} | null;
	}>;
	'gumroad.getWishlist': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wishlist?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			url?: string | null;
			owner?: {
				name?: string | null;
				url?: string | null;
				avatarUrl?: string | null;
			} | null;
			items?: Array<Item> | null;
			page?: Page | null;
		} | null;
	}>;
	'gumroad.listCategories': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		categories?: Array<Categorie> | null;
		roots?: Array<Categorie> | null;
		total?: number | null;
	}>;
	'gumroad.listCreatorPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		creator?: Creator2 | null;
		posts?: Array<Post> | null;
		truncated?: boolean | null;
	}>;
	'gumroad.listCreatorProducts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		creator?: Creator2 | null;
		sectionId?: string | null;
		sections?: Array<{
			id?: string | null;
			header?: string | null;
			total?: number | null;
		}> | null;
		products?: Array<Product> | null;
		facets?: Facet | null;
		page?: {
			from?: number | null;
			size?: number | null;
			hasMore?: boolean | null;
			nextCursor?: string | null;
			truncated?: boolean | null;
			sectionId?: string | null;
			sectionHeader?: string | null;
		} | null;
		sort?: string | null;
	}>;
	'gumroad.listPostComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		postId?: string | null;
		creator?: string | null;
		comments?: Array<{
			id?: string | null;
			parentId?: string | null;
			depth?: number | null;
			body?: string | null;
			bodyHtml?: string | null;
			author?: {
				name?: string | null;
				avatarUrl?: string | null;
			} | null;
			postedAt?: string | null;
			labels?: Label | null;
		}> | null;
		page?: CommentsPage | null;
	}>;
	'gumroad.listProductCallSlots': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		creator?: string | null;
		permalink?: string | null;
		slots?: Array<{
			start?: string | null;
			end?: string | null;
		}> | null;
	}>;
	'gumroad.listProductRelated': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		productIds?: Array<string> | null;
		limit?: number | null;
		products?: Array<{
			id?: string | null;
			permalink?: string | null;
			name?: string | null;
			type?: string | null;
			url?: string | null;
			thumbnailUrl?: string | null;
			coverUrl?: string | null;
			summary?: string | null;
			creator?: Creator | null;
			ratings?: {
				average?: number | null;
				count?: number | null;
			} | null;
			price?: Price | null;
			saleLabel?: string | null;
			stock?: Stock | null;
			subscription?: {
				recurrence?: string | null;
				durationInMonths?: number | null;
			} | null;
			coPurchase?: boolean | null;
		}> | null;
	}>;
	'gumroad.listProductReviews': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		productId?: string | null;
		reviews?: Array<{
			id?: string | null;
			rating?: number | null;
			body?: string | null;
			postedAt?: string | null;
			author?: {
				name?: string | null;
				avatarUrl?: string | null;
			} | null;
			creatorReply?: {
				body?: string | null;
			} | null;
			isNew?: boolean | null;
			labels?: Label | null;
		}> | null;
		page?: Page | null;
	}>;
	'gumroad.listSearchSuggestions': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		query?: string | null;
		products?: Array<{
			name?: string | null;
			url?: string | null;
			sellerName?: string | null;
			thumbnailUrl?: string | null;
		}> | null;
	}>;
	'gumroad.listWishlistItems': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		wishlistId?: string | null;
		owner?: string | null;
		items?: Array<Item> | null;
		page?: Page | null;
	}>;
	'gumroad.search': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		query?: string | null;
		sort?: string | null;
		category?: string | null;
		total?: number | null;
		truncated?: boolean | null;
		facets?: Facet | null;
		products?: Array<Product> | null;
		page?: {
			from?: number | null;
			size?: number | null;
			hasMore?: boolean | null;
			nextCursor?: string | null;
			truncated?: boolean | null;
		} | null;
	}>;
	'gumroad.searchTags': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		query?: string | null;
		tags?: Array<{
			name?: string | null;
			humanizedName?: string | null;
			uses?: number | null;
		}> | null;
	}>;
};
