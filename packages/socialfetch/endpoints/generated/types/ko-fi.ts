// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
// `unknown`: Social Fetch's spec leaves these values open, such as scraped page data or the
// parameters of whichever endpoint a job or monitor runs.
export type Author = {
	id?: string | null;
	name?: string | null;
	handle?: string | null;
	avatarUrl?: string | null;
};
export type Item = {
	id?: string | null;
	title?: string | null;
	image?: {
		url?: string | null;
		alt?: string | null;
	} | null;
	access?: 'public' | 'restricted' | (string & {}) | null;
	imageCount?: number | null;
};
export type Membership = {
	unlockable?: {
		posts?: number | null;
		galleryItems?: number | null;
		shopItems?: number | null;
		commissions?: number | null;
		discounts?: number | null;
		polls?: number | null;
	} | null;
};
export type Page = {
	page?: number | null;
	start?: number | null;
	returned?: number | null;
	hasMore?: boolean | null;
	nextPage?: number | null;
	nextCursor?: string | null;
	total?: number | null;
};
export type KoFiInputs = {
	'koFi.getAlbum': {
		slug: string;
		cursor?: string;
	};
	'koFi.getGalleryItem': {
		id: string | number;
	};
	'koFi.getPost': {
		slug: string;
	};
	'koFi.getProfile': {
		handle: string;
	};
	'koFi.getShopItem': {
		alias: string;
	};
	'koFi.listAlbums': {
		handle: string;
	};
	'koFi.listComments': {
		slug: string;
		cursor?: string;
		labels?: boolean;
	};
	'koFi.listCommissions': {
		handle: string;
		query?: string;
		page?: number | null;
		limit?: number;
		cursor?: string;
	};
	'koFi.listGallery': {
		handle: string;
		cursor?: string;
	};
	'koFi.listPosts': {
		handle: string;
		type?: 'updates' | 'posts' | 'images' | 'videos' | 'audio' | 'polls';
		access?: 'public' | 'supporters' | 'members';
		tag?: string;
		page?: number | null;
		cursor?: string;
	};
	'koFi.listShopItems': {
		handle: string;
		category?: number | null;
		query?: string;
		page?: number | null;
		limit?: number;
		cursor?: string;
	};
	'koFi.listSupporters': {
		handle: string;
	};
	'koFi.listTiers': {
		handle: string;
	};
};
export type KoFiOutputs = {
	'koFi.getAlbum': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		album?: {
			id?: string | null;
			slug?: string | null;
			title?: string | null;
			url?: string | null;
			items?: Array<Item> | null;
		} | null;
		page?: Page | null;
	}>;
	'koFi.getGalleryItem': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		item?: {
			id?: string | null;
			url?: string | null;
			title?: string | null;
			description?: string | null;
			owner?: {
				id?: string | null;
				name?: string | null;
			} | null;
			postedAtRelative?: string | null;
			images?: Array<{
				url?: string | null;
				highResUrl?: string | null;
				alt?: string | null;
			}> | null;
			access?: 'public' | 'restricted' | (string & {}) | null;
			likes?: number | null;
		} | null;
	}>;
	'koFi.getPost': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		post?: {
			id?: string | null;
			slug?: string | null;
			url?: string | null;
			title?: string | null;
			author?: {
				id?: string | null;
				name?: string | null;
				handle?: string | null;
			} | null;
			postedAt?: string | null;
			bodyHtml?: string | null;
			bodyText?: string | null;
			image?: {
				url?: string | null;
				alt?: string | null;
			} | null;
			tags?: Array<string> | null;
			access?: 'public' | 'restricted' | (string & {}) | null;
			embeds?: number | null;
			likes?: number | null;
			commentCount?: number | null;
		} | null;
	}>;
	'koFi.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			id?: string | null;
			handle?: string | null;
			name?: string | null;
			avatarUrl?: string | null;
			coverUrl?: string | null;
			isGold?: boolean | null;
			followers?: {
				kind?: 'followers' | 'supporters' | (string & {}) | null;
				count?: number | null;
				approximate?: boolean | null;
			} | null;
			pageMode?:
				| 'tip'
				| 'membership'
				| 'shop'
				| 'commissions'
				| 'supporter'
				| (string & {})
				| null
				| null;
			bio?: string | null;
			website?: string | null;
			socials?: Array<{
				platform?: string | null;
				url?: string | null;
				label?: string | null;
			}> | null;
			tags?: Array<string> | null;
			goal?: {
				title?: string | null;
				percent?: number | null;
				description?: string | null;
			} | null;
			badges?: Array<string> | null;
			commissions?: {
				slotsText?: string | null;
				slotsLeft?: number | null;
			} | null;
			support?: {
				currency?: string | null;
				itemName?: string | null;
				actionLabel?: string | null;
				unitAmount?: number | null;
				minimumAmount?: number | null;
				suggestedAmounts?: Array<number> | null;
				recurring?: boolean | null;
				discordRewards?: boolean | null;
				discordRewardsSubscribersOnly?: boolean | null;
			} | null;
			membership?: Membership | null;
			og?: {
				title?: string | null;
				description?: string | null;
				imageUrl?: string | null;
			} | null;
		} | null;
	}>;
	'koFi.getShopItem': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		item?: {
			id?: string | null;
			alias?: string | null;
			url?: string | null;
			name?: string | null;
			description?: string | null;
			price?: number | null;
			currency?: string | null;
			images?: Array<string> | null;
			payWhatYouWant?: boolean | null;
			soldOut?: boolean | null;
			soldText?: string | null;
			stockText?: string | null;
			stockRemaining?: number | null;
			unlocksContent?: boolean | null;
			maxQuantity?: number | null;
			shipsTo?: Array<string> | null;
			shippingFees?: Array<{
				country?: string | null;
				fee?: number | null;
			}> | null;
			categories?: Array<number> | null;
			discountPercent?: number | null;
			contents?: Array<string> | null;
			variations?: Array<{
				id?: string | null;
				name?: string | null;
				order?: number | null;
				itemsAvailable?: number | null;
				costNormalized?: number | null;
				previewIndex?: number | null;
			}> | null;
			seller?: {
				id?: string | null;
				name?: string | null;
			} | null;
		} | null;
	}>;
	'koFi.listAlbums': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		id?: string | null;
		handle?: string | null;
		name?: string | null;
		albums?: Array<{
			id?: string | null;
			slug?: string | null;
			title?: string | null;
			coverUrl?: string | null;
			url?: string | null;
		}> | null;
	}>;
	'koFi.listComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		slug?: string | null;
		comments?: Array<{
			id?: string | null;
			text?: string | null;
			author?: Author | null;
			postedAt?: string | null;
			likes?: number | null;
			parentId?: string | null;
			replyTo?: {
				name?: string | null;
				id?: string | null;
			} | null;
			replies?: Array<{
				id?: string | null;
				text?: string | null;
				author?: Author | null;
				postedAt?: string | null;
				likes?: number | null;
				parentId?: string | null;
				replyTo?: {
					name?: string | null;
					id?: string | null;
				} | null;
				replies?: Array<unknown> | null;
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
	'koFi.listCommissions': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		id?: string | null;
		handle?: string | null;
		name?: string | null;
		currency?: string | null;
		items?: Array<{
			id?: string | null;
			alias?: string | null;
			url?: string | null;
			name?: string | null;
			descriptionPreview?: string | null;
			price?: number | null;
			currency?: string | null;
			images?: Array<string> | null;
			soldOut?: boolean | null;
			stockRemaining?: number | null;
			soldCount?: number | null;
			payWhatYouWant?: boolean | null;
			requiresShipping?: boolean | null;
			access?: 'public' | 'members' | 'supporters' | (string & {}) | null;
			discountPercent?: number | null;
			categoryIds?: Array<number> | null;
			addOns?: boolean | null;
			previews?: Array<{
				displayUrl?: string | null;
				thumbnailUrl?: string | null;
				width?: number | null;
				height?: number | null;
			}> | null;
			requiredTiers?: Array<Record<string, unknown>> | null;
			waitlist?: boolean | null;
			open?: boolean | null;
		}> | null;
		page?: Page | null;
	}>;
	'koFi.listGallery': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		id?: string | null;
		handle?: string | null;
		name?: string | null;
		items?: Array<Item> | null;
		page?: Page | null;
	}>;
	'koFi.listPosts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		id?: string | null;
		handle?: string | null;
		name?: string | null;
		posts?: Array<{
			id?: string | null;
			type?: 'post' | 'image' | 'message' | 'poll' | (string & {}) | null;
			pinned?: boolean | null;
			relativeTime?: string | null;
			title?: string | null;
			excerpt?: string | null;
			url?: string | null;
			slug?: string | null;
			galleryItemId?: string | null;
			image?: {
				url?: string | null;
				alt?: string | null;
			} | null;
			likes?: number | null;
			commentCount?: number | null;
			access?: 'supporters' | 'members' | (string & {}) | null | null;
		}> | null;
		page?: Page | null;
	}>;
	'koFi.listShopItems': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		id?: string | null;
		handle?: string | null;
		name?: string | null;
		currency?: string | null;
		items?: Array<{
			id?: string | null;
			alias?: string | null;
			url?: string | null;
			name?: string | null;
			descriptionPreview?: string | null;
			price?: number | null;
			currency?: string | null;
			images?: Array<string> | null;
			soldOut?: boolean | null;
			stockRemaining?: number | null;
			soldCount?: number | null;
			payWhatYouWant?: boolean | null;
			requiresShipping?: boolean | null;
			access?: 'public' | 'members' | 'supporters' | (string & {}) | null;
			discountPercent?: number | null;
			categoryIds?: Array<number> | null;
		}> | null;
		page?: Page | null;
	}>;
	'koFi.listSupporters': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		id?: string | null;
		handle?: string | null;
		name?: string | null;
		supporters?: Array<{
			id?: string | null;
			name?: string | null;
			avatarUrl?: string | null;
			rank?: number | null;
		}> | null;
	}>;
	'koFi.listTiers': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		id?: string | null;
		handle?: string | null;
		name?: string | null;
		currency?: string | null;
		membership?: Membership | null;
		tiers?: Array<{
			id?: string | null;
			name?: string | null;
			pricePerMonth?: number | null;
			description?: string | null;
			benefits?: Array<string> | null;
			spotsAvailable?: number | null;
			images?: Array<string> | null;
			activeMembers?: number | null;
		}> | null;
	}>;
};
