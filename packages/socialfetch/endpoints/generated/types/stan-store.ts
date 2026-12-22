// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Link = {
	url?: string | null;
	embedUrl?: string | null;
	embedType?: string | null;
	isFunnel?: boolean | null;
};
export type Price = {
	amount?: number | null;
	currency?: string | null;
	saleAmount?: number | null;
	interval?: string | null;
	membershipDuration?: number | null;
	installments?: {
		enabled?: boolean | null;
		amount?: number | null;
		count?: number | null;
		interval?: string | null;
	} | null;
	discountCodesAvailable?: boolean | null;
};
export type Product = {
	id?: number | null;
	productId?: number | null;
	slug?: string | null;
	type?:
		| 'digital_download'
		| 'course'
		| 'meeting'
		| 'webinar'
		| 'membership'
		| 'community'
		| 'fulfillment'
		| 'lead_magnet'
		| 'link'
		| 'referral_link'
		| 'other'
		| (string & {})
		| null;
	title?: string | null;
	description?: string | null;
	descriptionLinks?: Array<{
		text?: string | null;
		url?: string | null;
	}> | null;
	descriptionImages?: Array<string> | null;
	imageUrl?: string | null;
	tagline?: string | null;
	buttonText?: string | null;
	cardImageUrl?: string | null;
	price?: Price | null;
	link?: Link | null;
	paymentOptions?: {
		afterpay?: boolean | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	order?: number | null;
	listed?: boolean | null;
	section?: {
		id?: number | null;
		title?: string | null;
	} | null;
	inventory?: {
		managed?: boolean | null;
		stock?: number | null;
		lowStockThreshold?: number | null;
	} | null;
	questions?: Array<{
		text?: string | null;
		type?: string | null;
		required?: boolean | null;
		options?: Array<string> | null;
	}> | null;
	reviews?: Array<{
		author?: string | null;
		text?: string | null;
		rating?: number | null;
		imageUrl?: string | null;
	}> | null;
	course?: {
		lessons?: Array<{
			title?: string | null;
			dripped?: boolean | null;
		}> | null;
	} | null;
	meeting?: {
		kind?: string | null;
		durationMinutes?: number | null;
		timezone?: string | null;
		platform?: string | null;
		attendeesLimit?: number | null;
		bufferBeforeMinutes?: number | null;
		bufferAfterMinutes?: number | null;
		minNoticeHours?: number | null;
		bookingWindowDays?: number | null;
		bookingSlug?: string | null;
		weeklyAvailability?: Array<{
			weekday?: number | null;
			ranges?: Array<{
				start?: string | null;
				end?: string | null;
			}> | null;
		}> | null;
	} | null;
	webinar?: {
		durationMinutes?: number | null;
		timezone?: string | null;
		platform?: string | null;
		attendeesLimit?: number | null;
		bookingSlug?: string | null;
		price?: Price | null;
		sessions?: Array<{
			date?: string | null;
			time?: string | null;
			bookedSeats?: number | null;
			availableSeats?: number | null;
		}> | null;
	} | null;
	upsell?: {
		enabled?: boolean | null;
		productId?: number | null;
		headline?: string | null;
		description?: string | null;
		buttonText?: string | null;
		imageUrl?: string | null;
	} | null;
	affiliate?: {
		enabled?: boolean | null;
		commissionPercent?: number | null;
		termsText?: string | null;
	} | null;
	communityEnabled?: boolean | null;
	ctaHeading?: string | null;
	ctaButtonText?: string | null;
};
export type Product2 = {
	id?: number | null;
	productId?: number | null;
	slug?: string | null;
	type?:
		| 'digital_download'
		| 'course'
		| 'meeting'
		| 'webinar'
		| 'membership'
		| 'community'
		| 'fulfillment'
		| 'lead_magnet'
		| 'link'
		| 'referral_link'
		| 'other'
		| (string & {})
		| null;
	title?: string | null;
	description?: string | null;
	descriptionLinks?: Array<{
		text?: string | null;
		url?: string | null;
	}> | null;
	descriptionImages?: Array<string> | null;
	imageUrl?: string | null;
	tagline?: string | null;
	buttonText?: string | null;
	cardImageUrl?: string | null;
	price?: Price | null;
	link?: Link | null;
	paymentOptions?: {
		afterpay?: boolean | null;
	} | null;
	createdAt?: string | null;
	updatedAt?: string | null;
	order?: number | null;
	listed?: boolean | null;
	section?: {
		id?: number | null;
		title?: string | null;
	} | null;
};
export type StanStoreInputs = {
	'stanStore.getAvailability': {
		handle: string;
		slug: string;
		timezone?: string;
		startDate?: string;
		endDate?: string;
	};
	'stanStore.getCreator': {
		handle: string;
	};
	'stanStore.getProduct': {
		handle: string;
		slug: string;
	};
	'stanStore.listCreators': {
		cursor?: string;
		limit?: number;
		prefix?: string;
		hasProducts?: boolean;
	};
	'stanStore.listProducts': {
		handle: string;
	};
};
export type StanStoreOutputs = {
	'stanStore.getAvailability': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		reason?: 'never_existed' | 'deleted' | (string & {}) | null | null;
		handle?: string | null;
		productSlug?: string | null;
		product?: Product | null;
		kind?: 'meeting' | 'webinar' | 'none' | (string & {}) | null;
		timezone?: string | null;
		startDate?: string | null;
		endDate?: string | null;
		slots?: Array<{
			start?: string | null;
			end?: string | null;
		}> | null;
		sessions?: Array<{
			start?: string | null;
			end?: string | null;
			timezone?: string | null;
			availableSeats?: number | null;
			bookedSeats?: number | null;
		}> | null;
	}>;
	'stanStore.getCreator': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		reason?: 'never_existed' | 'deleted' | (string & {}) | null | null;
		profile?: {
			platform?: 'stan-store' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			profileUrl?: string | null;
			verified?: boolean | null;
		} | null;
		socials?: Array<{
			platform?: string | null;
			url?: string | null;
		}> | null;
		paymentMethods?: Array<'stripe' | 'paypal' | (string & {})> | null;
		language?: string | null;
		currency?: string | null;
		termsText?: string | null;
		storeId?: number | null;
		storeName?: string | null;
		sections?: Array<{
			id?: number | null;
			order?: number | null;
			title?: string | null;
			productIds?: Array<number> | null;
		}> | null;
		products?: Array<Product2> | null;
	}>;
	'stanStore.getProduct': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		reason?: 'never_existed' | 'deleted' | (string & {}) | null | null;
		handle?: string | null;
		profileUrl?: string | null;
		product?: Product | null;
	}>;
	'stanStore.listCreators': SocialfetchResult<{
		lookupStatus?: 'found' | (string & {}) | null;
		creators?: Array<{
			handle?: string | null;
			profileUrl?: string | null;
			productPageCount?: number | null;
		}> | null;
		page?: {
			hasMore?: boolean | null;
			nextCursor?: string | null;
		} | null;
	}>;
	'stanStore.listProducts': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		reason?: 'never_existed' | 'deleted' | (string & {}) | null | null;
		handle?: string | null;
		profileUrl?: string | null;
		products?: Array<Product2> | null;
		productPageCount?: number | null;
		includesUnlisted?: false | null;
	}>;
};
