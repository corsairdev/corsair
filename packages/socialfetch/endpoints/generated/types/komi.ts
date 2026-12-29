// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type KomiInputs = {
	'komi.getProfile': {
		handle: string;
	};
};
export type KomiOutputs = {
	'komi.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			platform?: 'komi' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			profileUrl?: string | null;
			verified?: boolean | null;
			id?: string | null;
			userId?: string | null;
			firstName?: string | null;
			lastName?: string | null;
			websiteUrl?: string | null;
			fanClubName?: string | null;
			fanClubBenefits?: string | null;
			hasBooking?: boolean | null;
			isActive?: boolean | null;
		} | null;
		links?: Array<{
			id?: string | null;
			title?: string | null;
			url?: string | null;
			type?: string | null;
			thumbnailUrl?: string | null;
			position?: number | null;
			section?: {
				id?: string | null;
				title?: string | null;
			} | null;
			group?: {
				id?: string | null;
				title?: string | null;
			} | null;
		}> | null;
		socials?: Array<{
			platform?: string | null;
			url?: string | null;
		}> | null;
		sections?: Array<{
			id?: string | null;
			type?: string | null;
			title?: string | null;
			position?: number | null;
			group?: {
				id?: string | null;
				title?: string | null;
			} | null;
			itemCount?: number | null;
		}> | null;
		products?: Array<{
			id?: string | null;
			title?: string | null;
			url?: string | null;
			price?: number | null;
			currency?: string | null;
			thumbnailUrl?: string | null;
			position?: number | null;
			section?: {
				id?: string | null;
				title?: string | null;
			} | null;
			group?: {
				id?: string | null;
				title?: string | null;
			} | null;
		}> | null;
		videos?: Array<{
			id?: string | null;
			platform?: 'youtube' | 'tiktok' | (string & {}) | null;
			url?: string | null;
			title?: string | null;
			thumbnailUrl?: string | null;
			authorName?: string | null;
			position?: number | null;
			section?: {
				id?: string | null;
				title?: string | null;
			} | null;
			group?: {
				id?: string | null;
				title?: string | null;
			} | null;
		}> | null;
		music?: Array<{
			id?: string | null;
			title?: string | null;
			kind?: string | null;
			artists?: Array<string> | null;
			albumName?: string | null;
			releaseYear?: number | null;
			imageUrl?: string | null;
			previewUrl?: string | null;
			isrc?: string | null;
			upc?: string | null;
			links?: Array<{
				platform?: string | null;
				url?: string | null;
			}> | null;
			position?: number | null;
			section?: {
				id?: string | null;
				title?: string | null;
			} | null;
			group?: {
				id?: string | null;
				title?: string | null;
			} | null;
		}> | null;
		podcasts?: Array<{
			id?: string | null;
			title?: string | null;
			show?: string | null;
			publisher?: string | null;
			imageUrl?: string | null;
			previewUrl?: string | null;
			links?: Array<{
				platform?: string | null;
				url?: string | null;
			}> | null;
			position?: number | null;
			section?: {
				id?: string | null;
				title?: string | null;
			} | null;
			group?: {
				id?: string | null;
				title?: string | null;
			} | null;
		}> | null;
		events?: Array<{
			id?: string | null;
			title?: string | null;
			startsAt?: string | null;
			venueName?: string | null;
			location?: string | null;
			ticketUrl?: string | null;
			soldOut?: boolean | null;
			position?: number | null;
			section?: {
				id?: string | null;
				title?: string | null;
			} | null;
			group?: {
				id?: string | null;
				title?: string | null;
			} | null;
		}> | null;
		texts?: Array<{
			id?: string | null;
			content?: string | null;
			position?: number | null;
			section?: {
				id?: string | null;
				title?: string | null;
			} | null;
			group?: {
				id?: string | null;
				title?: string | null;
			} | null;
		}> | null;
	}>;
};
