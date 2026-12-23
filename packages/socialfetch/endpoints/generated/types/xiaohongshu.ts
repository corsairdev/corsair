// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
import type { SocialfetchResult } from '../../../envelope';
export type Mention = {
	id?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	url?: string | null;
};
export type Page = {
	hasMore?: boolean | null;
	nextCursor?: string | null;
	truncated?: boolean | null;
	total?: number | null;
};
export type XiaohongshuInputs = {
	'xiaohongshu.getNote': {
		noteId: string | number;
		xsecToken?: string;
	};
	'xiaohongshu.getProfile': {
		profileId: string | number;
	};
	'xiaohongshu.listNoteComments': {
		noteId: string | number;
		xsecToken?: string;
		labels?: boolean;
	};
	'xiaohongshu.listProfileNotes': {
		profileId: string | number;
	};
};
export type XiaohongshuOutputs = {
	'xiaohongshu.getNote': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		note?: {
			id?: string | null;
			url?: string | null;
			type?: 'image' | 'video' | (string & {}) | null | null;
			title?: string | null;
			description?: string | null;
			titleTranslation?: string | null;
			descriptionTranslation?: string | null;
			language?: string | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			ipLocation?: string | null;
			topics?: Array<{
				id?: string | null;
				name?: string | null;
				nameTranslation?: string | null;
			}> | null;
			mentions?: Array<Mention> | null;
			coverUrl?: string | null;
			images?: Array<{
				url?: string | null;
				previewUrl?: string | null;
				width?: number | null;
				height?: number | null;
				isLivePhoto?: boolean | null;
			}> | null;
			video?: {
				url?: string | null;
				backupUrls?: Array<string> | null;
				durationSeconds?: number | null;
				width?: number | null;
				height?: number | null;
				bitrate?: number | null;
				sizeBytes?: number | null;
			} | null;
			stats?: {
				likes?: number | null;
				saves?: number | null;
				comments?: number | null;
				shares?: number | null;
			} | null;
			author?: Mention | null;
		} | null;
	}>;
	'xiaohongshu.getProfile': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			id?: string | null;
			redId?: string | null;
			url?: string | null;
			displayName?: string | null;
			bio?: string | null;
			bioTranslation?: string | null;
			gender?: 'male' | 'female' | (string & {}) | null | null;
			avatarUrl?: string | null;
			bannerUrl?: string | null;
			ipLocation?: string | null;
			tags?: Array<{
				type?: string | null;
				name?: string | null;
			}> | null;
			isVerified?: boolean | null;
			verifiedLabel?: string | null;
			isBanned?: boolean | null;
			stats?: {
				notes?: number | null;
				likes?: number | null;
				saves?: number | null;
				followersAtLeast?: number | null;
				followersLabel?: string | null;
				followingAtLeast?: number | null;
				followingLabel?: string | null;
			} | null;
		} | null;
	}>;
	'xiaohongshu.listNoteComments': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		noteId?: string | null;
		commentCount?: number | null;
		comments?: Array<{
			id?: string | null;
			text?: string | null;
			textTranslation?: string | null;
			language?: string | null;
			createdAt?: string | null;
			ipLocation?: string | null;
			likes?: number | null;
			imageUrls?: Array<string> | null;
			replyToCommentId?: string | null;
			author?: Mention | null;
			replyCount?: number | null;
			replies?: Array<{
				id?: string | null;
				text?: string | null;
				textTranslation?: string | null;
				language?: string | null;
				createdAt?: string | null;
				ipLocation?: string | null;
				likes?: number | null;
				imageUrls?: Array<string> | null;
				replyToCommentId?: string | null;
				author?: Mention | null;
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
	'xiaohongshu.listProfileNotes': SocialfetchResult<{
		lookupStatus?: 'found' | 'not_found' | (string & {}) | null;
		profile?: {
			id?: string | null;
			displayName?: string | null;
			avatarUrl?: string | null;
			url?: string | null;
			isBanned?: boolean | null;
		} | null;
		notes?: Array<{
			id?: string | null;
			url?: string | null;
			title?: string | null;
			titleTranslation?: string | null;
			type?: 'image' | 'video' | (string & {}) | null | null;
			createdAt?: string | null;
			coverUrl?: string | null;
			coverWidth?: number | null;
			coverHeight?: number | null;
			isPinned?: boolean | null;
			stats?: {
				likes?: number | null;
			} | null;
			author?: Mention | null;
		}> | null;
		page?: Page | null;
	}>;
};
