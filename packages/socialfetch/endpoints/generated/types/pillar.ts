// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type PillarInputs = {
	'pillar.getProfile': {
		handle: string;
	};
};
export type PillarOutputs = {
	'pillar.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			platform?: 'pillar' | (string & {}) | null;
			handle?: string | null;
			displayName?: string | null;
			bio?: string | null;
			avatarUrl?: string | null;
			profileUrl?: string | null;
			verified?: boolean | null;
			id?: string | null;
			tagline?: string | null;
			location?: string | null;
			bannerImageUrl?: string | null;
			createdAt?: string | null;
		} | null;
		links?: Array<{
			id?: string | null;
			title?: string | null;
			url?: string | null;
			type?: string | null;
			thumbnailUrl?: string | null;
			position?: number | null;
			description?: string | null;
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
		}> | null;
		products?: Array<{
			id?: string | null;
			title?: string | null;
			description?: string | null;
			url?: string | null;
			price?: number | null;
			currency?: string | null;
			thumbnailUrl?: string | null;
			brandName?: string | null;
			brandUrl?: string | null;
			rating?: number | null;
			reviewCount?: number | null;
			position?: number | null;
			group?: {
				id?: string | null;
				title?: string | null;
			} | null;
		}> | null;
		offers?: Array<{
			id?: string | null;
			kind?:
				| 'digital_product'
				| 'digital_course'
				| 'experience'
				| 'fan_request'
				| (string & {})
				| null;
			title?: string | null;
			description?: string | null;
			price?: number | null;
			discountedPrice?: number | null;
			currency?: string | null;
			imageUrl?: string | null;
			position?: number | null;
			group?: {
				id?: string | null;
				title?: string | null;
			} | null;
		}> | null;
		videos?: Array<{
			id?: string | null;
			title?: string | null;
			description?: string | null;
			url?: string | null;
			position?: number | null;
			group?: {
				id?: string | null;
				title?: string | null;
			} | null;
		}> | null;
		embeds?: Array<{
			id?: string | null;
			title?: string | null;
			url?: string | null;
			position?: number | null;
			group?: {
				id?: string | null;
				title?: string | null;
			} | null;
		}> | null;
		mediaKit?: {
			url?: string | null;
			gated?: boolean | null;
			brandCollaborations?: Array<{
				id?: string | null;
				brandName?: string | null;
				brandUrl?: string | null;
				logoUrl?: string | null;
				projectName?: string | null;
				projectDescription?: string | null;
			}> | null;
		} | null;
	}>;
};
