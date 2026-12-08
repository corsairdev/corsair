// Generated from Wistia's OpenAPI spec (https://docs.wistia.com/reference/getting-started-with-the-data-api,
// fetched 2026-12-08); wistia-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type WistiaJsonValue =
	| null
	| boolean
	| number
	| string
	| WistiaJsonValue[]
	| { [key: string]: WistiaJsonValue | undefined };

export const WISTIA_OPERATION_IDS = [
	'account.get',
	'account.getCreditBalance',
	'account.getTokenDetails',
	'account.getUsage',
	'account.listTranscriptSettings',
	'account.updateTranscriptSettings',
	'allowedDomains.create',
	'allowedDomains.delete',
	'allowedDomains.get',
	'allowedDomains.list',
	'backgroundJobStatus.get',
	'brands.apply',
	'brands.create',
	'brands.delete',
	'brands.get',
	'brands.list',
	'brands.update',
	'bulkActions.submit',
	'bulkPurchases.submit',
	'captions.create',
	'captions.deleteMany',
	'captions.editText',
	'captions.findMatches',
	'captions.get',
	'captions.list',
	'captions.listByMedia',
	'captions.purchase',
	'captions.update',
	'channelCollaborators.create',
	'channelCollaborators.delete',
	'channelCollaborators.list',
	'channelEpisodes.create',
	'channelEpisodes.delete',
	'channelEpisodes.get',
	'channelEpisodes.list',
	'channelEpisodes.listByChannel',
	'channelEpisodes.publish',
	'channelEpisodes.unpublish',
	'channelEpisodes.update',
	'channels.create',
	'channels.delete',
	'channels.get',
	'channels.list',
	'channels.listCustomizations',
	'channels.update',
	'contacts.invite',
	'customMetadataFieldDefinitions.archive',
	'customMetadataFieldDefinitions.create',
	'customMetadataFieldDefinitions.get',
	'customMetadataFieldDefinitions.list',
	'customMetadataFieldDefinitions.restore',
	'customMetadataFieldDefinitions.update',
	'customMetadataFieldValues.clear',
	'customMetadataFieldValues.get',
	'customMetadataFieldValues.list',
	'customMetadataFieldValues.set',
	'customizations.create',
	'customizations.deleteAll',
	'customizations.getAccess',
	'customizations.getAccessibility',
	'customizations.getAppearance',
	'customizations.getEngagement',
	'customizations.getLeadCapture',
	'customizations.getPlayback',
	'customizations.getRelatedMedia',
	'customizations.getSharing',
	'customizations.getThumbnail',
	'customizations.list',
	'customizations.listChapters',
	'customizations.update',
	'customizations.updateAccess',
	'customizations.updateAccessibility',
	'customizations.updateAppearance',
	'customizations.updateChapters',
	'customizations.updateEngagement',
	'customizations.updateLeadCapture',
	'customizations.updatePlayback',
	'customizations.updateRelatedMedia',
	'customizations.updateSharing',
	'customizations.updateThumbnail',
	'deletedMedia.list',
	'deletedMedia.restore',
	'expiringAccessTokens.create',
	'extendedAudioDescriptions.deleteMedia',
	'extendedAudioDescriptions.getMedia',
	'extendedAudioDescriptions.getOrderStatus',
	'extendedAudioDescriptions.listMedia',
	'extendedAudioDescriptions.order',
	'folderSharings.create',
	'folderSharings.delete',
	'folderSharings.get',
	'folderSharings.list',
	'folderSharings.update',
	'folders.copy',
	'folders.create',
	'folders.delete',
	'folders.get',
	'folders.list',
	'folders.update',
	'localizations.create',
	'localizations.delete',
	'localizations.get',
	'localizations.list',
	'media.archiveMany',
	'media.copy',
	'media.copyMany',
	'media.delete',
	'media.get',
	'media.getStats',
	'media.importFromUrl',
	'media.list',
	'media.moveMany',
	'media.restoreMany',
	'media.swap',
	'media.translate',
	'media.update',
	'recordingRooms.create',
	'recordingRooms.delete',
	'recordingRooms.list',
	'recordingRooms.update',
	'resourceUrLs.resolve',
	'reviewBundles.create',
	'reviewBundles.delete',
	'reviewBundles.list',
	'search.find',
	'series.copy',
	'series.create',
	'series.createWebinar',
	'series.deleteMany',
	'series.get',
	'series.list',
	'series.update',
	'shareLinks.deleteForMedia',
	'shareLinks.getForMedia',
	'shareLinks.resolve',
	'shareLinks.updateForMedia',
	'speakers.assignToMedia',
	'speakers.create',
	'speakers.delete',
	'speakers.list',
	'speakers.removeFromMedia',
	'speakers.update',
	'subfolders.create',
	'subfolders.delete',
	'subfolders.deleteMany',
	'subfolders.get',
	'subfolders.list',
	'subfolders.update',
	'taggings.createMany',
	'tags.create',
	'tags.delete',
	'tags.list',
	'trims.createMedia',
	'webinarCollaborators.create',
	'webinarCollaborators.delete',
	'webinarCollaborators.list',
	'webinarRegistrations.create',
	'webinarRegistrations.list',
	'webinars.create',
	'webinars.delete',
	'webinars.get',
	'webinars.list',
	'webinars.update',
] as const;

export type WistiaOperationId = (typeof WISTIA_OPERATION_IDS)[number];

export type WistiaOperationInputs = {
	'account.get': Record<string, never>;
	'account.getCreditBalance': Record<string, never>;
	'account.getTokenDetails': Record<string, never>;
	'account.getUsage': Record<string, never>;
	'account.listTranscriptSettings': Record<string, never>;
	'account.updateTranscriptSettings': {
		/** Replaces the entire glossary. To clear it, send `keywords: []`. To edit individual terms, omit `keywords` or set it to `null` and provide terms in `add_keywords`, `remove_keywords`, or both. */
		keywords?: Array<string> | null;
		/** Terms to add while keeping existing entries. Terms already present are unchanged. Omitted, null, and empty all mean no action. */
		add_keywords?: Array<string> | null;
		/** Terms to remove while keeping other entries. Absent terms are unchanged. Omitted, null, and empty all mean no action. */
		remove_keywords?: Array<string> | null;
	};
	'allowedDomains.create': {
		/** The domain name to add (www will be automatically stripped) */
		domain: string;
	};
	'allowedDomains.delete': {
		/** The domain name to delete */
		domain: string;
	};
	'allowedDomains.get': {
		/** The domain name to retrieve */
		domain: string;
	};
	'allowedDomains.list': {
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Ordering. When using cursor pagination (see cursor param), only `id` and `domain` are supported. */
		sort_by?: 'id' | 'domain' | 'created';
		/** Ordering Sort Direction (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
	};
	'backgroundJobStatus.get': {
		/** The hashed ID or numeric ID of the background job */
		backgroundJobStatusId: string;
	};
	'brands.apply': {
		/** The id of the brand to apply */
		brandId: string;
		/** The kind of resource being branded. Webinars can't be branded through this endpoint yet. */
		resource_type: 'media' | 'folder' | 'channel';
		/** The id of the resource being branded. */
		resource_id: string;
		/** When true (the default), appearance settings the resource had set directly are cleared for the fields the brand controls, so the brand is what shows. Set to false to leave them in place, in which case they continue to win over the brand. */
		clear_overrides?: boolean;
	};
	'brands.create': {
		/** The brand's display name. Renaming the account-level default brand is ignored; its name is managed by Wistia. */
		name?: string;
		/** The primary brand color, used for primary buttons and the player playbar. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. */
		primary_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand color used for page backgrounds. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. */
		page_background_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand font family for body text. */
		body_font_family?: string | null;
		/** The brand font family for headlines. */
		headline_font_family?: string | null;
		/** The brand font family for buttons. */
		button_font_family?: string | null;
		/** The border radius in pixels for rounded corners. */
		border_radius?: number | null;
		/** Controls whether the player icon color is always white or uses an accessible contrast color when necessary. */
		contrast_icons?: 'enabled' | 'disabled' | 'unset' | null;
		/** Controls the opacity of the video player control bar and big play button. */
		opaque_controls?: 'enabled' | 'disabled' | 'unset' | null;
		/** The brand logo used for pages. On accounts without custom branding the player logo is ignored, but the page logo is always applied. */
		page_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string;
			dimensions?: {
				width?: number;
				height?: number;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
		/** The brand logo used for the player. Ignored on accounts whose plan doesn't include custom branding. */
		player_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string;
			dimensions?: {
				width?: number;
				height?: number;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
	};
	'brands.delete': {
		/** The id of the brand */
		brandId: string;
		/** When true, the brand's values are baked into the customizations of everything it was applied to before it is deleted, so those items keep their current appearance. Defaults to false. */
		sync_to_customizations?: boolean;
	};
	'brands.get': {
		/** The id of the brand. */
		brandId: string;
	};
	'brands.list': {
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Ordering. When using cursor pagination (see cursor param), only `id`, `updated` and `created` are supported. All other sort_by options require offset pagination. */
		sort_by?: 'name' | 'created' | 'updated' | 'id';
		/** Ordering Sort Direction (0 = desc, 1 = asc) */
		sort_direction?: 0 | 1;
	};
	'brands.update': {
		/** The id of the brand */
		brandId: string;
		/** The brand's display name. Renaming the account-level default brand is ignored; its name is managed by Wistia. */
		name?: string;
		/** The primary brand color, used for primary buttons and the player playbar. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. */
		primary_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand color used for page backgrounds. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. */
		page_background_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand font family for body text. */
		body_font_family?: string | null;
		/** The brand font family for headlines. */
		headline_font_family?: string | null;
		/** The brand font family for buttons. */
		button_font_family?: string | null;
		/** The border radius in pixels for rounded corners. */
		border_radius?: number | null;
		/** Controls whether the player icon color is always white or uses an accessible contrast color when necessary. */
		contrast_icons?: 'enabled' | 'disabled' | 'unset' | null;
		/** Controls the opacity of the video player control bar and big play button. */
		opaque_controls?: 'enabled' | 'disabled' | 'unset' | null;
		/** The brand logo used for pages. On accounts without custom branding the player logo is ignored, but the page logo is always applied. */
		page_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string;
			dimensions?: {
				width?: number;
				height?: number;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
		/** The brand logo used for the player. Ignored on accounts whose plan doesn't include custom branding. */
		player_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string;
			dimensions?: {
				width?: number;
				height?: number;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
	};
	'bulkActions.submit': {
		/** An array of actions to process, one per record. Maximum 1000 actions per request, and the request body must stay under 2 MB -- whichever limit is reached first. An oversized body is rejected with a `413` and no action in it runs. Each action specifies an operation (create, update, delete, move,… */
		actions?: Array<{
			/** The operation to perform. Media creation is not supported here -- uploads and URL imports have their own endpoints. `delete` also soft-deletes media inside a `folder` or `subfolder`. An account owner or manager can restore it from the trash until it purges. `move` applies to `media` only, one… */
			operation:
				| 'create'
				| 'update'
				| 'delete'
				| 'move'
				| 'add_tags'
				| 'archive'
				| 'generate';
			/** The type of resource to operate on. `folder` means a top-level folder (previously called a project); use `subfolder` for a folder nested inside one. `captions` operates on a single caption track -- one media in one language. `media_speaker` assigns speaker profiles to a media (`create`) or… */
			resource_type:
				| 'media'
				| 'folder'
				| 'subfolder'
				| 'channel'
				| 'channel_episode'
				| 'captions'
				| 'text_translation'
				| 'media_speaker'
				| 'customization_access'
				| 'customization_accessibility'
				| 'customization_appearance'
				| 'customization_chapters'
				| 'customization_engagement'
				| 'customization_lead_capture'
				| 'customization_playback'
				| 'customization_related_media'
				| 'customization_sharing'
				| 'customization_thumbnail';
			/** The hashed ID of the resource. Required for update, delete, move, add_tags, and archive operations. For `captions` this is the caption track's own ID (the `id` field returned by List Captions), not the media's -- a media can have a track per language. For `media_speaker`, a `create` takes the… */
			id?: string;
			/** The data for the operation. Required for create, update, move, and add_tags operations. The accepted fields depend on the resource type and match the corresponding create or update endpoint's request body (for example, a channel_episode create takes the same fields as the Create Channel Episode… */
			payload?: Record<string, WistiaJsonValue>;
		}>;
		/** One change applied to many records, named by a parent (`scope`) or listed explicitly (`ids`). The server resolves the target and runs one action per record, so a folder of 400 media takes one job rather than 400 actions. Provide exactly one of `job` or `actions`; a request carrying both is… */
		job?: {
			/** The operation to apply to every matching record. `create` is not accepted here. `generate` applies to `captions` and `text_translation` only, and addresses media: its `scope` or `ids` name the media to generate for. */
			operation:
				| 'update'
				| 'delete'
				| 'move'
				| 'add_tags'
				| 'archive'
				| 'generate';
			/** The type of record to operate on, using the same vocabulary as a single action. Which parents are valid depends on it -- see `scope`. */
			resource_type:
				| 'media'
				| 'folder'
				| 'subfolder'
				| 'channel'
				| 'channel_episode'
				| 'captions'
				| 'text_translation'
				| 'customization_access'
				| 'customization_accessibility'
				| 'customization_appearance'
				| 'customization_chapters'
				| 'customization_engagement'
				| 'customization_lead_capture'
				| 'customization_playback'
				| 'customization_related_media'
				| 'customization_sharing'
				| 'customization_thumbnail';
			/** The parent whose records the job applies to. Which parent types are valid depends on the job's `resource_type` and `operation`: - `media` and the `customization_*` types: `account`, `folder`, `subfolder`, `channel`. - `captions` with `update` or `delete`, which address a caption track:… */
			scope?: {
				/** The kind of parent `id` names. Required, because a hashed ID does not say what it belongs to -- the same value could name a folder or a channel. Use `account` to mean every record the job could reach, with no `id`. */
				type: 'account' | 'folder' | 'subfolder' | 'channel' | 'media';
				/** The parent's hashed ID. Required for every scope type except `account`. */
				id?: string;
			};
			/** The records to apply the change to, named explicitly. Use this instead of `scope` when the records do not share a parent -- it is still far smaller than one action each, since only the ids repeat and the payload is stated once. Give either `scope` or `ids`, never both. */
			ids?: Array<string>;
			/** The data applied to every matching record, in the same shape a single action's payload takes for this resource type. Required for `update`, `move`, and `add_tags`, and for a `generate`, which needs `automated` for `captions` and `target_language` for `text_translation`. */
			payload?: Record<string, WistiaJsonValue>;
		};
	};
	'bulkPurchases.submit': {
		/** The requests to start, one per media. Maximum 1000 per request, and the request body must stay under 2 MB -- whichever limit is reached first. An oversized body is rejected with a `413` and nothing in it is started. Every request is metered and started independently: one failing (an ineligible… */
		actions?: Array<{
			/** Always `generate`. This endpoint starts generation requests only; to create, update, or delete records in bulk use the Create Bulk Actions endpoint, which does not accept `generate`. */
			operation: 'generate';
			/** What to generate for the media. `captions` produces English captions -- computer-generated or human-reviewed. `localization` produces a dubbed, language-specific version of the media. `extended_audio_description` produces an extended audio description track. `text_translation` translates the… */
			resource_type:
				| 'captions'
				| 'localization'
				| 'extended_audio_description'
				| 'text_translation';
			/** The hashed ID of the media to generate for. Always the media's own ID: what the request produces does not exist yet. */
			id: string;
			/** Options. The accepted fields depend on the resource type and match the corresponding single-media endpoint's request body. Omit it to take every default, which `captions` cannot do. `captions` requires `automated`: `true` for computer-generated captions or `false` for human-reviewed ones. A… */
			payload?: Record<string, WistiaJsonValue>;
		}>;
		/** One request applied to many media, named by a parent (`scope`) or listed explicitly (`ids`), so generating captions for a folder of 47 videos takes one job rather than 47 actions. A `scope` resolves to exactly what List Media returns for that parent, including media in the folder's subfolders… */
		job?: {
			/** Always `generate`. */
			operation: 'generate';
			/** What to generate for the media. `captions` produces English captions -- computer-generated or human-reviewed. `localization` produces a dubbed, language-specific version of the media. `extended_audio_description` produces an extended audio description track. `text_translation` translates the… */
			resource_type:
				| 'captions'
				| 'localization'
				| 'extended_audio_description'
				| 'text_translation';
			/** The parent whose media the job applies to. A job always addresses the media, so the valid parent types are the same for every resource type here. */
			scope?: {
				/** The kind of parent `id` names. Required, because a hashed ID does not say what it belongs to -- the same value could name a folder or a channel. Use `account` to generate for every media in the account. */
				type: 'account' | 'folder' | 'subfolder' | 'channel';
				/** The parent's hashed ID. Required for every scope type except `account`. */
				id?: string;
			};
			/** The media to generate for, named explicitly. Use this instead of `scope` when the media do not share a parent. Give either `scope` or `ids`, never both. */
			ids?: Array<string>;
			/** Options applied to every matching media, in the same shape a single action's payload takes for this resource type. A `captions` job must set `automated`. */
			payload?: Record<string, WistiaJsonValue>;
		};
	};
	'captions.create': {
		/** The hashed ID of the media for which captions are to be added. */
		mediaHashedId: string;
		/** Either an attached SRT file or a string parameter with the contents of an SRT file. */
		caption_file: string;
		/** An optional parameter that denotes which language this file represents. Should conform to ISO-639–2. If left unspecified, the language code will be detected automatically. */
		language?: string;
	};
	'captions.deleteMany': {
		/** Unique identifier for the media. */
		mediaHashedId: string;
		/** Language code conforming to ISO-639-2 for which the captions should be removed. Must be the track's stored code (e.g., `fre`). */
		languageCode: string;
	};
	'captions.editText': {
		/** The hashed ID of the media whose transcript should be edited. */
		mediaHashedId: string;
		/** The 3-character ISO 639-2 language code of the caption track to edit (e.g., `eng`, `fre`, `spa`), exactly as stored. Some languages use extended IETF subtags (e.g., `zh-Hant`). */
		languageCode: string;
		/** The corrections to apply, all-or-nothing, in one new version. */
		edits: Array<{
			/** The exact transcript text to replace. Matched exactly after normalization (case, punctuation, and whitespace are ignored). Fuzzy matches are never applied — they are only returned as suggestions. */
			target_text: string;
			/** The text to substitute for the target. Use an empty string to delete the target. */
			replacement_text: string;
			/** Optional lower bound (inclusive, in the requested media's coordinate space) restricting the match to a time window. Omit to start at the beginning. */
			start_ms?: number;
			/** Optional upper bound (inclusive) restricting the match to a time window. Omit to run to the end. */
			end_ms?: number;
		}>;
		/** The active caption version returned with the caption content used to prepare these edits. The edit applies only if that is still the active version; otherwise it returns 409 so you re-read and retry. */
		expected_version: number;
	};
	'captions.findMatches': {
		/** Explicit hashed IDs of the media whose captions should be searched. */
		media_ids: Array<string>;
		/** Exact caption wording to locate. */
		target_text: string;
		/** Exact IETF language tag. Omit when each media has only one caption track. */
		language_code?: string;
		/** One-based exact occurrence to start the page of matches at, including occurrences after the first 10. */
		occurrence?: number;
		/** Optional start of a time range used to disambiguate the match. Omit to start at the beginning. */
		start_ms?: number;
		/** Optional end of a time range used to disambiguate the match. Omit to run to the end. */
		end_ms?: number;
	};
	'captions.get': {
		/** The hashed ID of the media from which captions are to be retrieved. */
		mediaHashedId: string;
		/** The 3-character ISO 639-2 language code of the captions to be retrieved (e.g., `eng`, `fre`, `spa`). Some languages use extended IETF subtags (e.g., `zh-Hant`). */
		languageCode: string;
		/** Set to `segments` for time-coded caption cues or `diarized_segments` for speaker-turn segments in JSON responses. */
		include?: 'segments' | 'diarized_segments';
		/** For TXT responses, set to true to group the transcript by speaker turns and include speaker labels. Ignored for other response formats. */
		include_speakers?: boolean;
	};
	'captions.list': {
		/** Find captions for a particular media by providing the media hashed ID */
		media_id?: string;
		/** Find captions belonging to any of these media hashed IDs. IDs that don't match a media the token can access are ignored rather than returning an error. */
		'media_ids[]'?: Array<string>;
		/** Find captions in any of these languages, using the codes returned in each caption's `language` field (for example `eng` or `spa`). When combined with `media_ids[]`, captions must match both. */
		'languages[]'?: Array<string>;
		/** Set to `metadata` to omit caption text and return only track metadata. Omitting this parameter preserves the existing response, including SRT text. */
		include?: 'metadata';
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Ordering. When using cursor pagination (see cursor param), only `id` is supported. */
		sort_by?: 'id' | 'created' | 'updated' | 'language';
		/** Ordering Sort Direction (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
	};
	'captions.listByMedia': {
		/** The hashed ID of the media for which captions are to be retrieved. */
		mediaHashedId: string;
	};
	'captions.purchase': {
		/** Unique identifier for the media. */
		mediaHashedId: string;
		/** Generate computer-generated captions (true) or human-reviewed ones (false). How each is metered depends on the account's plan and settings; computer-generated captions are included on some plans and metered per minute on others. */
		automated: boolean;
		/** Enable rush for one business day turnaround instead of the standard four, for human-reviewed captions only. Rush is metered at the account's higher per-minute rate. */
		rush?: boolean;
		/** Automatically enable captions for the media once they are ready or hold the captions for review before manually enabling. */
		automatically_enable?: boolean;
	};
	'captions.update': {
		/** Unique identifier for the media. */
		mediaHashedId: string;
		/** Language code conforming to ISO-639-2 for which the captions should be updated. Must be the track's stored code (e.g., `fre`). */
		languageCode: string;
		/** Either an attached SRT file or a string parameter with the contents of an SRT file. */
		caption_file: string;
	};
	'channelCollaborators.create': {
		/** Hashed ID of the channel */
		channelHashedId: string;
		/** Email address of the contact to invite. Creates a new contact if one doesn't exist. */
		email: string;
		/** The role to grant the collaborator. */
		role: 'admin' | 'viewer';
	};
	'channelCollaborators.delete': {
		/** Channel Hashed ID */
		channelHashedId: string;
		/** Collaborator ID */
		id: number;
	};
	'channelCollaborators.list': {
		/** Channel Hashed ID */
		channelHashedId: string;
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Ordering. When using cursor pagination (see cursor param), only `id` is supported. */
		sort_by?: 'created' | 'updated' | 'id';
		/** Ordering Sort Direction (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
	};
	'channelEpisodes.create': {
		/** The hashed ID of the channel to add the episode to. */
		channelHashedId: string;
		/** The alphanumeric hashed ID of the media to be added as a channel episode. */
		media_id?: string;
		/** The episode's title. If not provided, the channel episode uses the title of the media used to create it. */
		title?: string;
		/** The episode's description or episode notes. */
		description?: string;
		/** A short summary of the episode that is displayed when space is limited. */
		summary?: string;
		/** The status of whether or not the episode has been published to your channel. */
		publish_status?: 'draft' | 'published' | 'scheduled';
		/** The date and time when the episode should be published in UTC timezone. Required when publish_status is 'scheduled'. Must be a valid ISO8601 timestamp in UTC (ending with 'Z'). Can only be provided when publish_status is 'scheduled.' */
		publish_at?: string;
		/** Podcast specific settings for a channel episode. These settings only take effect if podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The type of episode. */
			episode_type?: 'full' | 'trailer' | 'bonus' | null;
			/** The number of the episode. */
			episode_number?: number | null;
			/** The season number of the episode. */
			season_number?: number | null;
			/** Whether the episode contains explicit content. */
			explicit_content?: boolean;
			/** Whether to hide the episode from the podcast feed. */
			hide_from_feed?: boolean;
		};
	};
	'channelEpisodes.delete': {
		/** The hashed id of the Channel Episode */
		channelEpisodeHashedId: string;
	};
	'channelEpisodes.get': {
		/** The hashed ID of the channel. */
		channelHashedId: string;
		/** The hashed ID of the channel episode. */
		channelEpisodeId: string;
	};
	'channelEpisodes.list': {
		/** The hashed ID of the channel to grab channel episodes from. */
		channel_id?: string;
		/** Ordering. Default is ID ASC. When using cursor pagination (see cursor param), only `id` and `created` are supported. All other sort_by options (`position`, `title`, `updated`, `published_at`) require offset pagination. */
		sort_by?:
			| 'position'
			| 'title'
			| 'created'
			| 'updated'
			| 'published_at'
			| 'id';
		/** Ordering Sort Direction (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Filter by media id. Accepts either the numeric id or the hashed id of a media. */
		'media_id[]'?: Array<string>;
		/** Filter by hashed id */
		'hashed_ids[]'?: Array<string>;
		/** Filter by published status. */
		published?: boolean;
		/** Filter by channel episode name/title. */
		title?: string;
	};
	'channelEpisodes.listByChannel': {
		/** The hashed ID of the channel to grab channel episodes from. */
		channelHashedId: string;
		/** Ordering. Default is ID ASC. When using cursor pagination (see cursor param), only `id` and `created` are supported. All other sort_by options (`position`, `title`, `updated`, `published_at`) require offset pagination. */
		sort_by?:
			| 'position'
			| 'title'
			| 'created'
			| 'updated'
			| 'published_at'
			| 'id';
		/** Ordering Sort Direction (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Filter by media id. Accepts either the numeric id or the hashed id of a media. */
		'media_id[]'?: Array<string>;
		/** Filter by hashed id */
		'hashed_ids[]'?: Array<string>;
		/** Filter by published status. */
		published?: boolean;
		/** Filter by channel episode name/title. */
		title?: string;
	};
	'channelEpisodes.publish': {
		/** The hashed id of the Channel Episode */
		channelEpisodeHashedId: string;
		/** The date and time when the episode is scheduled to be published in UTC timezone. */
		publish_at?: string;
	};
	'channelEpisodes.unpublish': {
		/** The hashed id of the Channel Episode */
		channelEpisodeHashedId: string;
	};
	'channelEpisodes.update': {
		/** The hashed id of the Channel Episode */
		channelEpisodeHashedId: string;
		/** The episode's title. If not provided, the channel episode uses the title of the media used to create it. */
		title?: string | null;
		/** A short summary of the episode that is displayed when space is limited. Returned as the episode's summary. */
		description?: string | null;
		/** Additional notes for the episode. Returned as the episode's description. */
		episode_notes?: string;
		/** Podcast specific settings for a channel episode. These settings only take effect if podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The type of episode. */
			episode_type?: 'full' | 'trailer' | 'bonus' | null;
			/** The number of the episode. */
			episode_number?: number | null;
			/** The season number of the episode. */
			season_number?: number | null;
			/** Whether the episode contains explicit content. */
			explicit_content?: boolean;
			/** Whether to hide the episode from the podcast feed. */
			hide_from_feed?: boolean;
		};
	};
	'channels.create': {
		/** The display name for the channel */
		name?: string | null;
		/** The channel's description. */
		description?: string | null;
		/** Whether the episodes are automatically published when added to the channel. Cannot be enabled if podcasting is on. */
		auto_publish_enabled?: boolean;
		/** Whether podcasting is enabled for this channel. */
		podcast_enabled?: boolean;
		/** The page on your own website where you embedded this channel. */
		custom_url?: string | null;
		/** Podcast specific settings for a channel. These settings only take effect if podcasting is enabled for the channel. These values appear in the channel's publicly accessible podcast RSS feed. */
		podcast_settings?: {
			/** The channel's copyright information, published in the RSS feed as `<copyright>`. */
			copyright?: string | null;
			/** The format for episodes for the podcast channel, published in the RSS feed as `<itunes:type>`. `episodic_with_seasons` is published as `episodic`. */
			episode_format?: 'episodic' | 'episodic_with_seasons' | 'serial' | null;
			/** The name of the author(s) for the channel, published in the RSS feed as `<itunes:author>`. */
			author_name?: string | null;
			/** Whether the channel contains explicit content, published in the RSS feed as `<itunes:explicit>`. */
			explicit?: boolean | null;
			/** The podcast owner's name, published in the channel's public RSS feed as `<itunes:owner>`. Podcast directories use this as the show's administrative contact. */
			owner_name?: string | null;
			/** The podcast owner's email address, published in the channel's public RSS feed as `<itunes:owner>`. Podcast directories such as Apple Podcasts require it for ownership verification. */
			owner_email?: string | null;
			/** The primary category for the channel, published in the RSS feed as `<itunes:category>`. */
			category1?:
				| 'arts'
				| 'arts > books'
				| 'arts > design'
				| 'arts > fashion_and_beauty'
				| 'arts > food'
				| 'arts > performing_arts'
				| 'arts > visual_arts'
				| 'business'
				| 'business > careers'
				| 'business > entrepreneurship'
				| 'business > investing'
				| 'business > management'
				| 'business > marketing'
				| 'business > non_profit'
				| 'comedy'
				| 'comedy > comedy_interviews'
				| 'comedy > improv'
				| 'comedy > stand_up'
				| 'education'
				| 'education > courses'
				| 'education > how_to'
				| 'education > language_learning'
				| 'education > self_improvement'
				| 'fiction'
				| 'fiction > comedy_fiction'
				| 'fiction > drama'
				| 'fiction > science_fiction'
				| 'government'
				| 'health_and_fitness'
				| 'health_and_fitness > alternative_health'
				| 'health_and_fitness > fitness'
				| 'health_and_fitness > medicine'
				| 'health_and_fitness > mental_health'
				| 'health_and_fitness > nutrition'
				| 'health_and_fitness > sexuality'
				| 'history'
				| 'kids_and_family'
				| 'kids_and_family > education_for_kids'
				| 'kids_and_family > parenting'
				| 'kids_and_family > pets_and_animals'
				| 'kids_and_family > stories_for_kids'
				| 'leisure'
				| 'leisure > animation_and_manga'
				| 'leisure > automotive'
				| 'leisure > aviation'
				| 'leisure > crafts'
				| 'leisure > games'
				| 'leisure > hobbies'
				| 'leisure > home_and_garden'
				| 'leisure > video_games'
				| 'music'
				| 'music > music_commentary'
				| 'music > music_history'
				| 'music > music_interviews'
				| 'news'
				| 'news > business_news'
				| 'news > daily_news'
				| 'news > entertainment_news'
				| 'news > news_commentary'
				| 'news > politics'
				| 'news > sports_news'
				| 'news > tech_news'
				| 'religion_and_spirituality'
				| 'religion_and_spirituality > buddhism'
				| 'religion_and_spirituality > christianity'
				| 'religion_and_spirituality > hinduism'
				| 'religion_and_spirituality > islam'
				| 'religion_and_spirituality > judaism'
				| 'religion_and_spirituality > religion'
				| 'religion_and_spirituality > spirituality'
				| 'science'
				| 'science > astronomy'
				| 'science > chemistry'
				| 'science > earth_sciences'
				| 'science > life_sciences'
				| 'science > mathematics'
				| 'science > natural_sciences'
				| 'science > nature'
				| 'science > physics'
				| 'science > social_sciences'
				| 'society_and_culture'
				| 'society_and_culture > documentary'
				| 'society_and_culture > personal_journals'
				| 'society_and_culture > philosophy'
				| 'society_and_culture > places_and_travel'
				| 'society_and_culture > relationships'
				| 'sports'
				| 'sports > baseball'
				| 'sports > basketball'
				| 'sports > cricket'
				| 'sports > fantasy_sports'
				| 'sports > football'
				| 'sports > golf'
				| 'sports > hockey'
				| 'sports > rugby'
				| 'sports > running'
				| 'sports > soccer'
				| 'sports > swimming'
				| 'sports > tennis'
				| 'sports > volleyball'
				| 'sports > wilderness'
				| 'sports > wrestling'
				| 'technology'
				| 'true_crime'
				| 'tv_and_film'
				| 'tv_and_film > after_shows'
				| 'tv_and_film > film_history'
				| 'tv_and_film > film_interviews'
				| 'tv_and_film > film_reviews'
				| 'tv_and_film > tv_reviews'
				| null;
			/** The secondary category for the channel, published in the RSS feed as `<itunes:category>`. */
			category2?:
				| 'arts'
				| 'arts > books'
				| 'arts > design'
				| 'arts > fashion_and_beauty'
				| 'arts > food'
				| 'arts > performing_arts'
				| 'arts > visual_arts'
				| 'business'
				| 'business > careers'
				| 'business > entrepreneurship'
				| 'business > investing'
				| 'business > management'
				| 'business > marketing'
				| 'business > non_profit'
				| 'comedy'
				| 'comedy > comedy_interviews'
				| 'comedy > improv'
				| 'comedy > stand_up'
				| 'education'
				| 'education > courses'
				| 'education > how_to'
				| 'education > language_learning'
				| 'education > self_improvement'
				| 'fiction'
				| 'fiction > comedy_fiction'
				| 'fiction > drama'
				| 'fiction > science_fiction'
				| 'government'
				| 'health_and_fitness'
				| 'health_and_fitness > alternative_health'
				| 'health_and_fitness > fitness'
				| 'health_and_fitness > medicine'
				| 'health_and_fitness > mental_health'
				| 'health_and_fitness > nutrition'
				| 'health_and_fitness > sexuality'
				| 'history'
				| 'kids_and_family'
				| 'kids_and_family > education_for_kids'
				| 'kids_and_family > parenting'
				| 'kids_and_family > pets_and_animals'
				| 'kids_and_family > stories_for_kids'
				| 'leisure'
				| 'leisure > animation_and_manga'
				| 'leisure > automotive'
				| 'leisure > aviation'
				| 'leisure > crafts'
				| 'leisure > games'
				| 'leisure > hobbies'
				| 'leisure > home_and_garden'
				| 'leisure > video_games'
				| 'music'
				| 'music > music_commentary'
				| 'music > music_history'
				| 'music > music_interviews'
				| 'news'
				| 'news > business_news'
				| 'news > daily_news'
				| 'news > entertainment_news'
				| 'news > news_commentary'
				| 'news > politics'
				| 'news > sports_news'
				| 'news > tech_news'
				| 'religion_and_spirituality'
				| 'religion_and_spirituality > buddhism'
				| 'religion_and_spirituality > christianity'
				| 'religion_and_spirituality > hinduism'
				| 'religion_and_spirituality > islam'
				| 'religion_and_spirituality > judaism'
				| 'religion_and_spirituality > religion'
				| 'religion_and_spirituality > spirituality'
				| 'science'
				| 'science > astronomy'
				| 'science > chemistry'
				| 'science > earth_sciences'
				| 'science > life_sciences'
				| 'science > mathematics'
				| 'science > natural_sciences'
				| 'science > nature'
				| 'science > physics'
				| 'science > social_sciences'
				| 'society_and_culture'
				| 'society_and_culture > documentary'
				| 'society_and_culture > personal_journals'
				| 'society_and_culture > philosophy'
				| 'society_and_culture > places_and_travel'
				| 'society_and_culture > relationships'
				| 'sports'
				| 'sports > baseball'
				| 'sports > basketball'
				| 'sports > cricket'
				| 'sports > fantasy_sports'
				| 'sports > football'
				| 'sports > golf'
				| 'sports > hockey'
				| 'sports > rugby'
				| 'sports > running'
				| 'sports > soccer'
				| 'sports > swimming'
				| 'sports > tennis'
				| 'sports > volleyball'
				| 'sports > wilderness'
				| 'sports > wrestling'
				| 'technology'
				| 'true_crime'
				| 'tv_and_film'
				| 'tv_and_film > after_shows'
				| 'tv_and_film > film_history'
				| 'tv_and_film > film_interviews'
				| 'tv_and_film > film_reviews'
				| 'tv_and_film > tv_reviews'
				| null;
			/** The third category for the channel, published in the RSS feed as `<itunes:category>`. */
			category3?:
				| 'arts'
				| 'arts > books'
				| 'arts > design'
				| 'arts > fashion_and_beauty'
				| 'arts > food'
				| 'arts > performing_arts'
				| 'arts > visual_arts'
				| 'business'
				| 'business > careers'
				| 'business > entrepreneurship'
				| 'business > investing'
				| 'business > management'
				| 'business > marketing'
				| 'business > non_profit'
				| 'comedy'
				| 'comedy > comedy_interviews'
				| 'comedy > improv'
				| 'comedy > stand_up'
				| 'education'
				| 'education > courses'
				| 'education > how_to'
				| 'education > language_learning'
				| 'education > self_improvement'
				| 'fiction'
				| 'fiction > comedy_fiction'
				| 'fiction > drama'
				| 'fiction > science_fiction'
				| 'government'
				| 'health_and_fitness'
				| 'health_and_fitness > alternative_health'
				| 'health_and_fitness > fitness'
				| 'health_and_fitness > medicine'
				| 'health_and_fitness > mental_health'
				| 'health_and_fitness > nutrition'
				| 'health_and_fitness > sexuality'
				| 'history'
				| 'kids_and_family'
				| 'kids_and_family > education_for_kids'
				| 'kids_and_family > parenting'
				| 'kids_and_family > pets_and_animals'
				| 'kids_and_family > stories_for_kids'
				| 'leisure'
				| 'leisure > animation_and_manga'
				| 'leisure > automotive'
				| 'leisure > aviation'
				| 'leisure > crafts'
				| 'leisure > games'
				| 'leisure > hobbies'
				| 'leisure > home_and_garden'
				| 'leisure > video_games'
				| 'music'
				| 'music > music_commentary'
				| 'music > music_history'
				| 'music > music_interviews'
				| 'news'
				| 'news > business_news'
				| 'news > daily_news'
				| 'news > entertainment_news'
				| 'news > news_commentary'
				| 'news > politics'
				| 'news > sports_news'
				| 'news > tech_news'
				| 'religion_and_spirituality'
				| 'religion_and_spirituality > buddhism'
				| 'religion_and_spirituality > christianity'
				| 'religion_and_spirituality > hinduism'
				| 'religion_and_spirituality > islam'
				| 'religion_and_spirituality > judaism'
				| 'religion_and_spirituality > religion'
				| 'religion_and_spirituality > spirituality'
				| 'science'
				| 'science > astronomy'
				| 'science > chemistry'
				| 'science > earth_sciences'
				| 'science > life_sciences'
				| 'science > mathematics'
				| 'science > natural_sciences'
				| 'science > nature'
				| 'science > physics'
				| 'science > social_sciences'
				| 'society_and_culture'
				| 'society_and_culture > documentary'
				| 'society_and_culture > personal_journals'
				| 'society_and_culture > philosophy'
				| 'society_and_culture > places_and_travel'
				| 'society_and_culture > relationships'
				| 'sports'
				| 'sports > baseball'
				| 'sports > basketball'
				| 'sports > cricket'
				| 'sports > fantasy_sports'
				| 'sports > football'
				| 'sports > golf'
				| 'sports > hockey'
				| 'sports > rugby'
				| 'sports > running'
				| 'sports > soccer'
				| 'sports > swimming'
				| 'sports > tennis'
				| 'sports > volleyball'
				| 'sports > wilderness'
				| 'sports > wrestling'
				| 'technology'
				| 'true_crime'
				| 'tv_and_film'
				| 'tv_and_film > after_shows'
				| 'tv_and_film > film_history'
				| 'tv_and_film > film_interviews'
				| 'tv_and_film > film_reviews'
				| 'tv_and_film > tv_reviews'
				| null;
			/** The ISO 639-1 language code for the channel, published in the RSS feed as `<language>`. */
			language?:
				| 'af'
				| 'be'
				| 'bg'
				| 'ca'
				| 'cs'
				| 'da'
				| 'de-at'
				| 'de-ch'
				| 'de-de'
				| 'de-li'
				| 'de-lu'
				| 'de'
				| 'el'
				| 'en-au'
				| 'en-bz'
				| 'en-ca'
				| 'en-gb'
				| 'en-ie'
				| 'en-jm'
				| 'en-nz'
				| 'en-ph'
				| 'en-tt'
				| 'en-us'
				| 'en-za'
				| 'en-zw'
				| 'en'
				| 'es-ar'
				| 'es-bo'
				| 'es-cl'
				| 'es-co'
				| 'es-cr'
				| 'es-do'
				| 'es-ec'
				| 'es-es'
				| 'es-gt'
				| 'es-hn'
				| 'es-mx'
				| 'es-ni'
				| 'es-pa'
				| 'es-pe'
				| 'es-pr'
				| 'es-py'
				| 'es-sv'
				| 'es-uy'
				| 'es-ve'
				| 'es'
				| 'et'
				| 'eu'
				| 'fi'
				| 'fo'
				| 'fr-be'
				| 'fr-ca'
				| 'fr-ch'
				| 'fr-fr'
				| 'fr-lu'
				| 'fr-mc'
				| 'fr'
				| 'ga'
				| 'gd'
				| 'gl'
				| 'haw'
				| 'hr'
				| 'hu'
				| 'in'
				| 'is'
				| 'it-ch'
				| 'it-it'
				| 'it'
				| 'ja'
				| 'ko'
				| 'mk'
				| 'nl-be'
				| 'nl-nl'
				| 'nl'
				| 'no'
				| 'pl'
				| 'pt-br'
				| 'pt-pt'
				| 'pt'
				| 'ro-mo'
				| 'ro-ro'
				| 'ro'
				| 'ru-mo'
				| 'ru-ru'
				| 'ru'
				| 'sk'
				| 'sl'
				| 'sq'
				| 'sr'
				| 'sv-fi'
				| 'sv-se'
				| 'sv'
				| 'tr'
				| 'uk'
				| 'zh-cn'
				| 'zh-tw'
				| null;
		};
	};
	'channels.delete': {
		/** The hashed id of the Channel */
		channelHashedId: string;
	};
	'channels.get': {
		/** The hashed ID of the channel. */
		channelHashedId: string;
	};
	'channels.list': {
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Page number to retrieve */
		page?: number;
		/** Number of channels per page */
		per_page?: number;
		/** Ordering. Default is ID ASC. Note: Only 'id' and 'created' are supported when using cursor pagination. */
		sort_by?: 'created' | 'id' | 'updated' | 'name';
		/** Ordering Sort Direction (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
		/** Find all of the channels limited to these hashed_ids. */
		'hashed_ids[]'?: Array<string>;
	};
	'channels.listCustomizations': {
		/** Channel Hashed ID */
		channelHashedId: string;
	};
	'channels.update': {
		/** The hashed id of the Channel */
		channelHashedId: string;
		/** The display name for the channel */
		name?: string | null;
		/** The channel's description. */
		description?: string | null;
		/** Whether the episodes are automatically published when added to the channel. Cannot be enabled if podcasting is on. */
		auto_publish_enabled?: boolean;
		/** Whether podcasting is enabled for this channel. */
		podcast_enabled?: boolean;
		/** The page on your own website where you embedded this channel. */
		custom_url?: string | null;
		/** Podcast specific settings for a channel. These settings only take effect if podcasting is enabled for the channel. These values appear in the channel's publicly accessible podcast RSS feed. */
		podcast_settings?: {
			/** The channel's copyright information, published in the RSS feed as `<copyright>`. */
			copyright?: string | null;
			/** The format for episodes for the podcast channel, published in the RSS feed as `<itunes:type>`. `episodic_with_seasons` is published as `episodic`. */
			episode_format?: 'episodic' | 'episodic_with_seasons' | 'serial' | null;
			/** The name of the author(s) for the channel, published in the RSS feed as `<itunes:author>`. */
			author_name?: string | null;
			/** Whether the channel contains explicit content, published in the RSS feed as `<itunes:explicit>`. */
			explicit?: boolean | null;
			/** The podcast owner's name, published in the channel's public RSS feed as `<itunes:owner>`. Podcast directories use this as the show's administrative contact. */
			owner_name?: string | null;
			/** The podcast owner's email address, published in the channel's public RSS feed as `<itunes:owner>`. Podcast directories such as Apple Podcasts require it for ownership verification. */
			owner_email?: string | null;
			/** The primary category for the channel, published in the RSS feed as `<itunes:category>`. */
			category1?:
				| 'arts'
				| 'arts > books'
				| 'arts > design'
				| 'arts > fashion_and_beauty'
				| 'arts > food'
				| 'arts > performing_arts'
				| 'arts > visual_arts'
				| 'business'
				| 'business > careers'
				| 'business > entrepreneurship'
				| 'business > investing'
				| 'business > management'
				| 'business > marketing'
				| 'business > non_profit'
				| 'comedy'
				| 'comedy > comedy_interviews'
				| 'comedy > improv'
				| 'comedy > stand_up'
				| 'education'
				| 'education > courses'
				| 'education > how_to'
				| 'education > language_learning'
				| 'education > self_improvement'
				| 'fiction'
				| 'fiction > comedy_fiction'
				| 'fiction > drama'
				| 'fiction > science_fiction'
				| 'government'
				| 'health_and_fitness'
				| 'health_and_fitness > alternative_health'
				| 'health_and_fitness > fitness'
				| 'health_and_fitness > medicine'
				| 'health_and_fitness > mental_health'
				| 'health_and_fitness > nutrition'
				| 'health_and_fitness > sexuality'
				| 'history'
				| 'kids_and_family'
				| 'kids_and_family > education_for_kids'
				| 'kids_and_family > parenting'
				| 'kids_and_family > pets_and_animals'
				| 'kids_and_family > stories_for_kids'
				| 'leisure'
				| 'leisure > animation_and_manga'
				| 'leisure > automotive'
				| 'leisure > aviation'
				| 'leisure > crafts'
				| 'leisure > games'
				| 'leisure > hobbies'
				| 'leisure > home_and_garden'
				| 'leisure > video_games'
				| 'music'
				| 'music > music_commentary'
				| 'music > music_history'
				| 'music > music_interviews'
				| 'news'
				| 'news > business_news'
				| 'news > daily_news'
				| 'news > entertainment_news'
				| 'news > news_commentary'
				| 'news > politics'
				| 'news > sports_news'
				| 'news > tech_news'
				| 'religion_and_spirituality'
				| 'religion_and_spirituality > buddhism'
				| 'religion_and_spirituality > christianity'
				| 'religion_and_spirituality > hinduism'
				| 'religion_and_spirituality > islam'
				| 'religion_and_spirituality > judaism'
				| 'religion_and_spirituality > religion'
				| 'religion_and_spirituality > spirituality'
				| 'science'
				| 'science > astronomy'
				| 'science > chemistry'
				| 'science > earth_sciences'
				| 'science > life_sciences'
				| 'science > mathematics'
				| 'science > natural_sciences'
				| 'science > nature'
				| 'science > physics'
				| 'science > social_sciences'
				| 'society_and_culture'
				| 'society_and_culture > documentary'
				| 'society_and_culture > personal_journals'
				| 'society_and_culture > philosophy'
				| 'society_and_culture > places_and_travel'
				| 'society_and_culture > relationships'
				| 'sports'
				| 'sports > baseball'
				| 'sports > basketball'
				| 'sports > cricket'
				| 'sports > fantasy_sports'
				| 'sports > football'
				| 'sports > golf'
				| 'sports > hockey'
				| 'sports > rugby'
				| 'sports > running'
				| 'sports > soccer'
				| 'sports > swimming'
				| 'sports > tennis'
				| 'sports > volleyball'
				| 'sports > wilderness'
				| 'sports > wrestling'
				| 'technology'
				| 'true_crime'
				| 'tv_and_film'
				| 'tv_and_film > after_shows'
				| 'tv_and_film > film_history'
				| 'tv_and_film > film_interviews'
				| 'tv_and_film > film_reviews'
				| 'tv_and_film > tv_reviews'
				| null;
			/** The secondary category for the channel, published in the RSS feed as `<itunes:category>`. */
			category2?:
				| 'arts'
				| 'arts > books'
				| 'arts > design'
				| 'arts > fashion_and_beauty'
				| 'arts > food'
				| 'arts > performing_arts'
				| 'arts > visual_arts'
				| 'business'
				| 'business > careers'
				| 'business > entrepreneurship'
				| 'business > investing'
				| 'business > management'
				| 'business > marketing'
				| 'business > non_profit'
				| 'comedy'
				| 'comedy > comedy_interviews'
				| 'comedy > improv'
				| 'comedy > stand_up'
				| 'education'
				| 'education > courses'
				| 'education > how_to'
				| 'education > language_learning'
				| 'education > self_improvement'
				| 'fiction'
				| 'fiction > comedy_fiction'
				| 'fiction > drama'
				| 'fiction > science_fiction'
				| 'government'
				| 'health_and_fitness'
				| 'health_and_fitness > alternative_health'
				| 'health_and_fitness > fitness'
				| 'health_and_fitness > medicine'
				| 'health_and_fitness > mental_health'
				| 'health_and_fitness > nutrition'
				| 'health_and_fitness > sexuality'
				| 'history'
				| 'kids_and_family'
				| 'kids_and_family > education_for_kids'
				| 'kids_and_family > parenting'
				| 'kids_and_family > pets_and_animals'
				| 'kids_and_family > stories_for_kids'
				| 'leisure'
				| 'leisure > animation_and_manga'
				| 'leisure > automotive'
				| 'leisure > aviation'
				| 'leisure > crafts'
				| 'leisure > games'
				| 'leisure > hobbies'
				| 'leisure > home_and_garden'
				| 'leisure > video_games'
				| 'music'
				| 'music > music_commentary'
				| 'music > music_history'
				| 'music > music_interviews'
				| 'news'
				| 'news > business_news'
				| 'news > daily_news'
				| 'news > entertainment_news'
				| 'news > news_commentary'
				| 'news > politics'
				| 'news > sports_news'
				| 'news > tech_news'
				| 'religion_and_spirituality'
				| 'religion_and_spirituality > buddhism'
				| 'religion_and_spirituality > christianity'
				| 'religion_and_spirituality > hinduism'
				| 'religion_and_spirituality > islam'
				| 'religion_and_spirituality > judaism'
				| 'religion_and_spirituality > religion'
				| 'religion_and_spirituality > spirituality'
				| 'science'
				| 'science > astronomy'
				| 'science > chemistry'
				| 'science > earth_sciences'
				| 'science > life_sciences'
				| 'science > mathematics'
				| 'science > natural_sciences'
				| 'science > nature'
				| 'science > physics'
				| 'science > social_sciences'
				| 'society_and_culture'
				| 'society_and_culture > documentary'
				| 'society_and_culture > personal_journals'
				| 'society_and_culture > philosophy'
				| 'society_and_culture > places_and_travel'
				| 'society_and_culture > relationships'
				| 'sports'
				| 'sports > baseball'
				| 'sports > basketball'
				| 'sports > cricket'
				| 'sports > fantasy_sports'
				| 'sports > football'
				| 'sports > golf'
				| 'sports > hockey'
				| 'sports > rugby'
				| 'sports > running'
				| 'sports > soccer'
				| 'sports > swimming'
				| 'sports > tennis'
				| 'sports > volleyball'
				| 'sports > wilderness'
				| 'sports > wrestling'
				| 'technology'
				| 'true_crime'
				| 'tv_and_film'
				| 'tv_and_film > after_shows'
				| 'tv_and_film > film_history'
				| 'tv_and_film > film_interviews'
				| 'tv_and_film > film_reviews'
				| 'tv_and_film > tv_reviews'
				| null;
			/** The third category for the channel, published in the RSS feed as `<itunes:category>`. */
			category3?:
				| 'arts'
				| 'arts > books'
				| 'arts > design'
				| 'arts > fashion_and_beauty'
				| 'arts > food'
				| 'arts > performing_arts'
				| 'arts > visual_arts'
				| 'business'
				| 'business > careers'
				| 'business > entrepreneurship'
				| 'business > investing'
				| 'business > management'
				| 'business > marketing'
				| 'business > non_profit'
				| 'comedy'
				| 'comedy > comedy_interviews'
				| 'comedy > improv'
				| 'comedy > stand_up'
				| 'education'
				| 'education > courses'
				| 'education > how_to'
				| 'education > language_learning'
				| 'education > self_improvement'
				| 'fiction'
				| 'fiction > comedy_fiction'
				| 'fiction > drama'
				| 'fiction > science_fiction'
				| 'government'
				| 'health_and_fitness'
				| 'health_and_fitness > alternative_health'
				| 'health_and_fitness > fitness'
				| 'health_and_fitness > medicine'
				| 'health_and_fitness > mental_health'
				| 'health_and_fitness > nutrition'
				| 'health_and_fitness > sexuality'
				| 'history'
				| 'kids_and_family'
				| 'kids_and_family > education_for_kids'
				| 'kids_and_family > parenting'
				| 'kids_and_family > pets_and_animals'
				| 'kids_and_family > stories_for_kids'
				| 'leisure'
				| 'leisure > animation_and_manga'
				| 'leisure > automotive'
				| 'leisure > aviation'
				| 'leisure > crafts'
				| 'leisure > games'
				| 'leisure > hobbies'
				| 'leisure > home_and_garden'
				| 'leisure > video_games'
				| 'music'
				| 'music > music_commentary'
				| 'music > music_history'
				| 'music > music_interviews'
				| 'news'
				| 'news > business_news'
				| 'news > daily_news'
				| 'news > entertainment_news'
				| 'news > news_commentary'
				| 'news > politics'
				| 'news > sports_news'
				| 'news > tech_news'
				| 'religion_and_spirituality'
				| 'religion_and_spirituality > buddhism'
				| 'religion_and_spirituality > christianity'
				| 'religion_and_spirituality > hinduism'
				| 'religion_and_spirituality > islam'
				| 'religion_and_spirituality > judaism'
				| 'religion_and_spirituality > religion'
				| 'religion_and_spirituality > spirituality'
				| 'science'
				| 'science > astronomy'
				| 'science > chemistry'
				| 'science > earth_sciences'
				| 'science > life_sciences'
				| 'science > mathematics'
				| 'science > natural_sciences'
				| 'science > nature'
				| 'science > physics'
				| 'science > social_sciences'
				| 'society_and_culture'
				| 'society_and_culture > documentary'
				| 'society_and_culture > personal_journals'
				| 'society_and_culture > philosophy'
				| 'society_and_culture > places_and_travel'
				| 'society_and_culture > relationships'
				| 'sports'
				| 'sports > baseball'
				| 'sports > basketball'
				| 'sports > cricket'
				| 'sports > fantasy_sports'
				| 'sports > football'
				| 'sports > golf'
				| 'sports > hockey'
				| 'sports > rugby'
				| 'sports > running'
				| 'sports > soccer'
				| 'sports > swimming'
				| 'sports > tennis'
				| 'sports > volleyball'
				| 'sports > wilderness'
				| 'sports > wrestling'
				| 'technology'
				| 'true_crime'
				| 'tv_and_film'
				| 'tv_and_film > after_shows'
				| 'tv_and_film > film_history'
				| 'tv_and_film > film_interviews'
				| 'tv_and_film > film_reviews'
				| 'tv_and_film > tv_reviews'
				| null;
			/** The ISO 639-1 language code for the channel, published in the RSS feed as `<language>`. */
			language?:
				| 'af'
				| 'be'
				| 'bg'
				| 'ca'
				| 'cs'
				| 'da'
				| 'de-at'
				| 'de-ch'
				| 'de-de'
				| 'de-li'
				| 'de-lu'
				| 'de'
				| 'el'
				| 'en-au'
				| 'en-bz'
				| 'en-ca'
				| 'en-gb'
				| 'en-ie'
				| 'en-jm'
				| 'en-nz'
				| 'en-ph'
				| 'en-tt'
				| 'en-us'
				| 'en-za'
				| 'en-zw'
				| 'en'
				| 'es-ar'
				| 'es-bo'
				| 'es-cl'
				| 'es-co'
				| 'es-cr'
				| 'es-do'
				| 'es-ec'
				| 'es-es'
				| 'es-gt'
				| 'es-hn'
				| 'es-mx'
				| 'es-ni'
				| 'es-pa'
				| 'es-pe'
				| 'es-pr'
				| 'es-py'
				| 'es-sv'
				| 'es-uy'
				| 'es-ve'
				| 'es'
				| 'et'
				| 'eu'
				| 'fi'
				| 'fo'
				| 'fr-be'
				| 'fr-ca'
				| 'fr-ch'
				| 'fr-fr'
				| 'fr-lu'
				| 'fr-mc'
				| 'fr'
				| 'ga'
				| 'gd'
				| 'gl'
				| 'haw'
				| 'hr'
				| 'hu'
				| 'in'
				| 'is'
				| 'it-ch'
				| 'it-it'
				| 'it'
				| 'ja'
				| 'ko'
				| 'mk'
				| 'nl-be'
				| 'nl-nl'
				| 'nl'
				| 'no'
				| 'pl'
				| 'pt-br'
				| 'pt-pt'
				| 'pt'
				| 'ro-mo'
				| 'ro-ro'
				| 'ro'
				| 'ru-mo'
				| 'ru-ru'
				| 'ru'
				| 'sk'
				| 'sl'
				| 'sq'
				| 'sr'
				| 'sv-fi'
				| 'sv-se'
				| 'sv'
				| 'tr'
				| 'uk'
				| 'zh-cn'
				| 'zh-tw'
				| null;
		};
	};
	'contacts.invite': {
		/** A comma-, whitespace-, or newline-separated list of email addresses to invite to the account. Each entry becomes a new contact if one does not already exist for that email. */
		contacts: string;
	};
	'customMetadataFieldDefinitions.archive': {
		/** The field's immutable key */
		key: string;
	};
	'customMetadataFieldDefinitions.create': {
		/** The field's immutable identifier, unique within the account. Lowercase letters, numbers, underscores, and hyphens only; cannot start with an underscore or be a reserved name. */
		key: string;
		/** The field's display name. Must be unique per account among active fields (case-insensitive). */
		label: string;
		/** The field's data type. Immutable after creation. */
		field_type:
			| 'text'
			| 'number'
			| 'date'
			| 'boolean'
			| 'single_select'
			| 'short_text'
			| 'time'
			| 'datetime'
			| 'multi_select';
		/** An optional default value for the field, matching the field_type's format. */
		default_value?: string | null;
		/** The field's display order within the account, ascending from 0. */
		position?: number | null;
		/** Type-specific configuration. Only valid for field types that have any; currently the select options for a single_select or multi_select field. */
		config?: {
			/** The options to create on a single_select or multi_select field. */
			options: Array<{
				/** The option's immutable identifier, unique within the field. Defaults to a parameterized label. */
				key?: string;
				/** The option's display name. */
				label: string;
				/** The option's display order within the field, ascending from 0. */
				position?: number | null;
			}>;
		};
	};
	'customMetadataFieldDefinitions.get': {
		/** The field's immutable key */
		key: string;
	};
	'customMetadataFieldDefinitions.list': {
		/** Include archived fields in the response */
		include_archived?: boolean;
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
	};
	'customMetadataFieldDefinitions.restore': {
		/** The field's immutable key */
		key: string;
	};
	'customMetadataFieldDefinitions.update': {
		/** The field's immutable key */
		key: string;
		/** The field's display name. Must be unique per account among active fields (case-insensitive). */
		label?: string;
		/** A default value for the field, matching the field_type's format. */
		default_value?: string | null;
		/** The field's display order within the account, ascending from 0. */
		position?: number | null;
		/** Type-specific configuration changes. Only valid for field types that have any; currently option add, edit, or remove operations for a single_select or multi_select field. */
		config?: {
			/** Option add, edit, or remove operations, matched by their immutable key. */
			options: Array<{
				/** The option's immutable identifier. Required to edit or remove an existing option; defaults to a parameterized label when adding. */
				key?: string;
				/** The option's display name. Required when adding a new option. */
				label?: string;
				/** The option's display order within the field, ascending from 0. */
				position?: number | null;
				/** When true, removes the option identified by key instead of adding or editing it. */
				destroy?: boolean;
				/** When true, allows removing an option that is still in use by media values. */
				force?: boolean;
			}>;
		};
	};
	'customMetadataFieldValues.clear': {
		/** The hashed ID of the media whose custom metadata field value is to be cleared. */
		mediaHashedId: string;
		/** The field definition's immutable key. */
		key: string;
	};
	'customMetadataFieldValues.get': {
		/** The hashed ID of the media whose custom metadata field value is to be retrieved. */
		mediaHashedId: string;
		/** The field definition's immutable key. */
		key: string;
	};
	'customMetadataFieldValues.list': {
		/** The hashed ID of the media whose custom metadata field values are to be retrieved. */
		mediaHashedId: string;
	};
	'customMetadataFieldValues.set': {
		/** The hashed ID of the media whose custom metadata field value is to be set. */
		mediaHashedId: string;
		/** The field definition's immutable key. */
		key: string;
		/** The new value for this field, typed to match the definition's `field_type`: a string for text-like types (text, short_text, time, datetime), a number for `number`, an ISO 8601 date string like "2026-07-10" for `date`, a boolean for `boolean`, the chosen option's key (a string) for… */
		value?: (string | number | boolean | Array<string>) | null;
	};
	'customizations.create': {
		/** The hashed ID of the video. */
		mediaId: string;
		/** If set to true, the video will play as soon as it’s ready. Note that autoplay might not work on some devices and browsers. */
		autoPlay?: boolean;
		/** If set to true, controls like the big play button, playbar, volume, etc. will be visible as soon as the video is embedded. */
		controlsVisibleOnLoad?: boolean;
		/** If set to false, the option to “Copy Link and Thumbnail” will be removed when right-clicking on the video. */
		copyLinkAndThumbnailEnabled?: boolean;
		/** If set to true, data for each viewing session will not be tracked. */
		doNotTrack?: boolean;
		/** Associate a specific email address with this video’s viewing sessions. */
		email?: string;
		/** Determines what happens when the video ends. Options are default (stays on the last frame), reset (shows thumbnail and controls), and loop (plays again from the start). */
		endVideoBehavior?: string;
		/** If set to true, the video will try to play in a pseudo-fullscreen mode on certain mobile devices. */
		fakeFullscreen?: boolean;
		/** Resizes the video when there's a discrepancy between its aspect ratio and that of its parent container. Options are contain, cover, fill, and none. */
		fitStrategy?: string;
		/** If set to true, the fullscreen button will be available as a video control. */
		fullscreenButton?: boolean;
		/** If set to false, the video will not automatically go to fullscreen mode on mobile when rotated to landscape. */
		fullscreenOnRotateToLandscape?: boolean;
		/** If set to false, the key moments feature will be disabled. */
		keyMoments?: boolean;
		/** If set to true, the video will start in a muted state. */
		muted?: boolean;
		/** If set to false, the playback speed controls in the settings menu will be hidden. */
		playbackRateControl?: boolean;
		/** If set to true, the playbar will be available. If set to false, it will be hidden. */
		playbar?: boolean;
		/** Indicates if the play button is visible. */
		playButton?: boolean;
		/** Changes the base color of the player. Expects a hexadecimal rgb string. */
		playerColor?: string;
		/** Enables the use of specially crafted links on the page to associate with a video, turning them into a playlist. */
		playlistLinks?: boolean;
		/** If set to true and this video has a playlist, it will loop back to the first video after the last one has finished. */
		playlistLoop?: boolean;
		/** If set to false, videos will play within the native mobile player. */
		playsinline?: boolean;
		/** If set to false, animations for the Pause and Play symbols will be removed. */
		playPauseNotifier?: boolean;
		/** If set to false for a muted autoplay video, the video won't pause when out of view. */
		playSuspendedOffScreen?: boolean;
		plugin?: {
			videoThumbnail?: {
				/** If set to false, removes the “Click to Play” button on video thumbnails. */
				clickToPlayButton?: boolean;
			};
			'socialbar-v1'?: {
				buttons?: string;
				showTweetCount?: boolean;
				tweetText?: string;
				height?: number;
			};
			chapters?: {
				visibleOnLoad?: boolean;
				chapterList?: Array<{
					id?: string;
					title?: string;
					time?: string;
					deleted?: string;
				}>;
				on?: boolean;
			};
			/** Adds a Call To Action to your Video */
			'postRoll-v1'?: {
				/** If set to true, allows the video to be rewatched. */
				rewatch?: boolean;
				/** The URL of the text to be displayed. */
				text?: string;
				/** The URL of the link to be displayed. */
				link?: string;
				/** The time when the post-roll should be displayed. Can be a string like "end" or a number representing seconds. */
				time?: string | number;
				/** If set to true, the post-roll will automatically adjust its size. */
				autoSize?: boolean;
				style?: {
					/** The background color of the post-roll. */
					backgroundColor?: string;
				};
				/** The type of call-to-action to be displayed. Typically set to "text". Other options are "image" which allows for "altText", and "html". */
				ctaType?: string;
				/** If set to true, the post-roll is enabled. */
				on?: boolean;
				/** The key used for tracking conversion opportunities. */
				conversionOpportunityKey?: string;
			};
			/** Enables closed captions for the video */
			'captions-v1'?: {
				/** If set to true, the captions plugin is enabled and captions controls will be available to viewers. */
				on?: boolean;
				/** If set to true, captions will be turned on automatically when the video loads. Only takes effect when the captions plugin is enabled. */
				onByDefault?: boolean;
			};
		};
		/** Sets the video’s preload property. Possible values are metadata, auto, none, true, and false. */
		preload?: string;
		/** If set to false, the video quality selector in the settings menu will be hidden. */
		qualityControl?: boolean;
		/** Specifies the maximum quality the video will play at. */
		qualityMax?: number;
		/** Specifies the minimum quality the video will play at. */
		qualityMin?: number;
		/** Determines if the video should resume from where the viewer left off. Options are true, false, and auto. */
		resumable?: string;
		/** If set to true, the video’s metadata will be injected into the page’s markup for SEO. */
		seo?: boolean;
		/** If set to true, the settings control will be available. */
		settingsControl?: boolean;
		/** Determines how videos handle autoplay in contexts where normal autoplay might be blocked. Options are true, allow, and false. */
		silentAutoPlay?: string;
		smallPlayButton?: boolean;
		/** Overrides the thumbnail image that appears before the video plays. */
		stillUrl?: string;
		/** Sets the starting time of the video. */
		time?: string;
		/** Sets the Thumbnail Alt Text for the media. */
		thumbnailAltText?: string;
		/** When set to true, the video will adjust its size according to its parent element. It can also be an object specifying min/max width or height. */
		videoFoam?:
			| boolean
			| {
					/** Minimum width the video can be resized to. */
					minWidth?: number;
					/** Maximum width the video can be resized to. */
					maxWidth?: number;
					/** Minimum height the video can be resized to. */
					minHeight?: number;
					/** Maximum height the video can be resized to. */
					maxHeight?: number;
			  };
		/** Sets the volume of the video. */
		volume?: number;
		/** When set to true, a volume control is available over the video. */
		volumeControl?: boolean;
		/** If set to transparent, the background behind the player will be transparent instead of black. */
		wmode?: string;
	};
	'customizations.deleteAll': {
		/** The hashed ID of the media whose customizations are to be deleted. */
		mediaId: string;
	};
	'customizations.getAccess': {
		/** The hashed ID of the video. */
		mediaId: string;
	};
	'customizations.getAccessibility': {
		/** The hashed ID of the video. */
		mediaId: string;
	};
	'customizations.getAppearance': {
		/** The hashed ID of the video. */
		mediaId: string;
	};
	'customizations.getEngagement': {
		/** The hashed ID of the video. */
		mediaId: string;
	};
	'customizations.getLeadCapture': {
		/** The hashed ID of the video. */
		mediaId: string;
	};
	'customizations.getPlayback': {
		/** The hashed ID of the video. */
		mediaId: string;
	};
	'customizations.getRelatedMedia': {
		/** The hashed ID of the video. */
		mediaId: string;
	};
	'customizations.getSharing': {
		/** The hashed ID of the video. */
		mediaId: string;
	};
	'customizations.getThumbnail': {
		/** The hashed ID of the video. */
		mediaId: string;
	};
	'customizations.list': {
		/** The hashed ID of the video. */
		mediaId: string;
	};
	'customizations.listChapters': {
		/** The hashed ID of the media. */
		mediaId: string;
	};
	'customizations.update': {
		/** The hashed ID of the video to be customized. */
		mediaId: string;
		/** If set to true, the video will play as soon as it’s ready. Note that autoplay might not work on some devices and browsers. */
		autoPlay?: boolean;
		/** If set to true, controls like the big play button, playbar, volume, etc. will be visible as soon as the video is embedded. */
		controlsVisibleOnLoad?: boolean;
		/** If set to false, the option to “Copy Link and Thumbnail” will be removed when right-clicking on the video. */
		copyLinkAndThumbnailEnabled?: boolean;
		/** If set to true, data for each viewing session will not be tracked. */
		doNotTrack?: boolean;
		/** Associate a specific email address with this video’s viewing sessions. */
		email?: string;
		/** Determines what happens when the video ends. Options are default (stays on the last frame), reset (shows thumbnail and controls), and loop (plays again from the start). */
		endVideoBehavior?: string;
		/** If set to true, the video will try to play in a pseudo-fullscreen mode on certain mobile devices. */
		fakeFullscreen?: boolean;
		/** Resizes the video when there's a discrepancy between its aspect ratio and that of its parent container. Options are contain, cover, fill, and none. */
		fitStrategy?: string;
		/** If set to true, the fullscreen button will be available as a video control. */
		fullscreenButton?: boolean;
		/** If set to false, the video will not automatically go to fullscreen mode on mobile when rotated to landscape. */
		fullscreenOnRotateToLandscape?: boolean;
		/** If set to false, the key moments feature will be disabled. */
		keyMoments?: boolean;
		/** If set to true, the video will start in a muted state. */
		muted?: boolean;
		/** If set to false, the playback speed controls in the settings menu will be hidden. */
		playbackRateControl?: boolean;
		/** If set to true, the playbar will be available. If set to false, it will be hidden. */
		playbar?: boolean;
		/** Indicates if the play button is visible. */
		playButton?: boolean;
		/** Changes the base color of the player. Expects a hexadecimal rgb string. */
		playerColor?: string;
		/** Enables the use of specially crafted links on the page to associate with a video, turning them into a playlist. */
		playlistLinks?: boolean;
		/** If set to true and this video has a playlist, it will loop back to the first video after the last one has finished. */
		playlistLoop?: boolean;
		/** If set to false, videos will play within the native mobile player. */
		playsinline?: boolean;
		/** If set to false, animations for the Pause and Play symbols will be removed. */
		playPauseNotifier?: boolean;
		/** If set to false for a muted autoplay video, the video won't pause when out of view. */
		playSuspendedOffScreen?: boolean;
		plugin?: {
			videoThumbnail?: {
				/** If set to false, removes the “Click to Play” button on video thumbnails. */
				clickToPlayButton?: boolean;
			};
			'socialbar-v1'?: {
				buttons?: string;
				showTweetCount?: boolean;
				tweetText?: string;
				height?: number;
			};
			chapters?: {
				visibleOnLoad?: boolean;
				chapterList?: Array<{
					id?: string;
					title?: string;
					time?: string;
					deleted?: string;
				}>;
				on?: boolean;
			};
			/** Adds a Call To Action to your Video */
			'postRoll-v1'?: {
				/** If set to true, allows the video to be rewatched. */
				rewatch?: boolean;
				/** The URL of the text to be displayed. */
				text?: string;
				/** The URL of the link to be displayed. */
				link?: string;
				/** The time when the post-roll should be displayed. Can be a string like "end" or a number representing seconds. */
				time?: string | number;
				/** If set to true, the post-roll will automatically adjust its size. */
				autoSize?: boolean;
				style?: {
					/** The background color of the post-roll. */
					backgroundColor?: string;
				};
				/** The type of call-to-action to be displayed. Typically set to "text". Other options are "image" which allows for "altText", and "html". */
				ctaType?: string;
				/** If set to true, the post-roll is enabled. */
				on?: boolean;
				/** The key used for tracking conversion opportunities. */
				conversionOpportunityKey?: string;
			};
			/** Enables closed captions for the video */
			'captions-v1'?: {
				/** If set to true, the captions plugin is enabled and captions controls will be available to viewers. */
				on?: boolean;
				/** If set to true, captions will be turned on automatically when the video loads. Only takes effect when the captions plugin is enabled. */
				onByDefault?: boolean;
			};
		};
		/** Sets the video’s preload property. Possible values are metadata, auto, none, true, and false. */
		preload?: string;
		/** If set to false, the video quality selector in the settings menu will be hidden. */
		qualityControl?: boolean;
		/** Specifies the maximum quality the video will play at. */
		qualityMax?: number;
		/** Specifies the minimum quality the video will play at. */
		qualityMin?: number;
		/** Determines if the video should resume from where the viewer left off. Options are true, false, and auto. */
		resumable?: string;
		/** If set to true, the video’s metadata will be injected into the page’s markup for SEO. */
		seo?: boolean;
		/** If set to true, the settings control will be available. */
		settingsControl?: boolean;
		/** Determines how videos handle autoplay in contexts where normal autoplay might be blocked. Options are true, allow, and false. */
		silentAutoPlay?: string;
		smallPlayButton?: boolean;
		/** Overrides the thumbnail image that appears before the video plays. */
		stillUrl?: string;
		/** Sets the starting time of the video. */
		time?: string;
		/** Sets the Thumbnail Alt Text for the media. */
		thumbnailAltText?: string;
		/** When set to true, the video will adjust its size according to its parent element. It can also be an object specifying min/max width or height. */
		videoFoam?:
			| boolean
			| {
					/** Minimum width the video can be resized to. */
					minWidth?: number;
					/** Maximum width the video can be resized to. */
					maxWidth?: number;
					/** Minimum height the video can be resized to. */
					minHeight?: number;
					/** Maximum height the video can be resized to. */
					maxHeight?: number;
			  };
		/** Sets the volume of the video. */
		volume?: number;
		/** When set to true, a volume control is available over the video. */
		volumeControl?: boolean;
		/** If set to transparent, the background behind the player will be transparent instead of black. */
		wmode?: string;
	};
	'customizations.updateAccess': {
		/** The hashed ID of the video to be customized. */
		mediaId: string;
		private?: {
			/** Whether password protection is enabled for the video. */
			password_protect_on?: boolean;
		};
		encrypted?: {
			/** The password viewers must enter. Stored encrypted; also returned by the show endpoint. */
			password_protect_password?: string;
		};
		plugin?: {
			passwordProtectedVideo?: {
				/** Whether the password-protection plugin is enabled. */
				on?: boolean;
				/** Optional challenge/prompt text shown to viewers. */
				challenge?: string;
				/** Internal source marker for the protection plugin. */
				src?: string;
				/** Whether the password check is performed asynchronously. */
				async?: boolean;
			};
		};
	};
	'customizations.updateAccessibility': {
		/** The hashed ID of the video to be customized. */
		mediaId: string;
		/** Background color of the captions as a hexadecimal RGB string (no leading '#'). */
		captionsBackgroundColor?: string;
		/** Corner radius of the captions background in pixels. */
		captionsBorderRadius?: number;
		/** Color of the captions text as a hexadecimal RGB string (no leading '#'). */
		captionsTextColor?: string;
		/** Size of the captions text in pixels. */
		captionsTextSize?: number;
		/** Font family used for the captions text. */
		captionsFontFamily?: string;
		/** If true, the interactive transcript is shown alongside the video. */
		transcriptEnabled?: boolean;
		/** If true, speaker labels are displayed in the transcript. */
		showTranscriptSpeakers?: boolean;
		/** If true, the audio description control is available to viewers. */
		audioDescriptionControl?: boolean;
		plugin?: {
			/** Modern captions plugin configuration. */
			captions?: {
				/** If set to true, the captions plugin is enabled and captions controls will be available to viewers. */
				on?: boolean;
				/** If set to true, captions will be turned on automatically when the video loads. Only takes effect when the captions plugin is enabled. */
				onByDefault?: boolean;
			};
			/** Enables closed captions for the video. */
			'captions-v1'?: {
				/** If set to true, the captions plugin is enabled and captions controls will be available to viewers. */
				on?: boolean;
				/** If set to true, captions will be turned on automatically when the video loads. Only takes effect when the captions plugin is enabled. */
				onByDefault?: boolean;
			};
			/** Enables an extended audio description track for the video. */
			extendedAudioDescription?: {
				/** If set to true, the extended audio description plugin is enabled. */
				on?: boolean;
			};
		};
	};
	'customizations.updateAppearance': {
		/** The hashed ID of the video to be customized. */
		mediaId: string;
		/** Base color of the player as a hexadecimal RGB string (no leading '#'). */
		playerColor?: string;
		/** Optional gradient applied to the player color. */
		playerColorGradient?: {
			/** Whether the gradient is enabled. */
			on?: boolean;
			/** Ordered list of [hex color, stop] pairs defining the gradient. */
			colors?: Array<Array<WistiaJsonValue>>;
		};
		/** Corner radius of the player in pixels. 0 disables rounding. */
		roundedPlayer?: number;
		/** If true, player controls render on an opaque background. */
		opaqueControls?: boolean;
		/** If true, control icons use a higher-contrast treatment. */
		contrastIcons?: boolean;
		/** If false, Wistia branding is hidden on the player. */
		branding?: boolean;
		/** If true, your customer logo is shown on the player. */
		showCustomerLogo?: boolean;
		/** URL of the customer logo image to display on the player. */
		customerLogoImageUrl?: string;
		/** URL the customer logo links to when clicked. */
		customerLogoTargetUrl?: string;
		/** Placement of the customer logo on the player (e.g. top-right). */
		customerLogoPlacement?: string;
		/** Size of the customer logo as a percentage of the player. */
		customerLogoSizePercent?: number;
	};
	'customizations.updateChapters': {
		/** The hashed ID of the media to be customized. */
		mediaId: string;
		plugin?: {
			chapters?: {
				/** Whether chapters are enabled. */
				on?: boolean;
				/** Whether the chapter list is visible when the player loads. */
				visibleOnLoad?: boolean;
				/** The ordered list of chapters. */
				chapterList?: Array<{
					id?: string;
					title?: string;
					/** Start time of the chapter, in seconds. */
					time?: string;
					deleted?: string;
				}>;
			};
			audioChapters?: {
				on?: boolean;
				visibleOnLoad?: boolean;
				chapterList?: Array<{
					id?: string;
					title?: string;
					time?: string;
					deleted?: string;
				}>;
			};
		};
	};
	'customizations.updateEngagement': {
		/** The hashed ID of the video to be customized. */
		mediaId: string;
		/** Container for engagement plugin configurations. */
		plugin?: {
			/** Adds a Call To Action to your Video. */
			'postRoll-v1'?: {
				/** If set to true, allows the video to be rewatched. */
				rewatch?: boolean;
				/** The text to be displayed. */
				text?: string;
				/** The URL of the link to be displayed. */
				link?: string;
				/** The time when the post-roll should be displayed. Can be a string like "end" or a number representing seconds. */
				time?: string | number;
				/** If set to true, the post-roll will automatically adjust its size. */
				autoSize?: boolean;
				style?: {
					/** The background color of the post-roll. */
					backgroundColor?: string;
				};
				/** The type of call-to-action to be displayed. Typically set to "text". Other options are "image" which allows for "altText", and "html". */
				ctaType?: string;
				/** If set to true, the post-roll is enabled. */
				on?: boolean;
				/** The key used for tracking conversion opportunities. */
				conversionOpportunityKey?: string;
			};
			/** Timed annotation links that appear over the video at specific times. */
			'midrollLink-v1'?: {
				/** If set to true, the timed annotation links are enabled. */
				on?: boolean;
				/** The set of annotation links. */
				links?: Array<{
					/** The text of the annotation link. */
					text?: string;
					/** The URL the annotation link points to. */
					url?: string;
					/** The time (in seconds) at which the link appears. */
					time?: string;
					/** How long (in seconds) the link remains visible. */
					duration?: string;
				}>;
			};
		};
	};
	'customizations.updateLeadCapture': {
		/** The hashed ID of the video to be customized. */
		mediaId: string;
		/** Which lead-capture mechanism to configure. */
		provider: 'wistia_form' | 'hubspot' | 'marketo' | 'pardot';
		/** Whether the selected provider is turned on. Defaults to true. */
		enabled?: boolean;
		/** Provider-specific settings. Only the fields relevant to the chosen provider are used. */
		settings?: {
			/** When the form appears: "start"/"before", a number of seconds, or "end". */
			time?: string;
			/** Whether the viewer may skip the form. */
			allowSkip?: boolean;
			/** (Wistia Form) The hashed ID of the Wistia form to embed. */
			hashedId?: string;
			/** (Wistia Form) How the form is displayed. */
			displayMode?: string;
			/** (Wistia Form) Whether to show the Wistia logo on the form. */
			showLogo?: boolean;
			/** Background color of the form as a hex string. */
			backgroundColor?: string;
			/** (HubSpot/Marketo/Pardot) The external form identifier. */
			formId?: string;
			/** (HubSpot) The HubSpot portal/account identifier. */
			portalId?: string;
		};
	};
	'customizations.updatePlayback': {
		/** The hashed ID of the video to be customized. */
		mediaId: string;
		/** If set to true, the video will play as soon as it’s ready. Note that autoplay might not work on some devices and browsers. */
		autoPlay?: boolean;
		/** Determines how videos handle autoplay in contexts where normal autoplay might be blocked. Options are "true", "allow", and "false". */
		silentAutoPlay?: string;
		/** If set to true, the video will start in a muted state. */
		muted?: boolean;
		/** Sets the volume of the video. */
		volume?: number;
		/** If set to true, controls like the big play button, playbar, volume, etc. will be visible as soon as the video is embedded. */
		controlsVisibleOnLoad?: boolean;
		/** Indicates if the play button is visible. */
		playButton?: boolean;
		/** If set to true, the small play button control is shown. */
		smallPlayButton?: boolean;
		/** If set to true, the playbar will be available. If set to false, it will be hidden. */
		playbar?: boolean;
		/** When set to true, a volume control is available over the video. */
		volumeControl?: boolean;
		/** If set to true, the fullscreen button will be available as a video control. */
		fullscreenButton?: boolean;
		/** If set to true, the settings control will be available. */
		settingsControl?: boolean;
		/** If set to false, the playback speed controls in the settings menu will be hidden. */
		playbackRateControl?: boolean;
		/** If set to false, the video quality selector in the settings menu will be hidden. */
		qualityControl?: boolean;
		/** Specifies the minimum quality the video will play at. */
		qualityMin?: number;
		/** Specifies the maximum quality the video will play at. */
		qualityMax?: number;
		/** Sets the default video quality the video will play at. */
		videoQuality?: string;
		/** If set to true, HLS adaptive bitrate streaming is enabled. */
		hls?: boolean;
		/** Determines what happens when the video ends. Options are "default" (stays on the last frame), "reset" (shows thumbnail and controls), and "loop" (plays again from the start). */
		endVideoBehavior?: string;
		/** If set to false, videos will play within the native mobile player. */
		playsinline?: boolean;
		/** If set to true and this video has a playlist, it will loop back to the first video after the last one has finished. */
		playlistLoop?: boolean;
		/** Enables the use of specially crafted links on the page to associate with a video, turning them into a playlist. */
		playlistLinks?: boolean;
		/** If set to false, animations for the Pause and Play symbols will be removed. */
		playPauseNotifier?: boolean;
		/** If set to false for a muted autoplay video, the video won’t pause when out of view. */
		playSuspendedOffScreen?: boolean;
		/** Determines if the video should resume from where the viewer left off. Options are "true", "false", and "auto". */
		resumable?: string;
		/** Sets the video’s preload property. Possible values are metadata, auto, none, true, and false. */
		preload?: string;
		/** Sets the starting time of the video. */
		time?: string;
		/** If set to false, the key moments feature will be disabled. */
		keyMoments?: boolean;
		/** If set to false, the video will not automatically go to fullscreen mode on mobile when rotated to landscape. */
		fullscreenOnRotateToLandscape?: boolean;
		/** If set to true, the video will try to play in a pseudo-fullscreen mode on certain mobile devices. */
		fakeFullScreen?: boolean;
		/** When set to true, the video will adjust its size according to its parent element. It can also be an object specifying min/max width or height. */
		videoFoam?:
			| boolean
			| {
					/** Minimum width the video can be resized to. */
					minWidth?: number;
					/** Maximum width the video can be resized to. */
					maxWidth?: number;
					/** Minimum height the video can be resized to. */
					minHeight?: number;
					/** Maximum height the video can be resized to. */
					maxHeight?: number;
			  };
		/** If set to transparent, the background behind the player will be transparent instead of black. */
		wmode?: string;
		/** Controls when the big play button appears, expressed as a string. */
		bpbTime?: string;
		/** If set to true, the video is rendered as a spherical (360-degree) video. */
		spherical?: boolean;
		/** If set to true, viewers can click to enable sound on a muted video. */
		clickForSound?: boolean;
		/** If set to true, the video’s metadata will be injected into the page’s markup for SEO. */
		seo?: boolean;
		/** If set to true, data for each viewing session will not be tracked. */
		doNotTrack?: boolean;
		/** If set to false, the option to “Copy Link and Thumbnail” will be removed when right-clicking on the video. */
		copyLinkAndThumbnailEnabled?: boolean;
		/** Associate a specific email address with this video’s viewing sessions. */
		email?: string;
		/** Google Analytics tracking configuration to associate with this video’s viewing sessions. */
		googleAnalytics?: string;
	};
	'customizations.updateRelatedMedia': {
		/** The hashed ID of the video to be customized. */
		mediaId: string;
		plugin?: {
			/** Configuration for the related-media recommendations plugin. */
			relatedMedia?: {
				/** Whether related-media recommendations are enabled. */
				on?: boolean;
				/** Ordered list of media hashed IDs to recommend. */
				hashedIdList?: Array<string>;
				/** If true, recommendations are shown when the video is paused. */
				shouldShowOnPause?: boolean;
				/** If true, recommendations are shown when the video ends. */
				shouldShowOnEnd?: boolean;
				/** Label text displayed above the recommended media. */
				mediaLabelText?: string;
				/** Text shown on the watch button for a recommended media. */
				watchButtonText?: string;
			};
		};
	};
	'customizations.updateSharing': {
		/** The hashed ID of the video to be customized. */
		mediaId: string;
		plugin?: {
			/** Configuration for the share bar plugin. */
			share?: {
				/** Whether the share bar is enabled. */
				on?: boolean;
				/** Complete ordered list of share channels to enable on the share bar. This replaces the entire list — include every channel you want active. To enable downloads, include "download" here AND set downloadType. */
				channels?: Array<
					'embed' | 'email' | 'download' | 'facebook' | 'twitter' | 'linkedIn'
				>;
				/** Default text used when sharing the video to X/Twitter. */
				tweetText?: string;
				/** Which download quality is offered to viewers. Only takes effect when "download" is included in the channels array. */
				downloadType?: 'sd_mp4' | 'hd_mp4' | 'original' | 'all_qualities';
				/** URL used in place of the default share URL. */
				overrideUrl?: string;
				/** URL of the page the share bar should reference. */
				pageUrl?: string;
				/** Title of the page the share bar should reference. */
				pageTitle?: string;
				/** The key used for tracking conversion opportunities. Managed by Wistia when the share bar is enabled. */
				conversionOpportunityKey?: string;
			};
		};
	};
	'customizations.updateThumbnail': {
		/** The hashed ID of the video to be customized. */
		mediaId: string;
		/** Overrides the thumbnail image that appears before the video plays. When a text overlay is included, the text is drawn into this image. Send null to go back to the video's own thumbnail. */
		stillUrl?: string | null;
		/** Alt text for the thumbnail image, used for accessibility. */
		thumbnailAltText?: string;
		/** Resizes the thumbnail when there's a discrepancy between its aspect ratio and that of its parent container. Options are contain, cover, fill, and none. */
		fitStrategy?: string;
		/** The thumbnail image before any text overlay is drawn on it. Send null to clear it. */
		unalteredStillImageAsset?: {
			/** URL of the image. */
			url: string;
			/** Width of the image in pixels. */
			width: number | string;
			/** Height of the image in pixels. */
			height: number | string;
		} | null;
		/** Container for thumbnail-related player plugin configurations. */
		plugin?: {
			/** Looping video thumbnail (a short clip used as the poster). */
			videoThumbnail?: {
				/** If set to false, removes the “Click to Play” button on video thumbnails. */
				clickToPlayButton?: boolean;
				/** Click-for-sound button on the looping thumbnail. */
				clickForSound?: {
					on?: boolean;
					showText?: boolean;
				};
				/** The hashed ID of the media used as the looping video thumbnail. */
				hashedId?: string;
				/** Start time of the trimmed clip used as the video thumbnail. */
				trimStart?: string;
				/** End time of the trimmed clip used as the video thumbnail. */
				trimEnd?: string;
				/** Priority mode controlling how the video thumbnail is loaded. */
				priorityMode?: string;
			};
			/** Text overlay rendered on top of the thumbnail. */
			'thumbnailTextOverlay-v2'?: {
				/** If set to true, the text overlay is enabled. */
				on?: boolean;
				/** The text displayed in the overlay. */
				text?: string;
			};
		};
	};
	'deletedMedia.list': {
		/** Restrict the results to the deleted media with these hashed IDs. */
		'hashed_ids[]'?: Array<string>;
		/** Field to order by. When omitted, results are ordered most-recently-deleted first. */
		sort_by?: 'id' | 'deleted' | 'name' | 'type' | 'created';
		/** Direction to order by. (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
	};
	'deletedMedia.restore': {
		/** The hashed ids of the soft-deleted media to restore. Up to 1000 at a time. */
		media_hashed_ids: Array<string>;
		/** Optional hashed id of the folder to restore the media into. If omitted, each media returns to the folder it was deleted from. */
		folder_id?: string;
	};
	'expiringAccessTokens.create': {
		expiring_access_token?: {
			/** an ISO8601 string of when the token will expire, defaults to two days from creation */
			expires_at?: string;
			/** The scopes the token will be granted, each of which the API token creating it must hold. Defaults to that token's scopes. `graphql:all` lets the token authorize iframe embeds such as the transcript editor, and a token with full access already includes it. */
			scopes?: Array<string>;
			/** The rules the token carries. Each rule names one object by `type` and `id` and lists the `permissions` granted on it; which permissions a rule may grant depends on its `type`. Any permission implicitly allows viewing the object; every other permission must be declared explicitly. The token's… */
			authorizations?: Array<
				| {
						type: 'media';
						/** The media's hashed id. */
						id: string;
						/** The permissions granted on the media. `show` also allows downloading the media, `archive` also allows restoring it and `edit` allows changing its player customizations. `edit-transcripts` also lists and shows the media's localizations, and deletes them together with `update`; no other permission… */
						permissions: Array<
							| 'show'
							| 'update'
							| 'destroy'
							| 'edit-transcripts'
							| 'view-stats'
							| 'translate'
							| 'archive'
							| 'edit'
							| 'share'
							| 'order-audio-descriptions'
							| 'create-transcripts'
						>;
				  }
				| {
						type: 'folder';
						/** The folder's hashed id. */
						id: string;
						/** The permissions granted on the folder. `upload` also allows restoring deleted media into the folder. */
						permissions: Array<
							'show' | 'update' | 'destroy' | 'upload' | 'share' | 'view-stats'
						>;
				  }
				| {
						type: 'account';
						/** The account's numeric `id`, as returned by `GET /modern/account`. It must be the token's own account. */
						id: string;
						/** The permissions granted on the account. */
						permissions: Array<
							| 'show'
							| 'create-folders'
							| 'create-channels'
							| 'create-webinars'
							| 'view-stats'
							| 'manage-team'
							| 'access-custom-metadata'
							| 'manage-custom-metadata'
							| 'view-speakers'
							| 'manage-speakers'
							| 'view-tags'
							| 'manage-tags'
							| 'manage-allowed-domains'
							| 'manage-deleted-media'
							| 'create-brands'
							| 'manage-brand-preload'
							| 'manage-transcript-settings'
						>;
				  }
				| {
						type: 'webinar';
						/** The webinar's hashed id. */
						id: string;
						/** The permissions granted on the webinar. */
						permissions: Array<'show' | 'update' | 'destroy' | 'view-stats'>;
				  }
				| {
						type: 'channel';
						/** The channel's hashed id. */
						id: string;
						/** The permissions granted on the channel. */
						permissions: Array<'show' | 'update' | 'destroy'>;
				  }
				| {
						type: 'review-bundle';
						/** The review bundle's hashed id. */
						id: string;
						/** The permissions granted on the review bundle. */
						permissions: Array<'show' | 'destroy'>;
				  }
				| {
						type: 'brand';
						/** The brand's hashed id. */
						id: string;
						/** The permissions granted on the brand. */
						permissions: Array<'show' | 'update' | 'destroy'>;
				  }
			>;
		};
	};
	'extendedAudioDescriptions.deleteMedia': {
		/** The hashed id of the Media Extended Audio Description */
		id: string;
	};
	'extendedAudioDescriptions.getMedia': {
		/** The hashed id of the Media Extended Audio Description */
		id: string;
	};
	'extendedAudioDescriptions.getOrderStatus': {
		/** The hashed ID returned when the extended audio description was requested. */
		id: string;
	};
	'extendedAudioDescriptions.listMedia': {
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Filter extended audio descriptions to only those matching these hashed ids. */
		'hashed_ids[]'?: Array<string>;
		/** Field to order by. The default is id. */
		sort_by?: 'language' | 'created' | 'updated' | 'id';
		/** Direction to order by. (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
	};
	'extendedAudioDescriptions.order': {
		/** The hashed id of the media to generate the extended audio description for. */
		media_id: string;
		/** Whether the extended audio description should be automatically enabled once it is ready. */
		enabled?: boolean;
		/** Whether to use AI-generated audio descriptions or human-generated ones (higher quality, metered at a higher rate). AI is only available in English. */
		ai_enabled?: boolean;
		/** Optional instructions for the audio description provider. */
		instructions?: string;
		/** IETF language tag for the audio description. Defaults to `eng` (English). Non-English requests must set `ai_enabled: false` — AI-generated audio descriptions are only available in English. Spanish (`es-419`) requests are only accepted when the source media is tagged as a Spanish-language variant… */
		ietf_language_tag?: 'eng' | 'es-419';
	};
	'folderSharings.create': {
		/** Hashed ID of the folder to be shared */
		folderId: string;
		sharing: {
			/** The email address of the person with whom you want to share the folder. */
			with: string;
			/** A flag indicating whether or not a password is required. Defaults to true. */
			requirePassword?: boolean;
			/** Whether the user is allowed to share the folder with others. Defaults to false. */
			canShare?: boolean;
			/** Whether the user is allowed to download files from the folder. Defaults to false. */
			canDownload?: boolean;
			/** Whether the user is allowed to upload files to the folder. Defaults to false. */
			canUpload?: boolean;
			/** Deprecated! Email notifications are always sent now. */
			sendEmailNotification?: '0' | '1';
		};
	};
	'folderSharings.delete': {
		/** Hashed ID of the folder */
		folderId: string;
		/** ID of the sharing to be deleted */
		sharingId: string;
	};
	'folderSharings.get': {
		/** Hashed ID for the folder for which you'd like to see sharings. */
		folderId: string;
		/** The ID of the specific sharing object that you want to see. */
		sharingId: number;
	};
	'folderSharings.list': {
		/** Folder Hashed ID */
		folderId: string;
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Ordering. When using cursor pagination (see cursor param), only `id` is supported. */
		sort_by?: 'created' | 'updated' | 'id';
		/** Ordering Sort Direction (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
		/** Filter sharings by their hashed IDs */
		'hashed_ids[]'?: Array<string>;
	};
	'folderSharings.update': {
		/** ID of the folder */
		folderId: string;
		/** ID of the sharing to be updated */
		sharingId: string;
		sharing?: {
			/** Allow the user or group to share the folder with others. */
			canShare?: boolean;
			/** Allow the user or group to download media from the folder. */
			canDownload?: boolean;
			/** Allow the user or group to upload media to the folder. */
			canUpload?: boolean;
			/** Give this user admin rights to the folder. */
			isAdmin?: boolean;
		};
	};
	'folders.copy': {
		/** Folder Hashed ID */
		id: string;
		/** The email address of the account Manager that will be the owner of the new folder. Defaults to the Account Owner if invalid or omitted. */
		adminEmail?: string;
	};
	'folders.create': {
		/** The name of the folder you want to create. */
		name?: string;
		/** The email address of the person you want to set as the owner of this folder. Defaults to the Wistia Account Owner. */
		adminEmail?: string;
		/** The folder’s description. */
		description?: string;
		/** Whether anonymous users can upload media to the folder. */
		anonymousCanUpload?: boolean;
		/** Whether anonymous users can download media from the folder. */
		anonymousCanDownload?: boolean;
		/** A flag indicating whether or not the folder is enabled for public access. */
		public?: boolean;
		/** When true, creates the folder inside the requesting user's personal "My Library" (owned by them) instead of a shared account folder. */
		personalLibrary?: boolean;
	};
	'folders.delete': {
		/** Folder Hashed ID */
		id: string;
	};
	'folders.get': {
		/** Folder Hashed ID */
		id: string;
	};
	'folders.list': {
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Ordering. When using cursor pagination (see cursor param), only `id`, `updated` and `created` are supported. All other sort_by options require offset pagination. */
		sort_by?: 'name' | 'created' | 'updated' | 'mediaCount' | 'id';
		/** Ordering Sort Direction (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
		/** A collection of hashed ids belonging to folders to fetch */
		'hashed_ids[]'?: Array<string>;
		/** When true, list only the token user's own My Library folders, instead of the content library folders. Account tokens act as the account owner, so they list the owner's My Library folders. */
		personal_library?: boolean;
	};
	'folders.update': {
		/** Folder Hashed ID */
		id: string;
		/** The folder’s new name. */
		name?: string;
		/** The folder’s new description. */
		description?: string;
		/** Whether anonymous users can upload media to the folder. */
		anonymousCanUpload?: boolean;
		/** Whether anonymous users can download media from the folder. */
		anonymousCanDownload?: boolean;
		/** A flag indicating whether or not the folder is enabled for public access. */
		public?: boolean;
	};
	'localizations.create': {
		/** The hashed ID of the media to create a localization for. */
		mediaHashedId: string;
		/** The language to localize the media to as a 3-character IETF language code. */
		output_language: string;
		/** Whether to automatically enable the localization. */
		auto_enable?: boolean;
	};
	'localizations.delete': {
		/** The hashed ID of the localization's media. */
		mediaHashedId: string;
		/** The hashed ID of the localization to delete. */
		localizationHashedId: string;
	};
	'localizations.get': {
		/** The hashed ID of the localization's media. */
		mediaHashedId: string;
		/** The hashed ID of the localization. */
		localizationHashedId: string;
		/** Whether to include the transcript in the response. */
		include_transcript?: boolean;
	};
	'localizations.list': {
		/** The hashed ID of the media to list localizations for. */
		mediaHashedId: string;
		/** Whether to include the transcript in the response. */
		include_transcript?: boolean;
	};
	'media.archiveMany': {
		/** An array of the media hashed IDs to be archived. */
		hashed_ids: Array<string>;
	};
	'media.copy': {
		/** The hashed ID of the media. */
		mediaHashedId: string;
		/** The ID of the folder where you want the new copy placed. Defaults to the source media’s current folder if omitted or invalid. */
		folder_id?: number;
		/** An email address specifying the owner of the new media. Defaults to the source media’s current owner if omitted or invalid. */
		owner?: string;
	};
	'media.copyMany': {
		/** An array of the media hashed IDs to be copied. */
		hashed_ids: Array<string>;
		/** The hashed ID of the destination folder where the copies will be placed. */
		folder_id: string;
	};
	'media.delete': {
		/** The hashed ID of the media. */
		mediaHashedId: string;
	};
	'media.get': {
		/** The hashed ID of the media. */
		mediaHashedId: string;
		/** Format for media descriptions */
		description_format?: 'markdown';
		/** Set to `speakers` to include active transcript speaker assignments used for diarization. Webinar hosts and panelists are not included. */
		include?: 'speakers';
	};
	'media.getStats': {
		/** The hashed ID of the video. */
		mediaHashedId: string;
	};
	'media.importFromUrl': {
		/** The publicly accessible URL of the media file to import. */
		url: string;
		/** The hashed ID of the folder (project) to import the media into. If not provided, a new folder will be created. */
		folder_id?: string;
	};
	'media.list': {
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Ordering. When using cursor pagination (see cursor param), only `id` and `created` are supported. All other sort_by options (`name`, `updated`, `position`) require offset pagination. */
		sort_by?: 'name' | 'created' | 'updated' | 'position';
		/** Ordering Sort Direction (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
		/** A hashed ID specifying the folder from which you would like to get results. */
		folder_id?: string;
		/** Find a media or medias whose name exactly matches this parameter. */
		name?: string;
		/** Format for media descriptions */
		description_format?: 'markdown';
		/** Set to `speakers` to add each media's `speakers` array, its active transcript speaker assignments used for diarization. Webinar hosts and panelists are not included. */
		include?: 'speakers';
		/** A string specifying which type of media you would like to get. */
		type?:
			| 'Video'
			| 'Audio'
			| 'Image'
			| 'PdfDocument'
			| 'MicrosoftOfficeDocument'
			| 'Swf'
			| 'UnknownType';
		/** Find all of the medias by these hashed_ids. */
		'hashed_ids[]'?: Array<string>;
		/** Find all of the medias that match all of these tag names. */
		'tags[]'?: Array<string>;
		/** Filter media assigned to any of these reusable speaker profiles. Blank IDs are ignored; a list with no ID returns 400. */
		'speaker_profile_ids[]'?: Array<string>;
		/** Filter by archived status. True will return only archived medias, while false will return only active medias. */
		archived?: boolean;
	};
	'media.moveMany': {
		/** An array of the media hashed IDs to be moved. */
		hashed_ids: Array<string>;
		/** The hashed ID of the folder where you want the media moved. */
		folder_id: string;
		/** Optional. The hashed ID of the subfolder where you want the media moved. If not provided, media will be moved to the folder's default subfolder. The subfolder must belong to the specified folder. */
		subfolder_id?: string;
	};
	'media.restoreMany': {
		/** An array of the media hashed IDs to be restored. */
		hashed_ids: Array<string>;
		/** The hashed ID of the folder to restore the medias to. */
		folder_id: string;
	};
	'media.swap': {
		/** The hashed ID of the media to be replaced. */
		mediaHashedId: string;
		/** The hashed ID of the media that will replace the original media. Must be the same media type as the original. */
		replacement_media_id: string;
	};
	'media.translate': {
		/** The hashed ID of the media. */
		mediaHashedId: string;
		/** The language to translate the transcript to. Use the bibliographic ISO 639-2 form or a supported regional or script IETF tag. */
		target_language: string;
		/** The language of the source transcript. Use the bibliographic ISO 639-2 form or a supported regional or script IETF tag. If not provided, the media's default transcript language will be used. */
		source_language?: string;
	};
	'media.update': {
		/** The hashed ID of the media. */
		mediaHashedId: string;
		/** The media’s new name. */
		name?: string;
		/** The Wistia hashed ID of an image that will replace the still that’s displayed before the player starts playing. */
		new_still_media_id?: string;
		/** A new description for this media. Accepts plain text or markdown. */
		description?: string;
		/** An array of tag names to apply to the media. This replaces any existing tags. To add tags without replacing existing tags, use bulk-tag-media. */
		tags?: Array<string>;
		/** Custom metadata field values to set, keyed by field key. Values take the same shapes as the Set Custom Metadata Field Value endpoint; a null value clears that field and omitted fields are untouched. Requires the custom metadata feature on the account. */
		custom_metadata?: Record<string, WistiaJsonValue>;
	};
	'recordingRooms.create': {
		/** The room's name, used as the last part of its URLs. Lowercase letters, numbers, hyphens and underscores only, with at least one letter or number, and unique within the account. */
		slug: string;
		/** Whether the host has to let each guest in. Defaults to false, so guests join as soon as they open the guest link. */
		requires_manual_admission?: boolean;
	};
	'recordingRooms.delete': {
		/** The `slug` of the room to delete. */
		recordingRoomSlug: string;
	};
	'recordingRooms.list': {
		/** Restrict the results to rooms whose slug contains this value. */
		slug?: string;
		/** Field to order by. The default is id. */
		sort_by?: 'id' | 'slug' | 'created';
		/** Direction to order by. (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
	};
	'recordingRooms.update': {
		/** The current `slug` of the room to change. */
		recordingRoomSlug: string;
		/** The room's new name, used as the last part of its URLs. Lowercase letters, numbers, hyphens and underscores only, with at least one letter or number, and unique within the account. Changing it changes both URLs, and the old URLs stop working. */
		slug?: string;
		/** Whether the host has to let each guest in. When false, guests join as soon as they open the guest link. */
		requires_manual_admission?: boolean;
	};
	'resourceUrLs.resolve': {
		/** The kind of resource the hashed ID refers to. */
		type:
			| 'media'
			| 'folder'
			| 'channel'
			| 'channel_episode'
			| 'webinar'
			| 'remix';
		/** The hashed ID of the resource. */
		hashed_id: string;
	};
	'reviewBundles.create': {
		/** The hashed ids of the media to include in the bundle. Limited to 25 media. */
		media_hashed_ids: Array<string>;
		/** The bundle display name. */
		name: string;
		/** Whether the videos in the bundle can be downloaded. */
		allow_downloads?: boolean;
	};
	'reviewBundles.delete': {
		/** The hashed id of the review bundle. */
		reviewBundleHashedId: string;
	};
	'reviewBundles.list': {
		/** Restrict the results to the review bundles with these hashed IDs. */
		'hashed_ids[]'?: Array<string>;
		/** Restrict the results to review bundles whose name contains this value (case-insensitive). */
		name?: string;
		/** Restrict the results to review bundles that include the media with this hashed ID. */
		media_hashed_id?: string;
		/** Restrict the results to review bundles that include any media from the folder with this hashed ID. */
		folder_hashed_id?: string;
		/** Field to order by. The default is id. */
		sort_by?: 'id' | 'name' | 'created' | 'updated';
		/** Direction to order by. (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
	};
	'search.find': {
		/** Free-text search over names, descriptions, and transcripts. Omit to match everything. */
		query?: string;
		/** Match `query` as an exact phrase only, with no prefix or fuzzy expansion, so "power" doesn't match "powerful" (default false). Use it when the request quotes the words or asks for an exact phrase; otherwise leave it off so related word forms and close matches surface. */
		exact_match?: boolean;
		/** Search only spoken words in transcripts. Results are media ranked by transcript relevance, each with timestamped transcript matches (default false). */
		transcript_only?: boolean;
		/** Attach transcript matches to each record: timestamped snippets of where the query matched spoken words (default false; implied by `transcript_only`). */
		include_highlights?: boolean;
		/** Record types to include. `folder` matches folders and subfolders together. For a generic request for media, files, or assets, use `media` to leave out folders and channels without assuming a media subtype. */
		'content_types[]'?: Array<
			| 'media'
			| 'folder'
			| 'subfolder'
			| 'channel'
			| 'channel_episode'
			| 'webinar'
		>;
		/** Media subtypes to include. Set this only when the request is limited to video, audio, or another media type; "recording", "media", "file", "asset", and what the user wants done with the results (such as editing them into a video) don't imply `Video`. */
		'media_types[]'?: Array<'Video' | 'Audio' | 'Other'>;
		/** Hashed ID of a folder, subfolder, or channel to search inside; you don't need to know which of the three it is. Cannot be combined with `containers`. A folder scope also matches that folder's subfolder records, so pair it with `media_types` or `content_types` of `media` when counting or listing… */
		in_container?: string;
		/** Folder or channel names to search within. Doesn't match subfolder names; use `in_container` for those. */
		'containers[]'?: Array<string>;
		/** Tag names; content with any of them matches. */
		'tags[]'?: Array<string>;
		/** Filter media by custom metadata field value, keyed by field key. Select and text fields take a value (`custom_metadata[region]=emea`) or an array of values matched as OR. Boolean fields take `true` or `false`. Number and time fields take an exact number or a range… */
		custom_metadata?: Record<
			string,
			| string
			| Array<string>
			| {
					min?: string;
					max?: string;
					after?: string;
					before?: string;
					exists?: 'true' | 'false';
			  }
		>;
		/** Duration buckets, in seconds. Pass every bucket a range covers (for example, under 5 minutes is `0-59`, `60-179`, and `180-299`). */
		'duration_group[]'?: Array<
			'0-59' | '60-179' | '180-299' | '300-1799' | '1800-3599' | '3600+'
		>;
		/** Play-count buckets. Pass every bucket a range covers (for example, more than 100 plays is `101-1000`, `1001-10000`, `10001-50000`, `50001-500000`, and `500001+`). */
		'play_count_group[]'?: Array<
			| '0'
			| '1-100'
			| '101-1000'
			| '1001-10000'
			| '10001-50000'
			| '50001-500000'
			| '500001+'
		>;
		/** How the media was created. */
		'origin[]'?: Array<'Editor' | 'Live' | 'Record'>;
		/** Share-link visibility. */
		'share_link_visibility[]'?: Array<
			'locked' | 'account' | 'unlocked' | 'domain_verified'
		>;
		/** Hashed IDs of the contacts who uploaded the media. */
		'uploaded_by[]'?: Array<string>;
		/** Assignees, as `contact_<hashed ID>` for a contact or `group_<hashed ID>` for a contact group. */
		'assignees[]'?: Array<string>;
		/** Workflow status values. */
		'workflow_status[]'?: Array<string>;
		/** Speaker profile IDs, from List Speakers. Pass every matching profile; this filters assigned speakers, not people mentioned by name. A list with no ID returns 400. */
		'speaker_profile_ids[]'?: Array<string>;
		/** Language codes present in the transcript. */
		'transcript_languages[]'?: Array<string>;
		/** Language codes the media is dubbed into. */
		'dubbed_languages[]'?: Array<string>;
		/** Leave out media with a transcript in any of these language codes. Includes media with no published transcripts; leave `has_transcript` unset unless the request is limited to media with or without captions. */
		'not_transcript_languages[]'?: Array<string>;
		/** Leave out media already dubbed into any of these language codes. */
		'not_dubbed_languages[]'?: Array<string>;
		/** Only media with at least one published transcript (true) or none (false), which restricts results to media; use false for "which videos are missing captions?". Pair it with `media_types` matching the request (videos: `Video`, audio: `Audio`, media: both), and leave out `Other`: images,… */
		has_transcript?: boolean;
		/** Only content with unresolved comments. */
		unresolved_comments?: boolean;
		/** Only archived (true) or only non-archived (false) content. */
		archived?: boolean;
		/** Only content created at or after this time: ISO 8601 at any precision ("2026", "2026-08", "2026-08-01", or "2026-08-01T09:30:00Z") or epoch seconds. A truncated value starts at the beginning of its year, month, or day, in UTC. For a date a person names, pass ISO 8601 at the precision they gave… */
		created_after?: string;
		/** Only content created at or before this time, in the same forms as `created_after`. A truncated value runs to the end of its year, month, or day, so `created_after=2026-08` with `created_before=2026-08` covers all of August 2026. Both bounds are inclusive, so "before 2026" is… */
		created_before?: string;
		/** Only media last played at or after this time, in the same forms as `created_after`. Excludes media that have never been played. Play data is current as of the last day or so. */
		last_played_after?: string;
		/** Only media last played at or before this time, in the same forms and end-of-period rules as `created_before`, so "not played since June 2026" is `last_played_before=2026-05`. Also matches media that have never been played; for those alone, use `play_count_group[]=0`. */
		last_played_before?: string;
		/** `true` for media with at least one tracked view outside the Wistia app, `false` for media with none. A view on the media's public Wistia share page counts, so this is not strictly "embedded on a website". */
		embedded?: boolean;
		/** Ordering. Omit for relevance ranking, which is what you want alongside a `query`; set it for content by recency or name ("the latest video" is `sort=newest` with `per_page=1`, not `per_page=1` alone). */
		sort?: 'newest' | 'oldest' | 'recently_updated' | 'name';
		/** The page of results to return (default 1). Pages reach only the first 10,000 matches, so `page` × `per_page` can't pass 10,000. To reach later records, change the filters or sort and start again at page 1. */
		page?: number;
		/** Records per page (default 10, maximum 100). Pass 0 to return only `total_count` and `counts_by_type`. */
		per_page?: number;
		/** Pass `custom_metadata` to add each media result's `custom_metadata_field_values`, in the same shape as the Get Custom Metadata Field Values endpoint. Only available on accounts with access to custom metadata; other accounts receive a 403. */
		include?: 'custom_metadata';
		/** Attach `transcript_language_counts` and `dubbed_language_counts`: the 100 most common languages in the matched set, each with a label and media count (default false). */
		include_language_counts?: boolean;
	};
	'series.copy': {
		/** The hashed ID of the series to copy */
		id: string;
	};
	'series.create': {
		/** The title of the series */
		title: string;
		/** The description of the series */
		description?: string;
		/** Alt text for the series thumbnail image */
		thumbnail_alt_text?: string;
		/** Hashed ID of the folder to place this series in. Defaults to the account's default webinar folder if not provided. */
		folder_id?: string;
	};
	'series.createWebinar': {
		/** The hashed ID of the series */
		series_id: string;
		/** The title of the webinar */
		title: string;
		/** The description of the webinar */
		description?: string;
		/** The scheduled start time as a UTC formatted ISO 8601 string (offset `Z` or `+00:00`). */
		scheduled_for: string;
		/** Duration of the event in minutes (minimum 15) */
		event_duration: number;
		/** The IANA time zone identifier the webinar is scheduled in. */
		time_zone: string;
		/** Hashed ID of the folder to place this webinar in. Defaults to the account's default webinar folder if not provided. */
		folder_id?: string;
	};
	'series.deleteMany': {
		/** The hashed ID of the series */
		id: string;
	};
	'series.get': {
		/** The hashed ID of the series */
		id: string;
	};
	'series.list': {
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Field to sort by. When using cursor pagination (see cursor param), only `id` and `created` are supported. All other sort_by options (`title`, `updated`) require offset pagination. */
		sort_by?: 'created' | 'updated' | 'title' | 'id';
		/** Sort direction (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
		/** Filter by specific series IDs */
		'hashed_ids[]'?: Array<string>;
	};
	'series.update': {
		/** The hashed ID of the series */
		id: string;
		/** The title of the series */
		title?: string;
		/** The description of the series */
		description?: string;
		/** Alt text for the series thumbnail image */
		thumbnail_alt_text?: string;
		/** Hashed ID of the folder to move this series to. Webinars still in the series' old folder move with it; webinars with their own folder stay put. */
		folder_id?: string;
	};
	'shareLinks.deleteForMedia': {
		/** The hashed ID of the media. */
		mediaId: string;
	};
	'shareLinks.getForMedia': {
		/** The hashed ID of the media. */
		mediaId: string;
	};
	'shareLinks.resolve': {
		/** The share link's URL segment — its hashed ID or custom slug. */
		identifier: string;
	};
	'shareLinks.updateForMedia': {
		/** The hashed ID of the media. */
		mediaId: string;
		/** Controls who can view the media via this share link. - `unlocked`: anyone with the link can view the media. - `account`: only signed-in members of the media's account can view. - `locked`: only contacts with access to the media's folder can view. - `domain_verified`: only viewers signed in with… */
		visibility: 'unlocked' | 'account' | 'locked' | 'domain_verified';
	};
	'speakers.assignToMedia': {
		/** The hashed ID of the media to assign the speaker to. */
		mediaHashedId: string;
		/** The reusable speaker profile to assign, as returned by List Speakers. Look the person up there first; create a profile only when they aren't listed. */
		speaker_profile_id: string;
		/** Only when the user identifies which voice is this person (e.g. "Speaker 1 is Annie"): that speaker's `detected_speaker_id`, such as `default_speaker_0`, from the media's diarized transcript segments. Every turn by that voice is attributed to the profile, and assigning a second detected speaker… */
		detected_speaker_id?: string;
		/** The media's current `speaker_data_version` from its diarized transcript segments. Required with `detected_speaker_id`; a stale value returns 409. */
		expected_version?: number;
	};
	'speakers.create': {
		/** The speaker's display name. Leading and trailing whitespace is removed. */
		name: string;
		/** The speaker's title. Leading and trailing whitespace is removed. Omit it, or send null or an empty string, to leave it unset. */
		title?: string | null;
	};
	'speakers.delete': {
		/** The `speaker_profile_id` of the profile to delete. */
		speakerProfileId: string;
	};
	'speakers.list': {
		/** Restrict the results to speaker profiles whose name contains this value (case-insensitive). */
		name?: string;
		/** Field to order by. The default is id. */
		sort_by?: 'id' | 'name' | 'created' | 'updated';
		/** Direction to order by. (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
	};
	'speakers.removeFromMedia': {
		/** The hashed ID of the media to remove the speaker from. */
		mediaHashedId: string;
		/** The `media_speaker_id` of the assignment to remove, from `include=speakers` on the media. */
		mediaSpeakerId: string;
		/** The media's current `speaker_data_version`. When given, a stale value returns 409. */
		expected_version?: number;
	};
	'speakers.update': {
		/** The `speaker_profile_id` of the profile to change. */
		speakerProfileId: string;
		/** The speaker's new display name. Leading and trailing whitespace is removed. */
		name?: string;
		/** The speaker's new title. Leading and trailing whitespace is removed. Send null or an empty string to clear it. */
		title?: string | null;
	};
	'subfolders.create': {
		/** The hashed ID of the folder */
		folderId: string;
		/** The display name of the subfolder. */
		name: string;
		/** A description for the subfolder. */
		description?: string | null;
	};
	'subfolders.delete': {
		/** The hashed ID of the folder */
		folderId: string;
		/** The hashed ID of the subfolder */
		subfolderId: string;
	};
	'subfolders.deleteMany': {
		/** The hashed ID of the folder containing the subfolders */
		folderId: string;
		/** An array of the subfolder hashed IDs to be deleted. */
		hashed_ids: Array<string>;
	};
	'subfolders.get': {
		/** The hashed ID of the folder */
		folderId: string;
		/** The hashed ID of the subfolder */
		subfolderId: string;
		/** Format for media descriptions */
		description_format?: 'markdown';
	};
	'subfolders.list': {
		/** The hashed ID of the folder */
		folderId: string;
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Field to sort by. When using cursor pagination (see cursor param), only `id` is supported. */
		sort_by?: 'name' | 'created' | 'updated' | 'position' | 'id';
		/** Sort direction (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
		/** Filter subfolders by their hashed IDs */
		'hashed_ids[]'?: Array<string>;
	};
	'subfolders.update': {
		/** The hashed ID of the folder */
		folderId: string;
		/** The hashed ID of the subfolder */
		subfolderId: string;
		/** The new name for the subfolder */
		name?: string;
		/** The new description for the subfolder */
		description?: string | null;
	};
	'taggings.createMany': {
		/** An array of the media hashed IDs to be tagged. */
		hashed_ids: Array<string>;
		/** An array of tag names to add to each media. Names are lowercased and their whitespace collapsed. Each name must be non-blank and at most 50 characters, and a request can include at most 100 names. */
		tag_names: Array<string>;
	};
	'tags.create': {
		/** The tag name. Stored lowercased with whitespace squished, 50 characters max, and must not already exist on the account. */
		name: string;
	};
	'tags.delete': {
		/** Name of the tag to delete */
		name: string;
	};
	'tags.list': {
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Ordering. When using cursor pagination (see cursor param), only `id`, `updated` and `created` are supported. All other sort_by options require offset pagination. */
		sort_by?: 'name' | 'created' | 'updated' | 'taggingsCount' | 'id';
		/** Ordering Sort Direction (0 = desc, 1 = asc) */
		sort_direction?: 0 | 1;
	};
	'trims.createMedia': {
		/** The hashed ID of the media. */
		mediaHashedId: string;
		/** An array of strings matching the format of HH:MM:SS.mmm-HH:MM:SS.mmm where HH is hours, MM is minutes, SS is seconds and mmm is milliseconds. When keep_trims is false (default), the ranges specify parts of the media to remove. When keep_trims is true, the ranges specify parts of the media to keep. */
		trims: Array<string>;
		/** When set to true, the trims parameter is treated as ranges to keep rather than ranges to remove. Defaults to false. */
		keep_trims?: boolean;
	};
	'webinarCollaborators.create': {
		/** Hashed ID of the webinar */
		webinarId: string;
		/** Email address of the contact to invite. Creates a new contact if one doesn't exist. Note that viewers cannot be webinar collaborators. */
		email: string;
	};
	'webinarCollaborators.delete': {
		/** Webinar Hashed ID */
		webinarId: string;
		/** Collaborator ID */
		id: number;
	};
	'webinarCollaborators.list': {
		/** Webinar Hashed ID */
		webinarId: string;
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Ordering. When using cursor pagination (see cursor param), only `id` is supported. */
		sort_by?: 'created' | 'updated' | 'id';
		/** Ordering Sort Direction (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
	};
	'webinarRegistrations.create': {
		/** Hashed ID of the webinar */
		webinarId: string;
		/** Email address of the registrant */
		email: string;
		/** First name of the registrant */
		first_name: string;
		/** Last name of the registrant */
		last_name: string;
	};
	'webinarRegistrations.list': {
		/** Hashed ID of the webinar. */
		webinarId: string;
		/** Number of results to return per page (max 100). */
		per_page?: number;
		/** Cursor for pagination. Use the value from the previous response's `page_info.end_cursor` or `page_info.start_cursor`. */
		cursor?: string;
		/** Sort direction (0 = desc/previous page, 1 = asc/next page; default is 1) */
		sort_direction?: 0 | 1;
		/** Filter registrations by attendance status. */
		attendance?: 'all' | 'attendees' | 'non_attendees';
		/** Filter registrations by restriction status. */
		restriction?: 'all' | 'restricted' | 'allowed';
		/** Filter registrations by email addresses. */
		'emails[]'?: Array<string>;
	};
	'webinars.create': {
		/** The title of the webinar */
		title: string;
		/** The description of the webinar */
		description?: string;
		/** The scheduled start time as a UTC formatted ISO 8601 string (offset `Z` or `+00:00`). */
		scheduled_for: string;
		/** Duration of the event in minutes (minimum 15) */
		event_duration: number;
		/** The IANA time zone identifier the webinar is scheduled in. */
		time_zone: string;
		/** Hashed ID of the folder to place this webinar in. Defaults to the account's default webinar folder if not provided. */
		folder_id?: string;
	};
	'webinars.delete': {
		/** The hashed ID of the webinar */
		id: string;
	};
	'webinars.get': {
		/** The hashed ID of the webinar */
		id: string;
	};
	'webinars.list': {
		/** The page number to retrieve. This cannot be combined with `cursor`, pagination. */
		page?: number;
		/** The number of medias per page. Use this for both offset pagination and cursor pagination. */
		per_page?: number;
		/** Cursor pagination. When cursor pagination is enabled, each record returned has a `cursor`: pass the last one as `cursor[after]` for the next page, or the first one as `cursor[before]` for the previous page. A cursor only works with the `sort_by` it was fetched with. For example, you cannot fetch… */
		cursor?: {
			/** Set to 1 to fetch the first page with cursor pagination. Ignored when `cursor[before]` or `cursor[after]` is set. */
			enabled?: 0 | 1;
			/** Returns up to `per_page` records before this cursor. This is useful for fetching new records, for example in a "pull to refresh" feature that shows records in descending order. */
			before?: string;
			/** Returns up to `per_page` records after this cursor. */
			after?: string;
		};
		/** Field to sort by. When using cursor pagination (see cursor param), only `id` and `scheduled_for` are supported. All other sort_by options (`title`, `created`, `updated`) require offset pagination. */
		sort_by?: 'scheduled_for' | 'title' | 'created' | 'updated' | 'id';
		/** Sort direction (0 = desc, 1 = asc; default is 1) */
		sort_direction?: 0 | 1;
		/** Filter by specific webinars IDs */
		'hashed_ids[]'?: Array<string>;
		/** Filter by whether the webinar has started. Use "true" for webinars that have started, "false" for webinars that have not started yet */
		started?: 'true' | 'false';
		/** Only return webinars belonging to the series with this hashed ID */
		series_id?: string;
	};
	'webinars.update': {
		/** The hashed ID of the webinar */
		id: string;
		webinar?: {
			/** The title of the webinar */
			title?: string;
			/** The description of the webinar */
			description?: string;
			/** The scheduled start time as a UTC formatted ISO 8601 string (offset `Z` or `+00:00`). */
			scheduled_for?: string;
			/** Duration of the webinar in minutes (minimum 15) */
			event_duration?: number;
			/** The IANA time zone identifier the webinar is scheduled in. */
			time_zone?: string;
			/** Hashed ID of the folder to move this webinar to. Can only be changed before the webinar has started. */
			folder_id?: string;
		};
	};
};

export type WistiaOperationOutputs = {
	'account.get': {
		/** Numeric id of the account */
		id?: number | null;
		/** Account name */
		name?: string | null;
		/** Account’s main Wistia URL (e.g. http://brendan.wistia.com) */
		url?: string | null;
		/** The total number of medias in this account */
		media_count?: number | null;
		/** The account's video limit */
		video_limit?: number | null;
		/** The total number of folders in this account */
		folder_count?: number | null;
		/** The total number of channels in this account */
		channel_count?: number | null;
	};
	'account.getCreditBalance': {
		/** Available Credits as an exact, nonnegative decimal string. */
		balance?: string | null;
		/** Expected next recurring Credits grant boundary from the account's billing schedule, as an ISO 8601 timestamp. Null when no scheduled grant can be determined. Processing may occur later, and other grants may arrive sooner. */
		next_grant_at?: string | null;
	};
	'account.getTokenDetails': {
		/** The type of token used. */
		type?: string | null;
		/** The application used by the token. Will be null if the token isn't an oauth token. */
		application?: {
			/** The name of the application. */
			name?: string | null;
			/** The scopes of the application. These may be different than the token scope. */
			scopes?: Array<string> | null;
		} | null;
		/** The scopes of the token. */
		scopes?: Array<string> | null;
		/** The name of the token. This only applies to permanent tokens. */
		name?: string | null;
		/** When the token expires. A null token means it never expires. */
		expires_at?: string | null;
	};
	'account.getUsage': {
		/** The account's current plan information */
		plan?: {
			/** The plan tier identifier. Common values include `free`, `starter`, `plus`, `pro`, `advanced`, `business`, `enterprise`. Legacy plans may use other tier names. Empty string if the account has no plan. */
			tier?: string | null;
			/** Human-readable plan name */
			name?: string | null;
			/** Whether this is a 2026 storage-based plan (true) or a legacy media-count plan (false) */
			is_standard?: boolean | null;
			/** Whether the account is currently on a trial */
			is_trial?: boolean | null;
			/** ISO 8601 timestamp when the trial expires, or null if not trialing */
			trial_expires_at?: string | null;
			/** The plan the account is trialing, or null if not trialing. During a trial the account has most of this plan's features; `tier` and `name` above stay its paid plan. */
			trial_plan?: {
				/** The trial plan's tier identifier */
				tier?: string | null;
				/** Human-readable name of the trial plan */
				name?: string | null;
			} | null;
		} | null;
		/** Whether the next upload will succeed. False when an inflexible media or storage limit has been reached. */
		can_upload?: boolean | null;
		/** The reason uploads are blocked, or null if uploads are allowed. Known values: `reached_media_limit`, `reached_storage_limit`. */
		upload_blocked_reason?: string | null;
		/** Usage and limit data. Null when the authenticated contact does not have billing visibility (i.e. is not an account owner or manager). */
		limits?: {
			/** The primary resource type for this plan's limits — "storage" for standard plans, "media" for legacy plans */
			primary_resource?: string | null;
			/** Media count and limits */
			media?: {
				/** Current number of media in the account */
				count?: number | null;
				/** Soft media limit (overage billed). Null if no soft limit. */
				flexible_limit?: number | null;
				/** Hard media limit (uploads blocked). Null if no hard limit. */
				inflexible_limit?: number | null;
			} | null;
			/** Storage usage and limits in bytes (1 GB = 1,000,000,000 bytes) */
			storage?: {
				/** Current storage usage in bytes */
				used_bytes?: number | null;
				/** Included storage limit in bytes. Null if unlimited. */
				flexible_limit_bytes?: number | null;
				/** Hard storage cap in bytes. Null if no hard cap. */
				inflexible_limit_bytes?: number | null;
			} | null;
			/** Seat (user) usage and limits. Viewers are non-billable and excluded from the billable counts. */
			users?: {
				/** Current number of billable users (seats). For agency accounts this aggregates distinct users across the parent and team accounts — the count billing compares against `flexible_limit`. Excludes viewers. */
				billable_count?: number | null;
				/** Billable users in this account only, the count compared against `inflexible_limit` when enforcing the hard seat limit. Matches `billable_count` for non-agency accounts. Excludes viewers. */
				account_billable_count?: number | null;
				/** Current number of viewer contacts, which are non-billable and don't count toward seat limits. */
				viewers_count?: number | null;
				/** Included seats on flexible plans (additional seats billed as overage). Null if no soft limit. */
				flexible_limit?: number | null;
				/** Hard seat limit (adding users blocked at the limit). Null if no hard limit. */
				inflexible_limit?: number | null;
			} | null;
			/** Bandwidth usage and limits for the current billing period, in bytes (1 GB = 1,000,000,000 bytes) */
			bandwidth?: {
				/** Bandwidth used in the current billing period, in bytes */
				used_bytes?: number | null;
				/** Bandwidth limit for the billing period in bytes. Null if unlimited. */
				limit_bytes?: number | null;
				/** Whether the bandwidth allowance is tracked monthly or annually */
				period?: string | null;
				/** ISO 8601 timestamp when the bandwidth period resets, or null if unknown */
				resets_at?: string | null;
			} | null;
		} | null;
		/** What the account pays for captions, a dub and a text translation, before tax. Each rate is in Credits when the account pays for that action with Credits, otherwise in US dollars. Null when the authenticated contact is a viewer. */
		rates?: {
			/** Rate for computer-generated English captions, per minute of the source media, always in US dollars. A price of `0.0` means the plan includes them. */
			automated_captions?: {
				/** Exact price for one `per`, encoded as a decimal string. */
				price?: string | null;
				/** Unit of the price, either US dollars or Credits. */
				unit?: string | null;
				/** What one price buys. */
				per?: string | null;
			} | null;
			/** Rate for human-reviewed English captions with standard turnaround, per minute of the source media. A Credit rate counts whole minutes, rounded up. */
			human_captions?: {
				/** Exact price for one `per`, encoded as a decimal string. */
				price?: string | null;
				/** Unit of the price, either US dollars or Credits. */
				unit?: string | null;
				/** What one price buys. */
				per?: string | null;
			} | null;
			/** Rate for human-reviewed English captions with one-business-day turnaround, per minute of the source media. A Credit rate counts whole minutes, rounded up. */
			rush_human_captions?: {
				/** Exact price for one `per`, encoded as a decimal string. */
				price?: string | null;
				/** Unit of the price, either US dollars or Credits. */
				unit?: string | null;
				/** What one price buys. */
				per?: string | null;
			} | null;
			/** Rate for dubbing a media into one language, per minute of the source media, rounded up to whole minutes. */
			dub?: {
				/** Exact price for one `per`, encoded as a decimal string. */
				price?: string | null;
				/** Unit of the price, either US dollars or Credits. */
				unit?: string | null;
				/** What one price buys. */
				per?: string | null;
			} | null;
			/** Rate for translating a media's transcript into one language. `null` when the account doesn't pay for text translation with Credits: the plan's translation allowance and overage apply instead. */
			text_translation?: {
				/** Exact price for one `per`, encoded as a decimal string. */
				price?: string | null;
				/** Unit of the price, either US dollars or Credits. */
				unit?: string | null;
				/** What one price buys. */
				per?: string | null;
			} | null;
		} | null;
		/** URLs for plan, usage, and billing pages */
		links?: {
			/** URL to the account's plans page. Always present. */
			plans_url?: string | null;
			/** URL to the account's usage page. Null for non-owner/manager contacts. */
			usage_url?: string | null;
			/** URL to the account's billing page. Null for non-owner/manager contacts. */
			billing_url?: string | null;
		} | null;
		/** The authenticated contact's role on the account. One of `owner`, `manager`, `standard_user`, `limited_user`, `viewer`. Null when the token isn't associated with a specific contact. */
		role?: string | null;
		/** Whether the account has at least one verified business domain (i.e. an owner whose email domain is verified and business-classified). Independent of plan tier. */
		verified_domain?: boolean | null;
		/** Whether the authenticated contact can invite additional teammates via the modern contacts endpoint. True when the contact is an owner or manager and the account has a verified business domain. */
		can_invite_teammates?: boolean | null;
		/** Feature flags the Wistia desktop app may read, evaluated for this account and keyed by flag name. A flag missing from the map is off. Omitted when the flags could not be evaluated; servers that predate the field omit it too. Only the flags the desktop app is registered to read are included,… */
		desktop_flags?: Record<string, boolean> | null;
	};
	'account.listTranscriptSettings': {
		/** Whether transcripts are generated automatically for every new video and podcast upload. */
		active?: boolean | null;
		/** True for computer-generated transcripts, false for professional transcripts. */
		automated?: boolean | null;
		/** Whether professional transcripts use the rushed turnaround. Only meaningful when `automated` is false. */
		rush?: boolean | null;
		/** Whether captions are published to viewers as soon as a transcript is ready, without manual review. */
		automatically_enable?: boolean | null;
		/** Whether captions are shown automatically when a video plays. Viewers can still turn them off. */
		captions_on_by_default?: boolean | null;
		/** Whether chapters are generated after transcription. Only applies on computer-generated transcripts. */
		auto_generate_chapters?: boolean | null;
		/** Whether speakers are identified automatically in every transcript. Can still be disabled per video. */
		identify_speakers?: boolean | null;
		/** The keyword glossary: names, acronyms, and jargon that bias speech recognition toward the correct spelling. Used for computer-generated and professional transcription. It does not change existing transcripts or translations. */
		keywords?: Array<string> | null;
		/** The glossary limits and how much room is left. */
		keyword_limits?: {
			max_terms?: number | null;
			/** Counted across all terms, excluding the separators. */
			max_characters?: number | null;
			terms_remaining?: number | null;
			characters_remaining?: number | null;
		} | null;
		/** Current per-minute rates for ordinary transcript requests, before tax. Complimentary automatic transcripts are not reflected in these rates. Professional transcripts use Credits when enabled for the account, otherwise USD. Automated transcripts use USD, including zero when included in the plan.… */
		pricing?: {
			/** Per-minute price for computer-generated transcripts. */
			automated?: {
				/** Exact price per billable minute, encoded as a decimal string. */
				price_per_minute?: string | null;
				/** Unit of the per-minute price, either US dollars or Credits. */
				unit?: string | null;
			} | null;
			/** Per-minute price for professional transcripts with standard turnaround. */
			standard?: {
				/** Exact price per billable minute, encoded as a decimal string. */
				price_per_minute?: string | null;
				/** Unit of the per-minute price, either US dollars or Credits. */
				unit?: string | null;
			} | null;
			/** Per-minute price for professional transcripts with rushed turnaround. */
			rush?: {
				/** Exact price per billable minute, encoded as a decimal string. */
				price_per_minute?: string | null;
				/** Unit of the per-minute price, either US dollars or Credits. */
				unit?: string | null;
			} | null;
		} | null;
		/** Which transcript settings the account's plan allows changing. */
		plan_constraints?: {
			/** False on free plans, which must keep automatic transcripts on. */
			can_disable_active?: boolean | null;
			/** False on plans without free automated transcripts. */
			can_auto_generate_chapters?: boolean | null;
		} | null;
	};
	'account.updateTranscriptSettings': {
		/** Whether transcripts are generated automatically for every new video and podcast upload. */
		active?: boolean | null;
		/** True for computer-generated transcripts, false for professional transcripts. */
		automated?: boolean | null;
		/** Whether professional transcripts use the rushed turnaround. Only meaningful when `automated` is false. */
		rush?: boolean | null;
		/** Whether captions are published to viewers as soon as a transcript is ready, without manual review. */
		automatically_enable?: boolean | null;
		/** Whether captions are shown automatically when a video plays. Viewers can still turn them off. */
		captions_on_by_default?: boolean | null;
		/** Whether chapters are generated after transcription. Only applies on computer-generated transcripts. */
		auto_generate_chapters?: boolean | null;
		/** Whether speakers are identified automatically in every transcript. Can still be disabled per video. */
		identify_speakers?: boolean | null;
		/** The keyword glossary: names, acronyms, and jargon that bias speech recognition toward the correct spelling. Used for computer-generated and professional transcription. It does not change existing transcripts or translations. */
		keywords?: Array<string> | null;
		/** The glossary limits and how much room is left. */
		keyword_limits?: {
			max_terms?: number | null;
			/** Counted across all terms, excluding the separators. */
			max_characters?: number | null;
			terms_remaining?: number | null;
			characters_remaining?: number | null;
		} | null;
		/** Current per-minute rates for ordinary transcript requests, before tax. Complimentary automatic transcripts are not reflected in these rates. Professional transcripts use Credits when enabled for the account, otherwise USD. Automated transcripts use USD, including zero when included in the plan.… */
		pricing?: {
			/** Per-minute price for computer-generated transcripts. */
			automated?: {
				/** Exact price per billable minute, encoded as a decimal string. */
				price_per_minute?: string | null;
				/** Unit of the per-minute price, either US dollars or Credits. */
				unit?: string | null;
			} | null;
			/** Per-minute price for professional transcripts with standard turnaround. */
			standard?: {
				/** Exact price per billable minute, encoded as a decimal string. */
				price_per_minute?: string | null;
				/** Unit of the per-minute price, either US dollars or Credits. */
				unit?: string | null;
			} | null;
			/** Per-minute price for professional transcripts with rushed turnaround. */
			rush?: {
				/** Exact price per billable minute, encoded as a decimal string. */
				price_per_minute?: string | null;
				/** Unit of the per-minute price, either US dollars or Credits. */
				unit?: string | null;
			} | null;
		} | null;
		/** Which transcript settings the account's plan allows changing. */
		plan_constraints?: {
			/** False on free plans, which must keep automatic transcripts on. */
			can_disable_active?: boolean | null;
			/** False on plans without free automated transcripts. */
			can_auto_generate_chapters?: boolean | null;
		} | null;
	};
	'allowedDomains.create': {
		/** The allowed domain name. */
		domain?: string | null;
		/** The date that the allowed domain was originally created. */
		created_at?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'allowedDomains.delete': {
		/** The allowed domain name. */
		domain?: string | null;
		/** The date that the allowed domain was originally created. */
		created_at?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'allowedDomains.get': {
		/** The allowed domain name. */
		domain?: string | null;
		/** The date that the allowed domain was originally created. */
		created_at?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'allowedDomains.list': Array<{
		/** The allowed domain name. */
		domain?: string | null;
		/** The date that the allowed domain was originally created. */
		created_at?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'backgroundJobStatus.get': {
		background_job_status?:
			| ({
					/** The ID of the background job that's been queued for the request. */
					id?: number | null;
					/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
					hashed_id?: string | null;
					/** The status of the background job that's been queued for the request. */
					status?: string | null;
			  } & {
					/** The wrapped resource, present only when the job type carries typed poll content. Use `type` to discriminate which shape this is. */
					object?: {
						/** Discriminator identifying the wrapped resource type. */
						type?: string | null;
						/** Aggregate counts for the bulk operation. While the operation is running, `succeeded` and `failed` reflect progress so far. */
						summary?: {
							/** The total number of actions in the operation. */
							total?: number | null;
							/** The number of actions that have completed successfully. */
							succeeded?: number | null;
							/** The number of actions that have failed. */
							failed?: number | null;
						} | null;
						/** Per-action results, in submission order. Empty until actions begin completing. */
						results?: Array<{
							/** The zero-based index of the action within the submitted batch. */
							position?: number | null;
							/** The operation that was performed. `purchase` appears only for operations submitted through the Create Bulk Purchase endpoint before it was renamed to `generate`. */
							operation?: string | null;
							/** The type of resource the action operated on. */
							resource_type?: string | null;
							/** The hashed ID of the affected record. For successful creates this is the newly created record's ID. Absent when a create fails before a record exists. */
							id?: string | null;
							/** The outcome of the action. */
							status?: string | null;
							/** The failure reason. Only present for failed actions. */
							error?: string | null;
						}> | null;
					} | null;
			  } & {
					/** Human-readable detail about the job's status, present only when the job type sets one. */
					message?: string | null;
			  })
			| null;
	};
	'brands.apply': {
		/** A unique alphanumeric identifier for this brand. */
		id?: string | null;
		/** The brand's display name. */
		name?: string | null;
		/** Whether this brand is the account-level default, applied to content that has no more specific brand. */
		is_default?: boolean | null;
		/** The date the brand was originally created. */
		created?: string | null;
		/** The date the brand was last updated. */
		updated?: string | null;
		/** The primary brand color, used for primary buttons and the player playbar. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. Null when unset. */
		primary_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand color used for page backgrounds. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. Null when unset. */
		page_background_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand font family for body text. Null when unset. */
		body_font_family?: string | null;
		/** The brand font family for headlines. Null when unset. */
		headline_font_family?: string | null;
		/** The brand font family for buttons. Null when unset. */
		button_font_family?: string | null;
		/** The border radius in pixels for rounded corners. Null when unset. */
		border_radius?: number | null;
		/** Controls whether the player icon color is always white or uses an accessible contrast color when necessary. */
		contrast_icons?: string | null;
		/** Controls the opacity of the video player control bar and big play button. */
		opaque_controls?: string | null;
		/** The brand logo used for pages. Null when unset. */
		page_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
		/** The brand logo used for the player. Null when unset. */
		player_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'brands.create': {
		/** A unique alphanumeric identifier for this brand. */
		id?: string | null;
		/** The brand's display name. */
		name?: string | null;
		/** Whether this brand is the account-level default, applied to content that has no more specific brand. */
		is_default?: boolean | null;
		/** The date the brand was originally created. */
		created?: string | null;
		/** The date the brand was last updated. */
		updated?: string | null;
		/** The primary brand color, used for primary buttons and the player playbar. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. Null when unset. */
		primary_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand color used for page backgrounds. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. Null when unset. */
		page_background_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand font family for body text. Null when unset. */
		body_font_family?: string | null;
		/** The brand font family for headlines. Null when unset. */
		headline_font_family?: string | null;
		/** The brand font family for buttons. Null when unset. */
		button_font_family?: string | null;
		/** The border radius in pixels for rounded corners. Null when unset. */
		border_radius?: number | null;
		/** Controls whether the player icon color is always white or uses an accessible contrast color when necessary. */
		contrast_icons?: string | null;
		/** Controls the opacity of the video player control bar and big play button. */
		opaque_controls?: string | null;
		/** The brand logo used for pages. Null when unset. */
		page_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
		/** The brand logo used for the player. Null when unset. */
		player_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'brands.delete': {
		/** A unique alphanumeric identifier for this brand. */
		id?: string | null;
		/** The brand's display name. */
		name?: string | null;
		/** Whether this brand is the account-level default, applied to content that has no more specific brand. */
		is_default?: boolean | null;
		/** The date the brand was originally created. */
		created?: string | null;
		/** The date the brand was last updated. */
		updated?: string | null;
		/** The primary brand color, used for primary buttons and the player playbar. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. Null when unset. */
		primary_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand color used for page backgrounds. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. Null when unset. */
		page_background_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand font family for body text. Null when unset. */
		body_font_family?: string | null;
		/** The brand font family for headlines. Null when unset. */
		headline_font_family?: string | null;
		/** The brand font family for buttons. Null when unset. */
		button_font_family?: string | null;
		/** The border radius in pixels for rounded corners. Null when unset. */
		border_radius?: number | null;
		/** Controls whether the player icon color is always white or uses an accessible contrast color when necessary. */
		contrast_icons?: string | null;
		/** Controls the opacity of the video player control bar and big play button. */
		opaque_controls?: string | null;
		/** The brand logo used for pages. Null when unset. */
		page_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
		/** The brand logo used for the player. Null when unset. */
		player_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'brands.get': {
		/** A unique alphanumeric identifier for this brand. */
		id?: string | null;
		/** The brand's display name. */
		name?: string | null;
		/** Whether this brand is the account-level default, applied to content that has no more specific brand. */
		is_default?: boolean | null;
		/** The date the brand was originally created. */
		created?: string | null;
		/** The date the brand was last updated. */
		updated?: string | null;
		/** The primary brand color, used for primary buttons and the player playbar. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. Null when unset. */
		primary_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand color used for page backgrounds. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. Null when unset. */
		page_background_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand font family for body text. Null when unset. */
		body_font_family?: string | null;
		/** The brand font family for headlines. Null when unset. */
		headline_font_family?: string | null;
		/** The brand font family for buttons. Null when unset. */
		button_font_family?: string | null;
		/** The border radius in pixels for rounded corners. Null when unset. */
		border_radius?: number | null;
		/** Controls whether the player icon color is always white or uses an accessible contrast color when necessary. */
		contrast_icons?: string | null;
		/** Controls the opacity of the video player control bar and big play button. */
		opaque_controls?: string | null;
		/** The brand logo used for pages. Null when unset. */
		page_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
		/** The brand logo used for the player. Null when unset. */
		player_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'brands.list': Array<{
		/** A unique alphanumeric identifier for this brand. */
		id?: string | null;
		/** The brand's display name. */
		name?: string | null;
		/** Whether this brand is the account-level default, applied to content that has no more specific brand. */
		is_default?: boolean | null;
		/** The date the brand was originally created. */
		created?: string | null;
		/** The date the brand was last updated. */
		updated?: string | null;
		/** The primary brand color, used for primary buttons and the player playbar. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. Null when unset. */
		primary_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand color used for page backgrounds. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. Null when unset. */
		page_background_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand font family for body text. Null when unset. */
		body_font_family?: string | null;
		/** The brand font family for headlines. Null when unset. */
		headline_font_family?: string | null;
		/** The brand font family for buttons. Null when unset. */
		button_font_family?: string | null;
		/** The border radius in pixels for rounded corners. Null when unset. */
		border_radius?: number | null;
		/** Controls whether the player icon color is always white or uses an accessible contrast color when necessary. */
		contrast_icons?: string | null;
		/** Controls the opacity of the video player control bar and big play button. */
		opaque_controls?: string | null;
		/** The brand logo used for pages. Null when unset. */
		page_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
		/** The brand logo used for the player. Null when unset. */
		player_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'brands.update': {
		/** A unique alphanumeric identifier for this brand. */
		id?: string | null;
		/** The brand's display name. */
		name?: string | null;
		/** Whether this brand is the account-level default, applied to content that has no more specific brand. */
		is_default?: boolean | null;
		/** The date the brand was originally created. */
		created?: string | null;
		/** The date the brand was last updated. */
		updated?: string | null;
		/** The primary brand color, used for primary buttons and the player playbar. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. Null when unset. */
		primary_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand color used for page backgrounds. Either a hex color string or a gradient represented as an array of [hexColor, percentage] tuples. Null when unset. */
		page_background_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** The brand font family for body text. Null when unset. */
		body_font_family?: string | null;
		/** The brand font family for headlines. Null when unset. */
		headline_font_family?: string | null;
		/** The brand font family for buttons. Null when unset. */
		button_font_family?: string | null;
		/** The border radius in pixels for rounded corners. Null when unset. */
		border_radius?: number | null;
		/** Controls whether the player icon color is always white or uses an accessible contrast color when necessary. */
		contrast_icons?: string | null;
		/** Controls the opacity of the video player control bar and big play button. */
		opaque_controls?: string | null;
		/** The brand logo used for pages. Null when unset. */
		page_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
		/** The brand logo used for the player. Null when unset. */
		player_logo?: {
			/** The Wistia delivery URL of the logo image, e.g. `https://embed-ssl.wistia.com/deliveries/abc123def456.png`. When writing, this must reference an image already in the account: the `asset.url` returned by uploading a file to the Upload API with `asset_type=brand_image`, or a URL read back from a… */
			url?: string | null;
			dimensions?: {
				width?: number | null;
				height?: number | null;
			} | null;
			/** The size multiplier of the logo. */
			size?: number | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'bulkActions.submit': {
		/** A confirmation message that the background job has been queued. */
		message?: string | null;
		background_job_status?: {
			/** The ID of the background job that's been queued for the request. */
			id?: number | null;
			/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
			hashed_id?: string | null;
			/** The status of the background job that's been queued for the request. */
			status?: string | null;
		} | null;
	};
	'bulkPurchases.submit': {
		/** A confirmation message that the background job has been queued. */
		message?: string | null;
		background_job_status?: {
			/** The ID of the background job that's been queued for the request. */
			id?: number | null;
			/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
			hashed_id?: string | null;
			/** The status of the background job that's been queued for the request. */
			status?: string | null;
		} | null;
	};
	'captions.create': {
		/** Wistia accepted the call; it answered with no body. */
		success: true;
	};
	'captions.deleteMany': {
		/** Wistia accepted the call; it answered with no body. */
		success: true;
	};
	'captions.editText': {
		/** Always true on a 200; the whole batch was applied. */
		applied?: boolean | null;
		/** The hashed ID of the media whose transcript was edited. Differs from the path media when the transcript is projected from a composite recording. */
		media_id?: string | null;
		/** The ISO-639-2 language tag of the edited caption track. */
		language?: string | null;
		/** The caption version before and after the edit. */
		version?: {
			from?: number | null;
			to?: number | null;
		} | null;
		/** One entry per applied edit, echoing what matched and where it landed. */
		edits?: Array<{
			/** The target text that was sent. */
			target_text?: string | null;
			/** The replacement text that was sent (empty string for a deletion). */
			replacement_text?: string | null;
			/** The transcript text that actually matched (may differ from target_text only in normalization). */
			matched_text?: string | null;
			/** Surrounding transcript text for the match, for disambiguation. */
			context?: string | null;
			/** The matched span's time range, in the requested media's coordinate space. */
			original?: {
				start_ms?: number | null;
				end_ms?: number | null;
			} | null;
			/** The replacement span's new time range, or null when the target was deleted. */
			replacement?: {
				start_ms?: number | null;
				end_ms?: number | null;
			} | null;
		}> | null;
		/** Non-fatal advisories, usually empty. For a Remix output, these may identify source media whose transcripts can be edited. */
		warnings?: Array<string> | null;
	};
	'captions.findMatches': {
		requested_count?: number | null;
		/** Number of media whose transcript search was processed successfully, whether or not an exact match was found. */
		succeeded_count?: number | null;
		/** Number of media that returned a non-ok per-media status. */
		failed_count?: number | null;
		/** True when every requested media ID was processed, including per-media negative results. */
		complete?: boolean | null;
		results?: Array<{
			media_hashed_id?: string | null;
			status?: string | null;
			tracks?: Array<{
				id?: string | null;
				language?: string | null;
				english_name?: string | null;
				native_name?: string | null;
				version?: number | null;
				is_draft?: boolean | null;
			}> | null;
			track?: {
				id?: string | null;
				language?: string | null;
				english_name?: string | null;
				native_name?: string | null;
				version?: number | null;
				is_draft?: boolean | null;
			} | null;
			match_status?: string | null;
			/** Total number of exact matches, including matches not present in this response page. */
			match_count?: number | null;
			/** Exact matches only. */
			matches?: Array<{
				text?: string | null;
				context?: string | null;
				start_ms?: number | null;
				end_ms?: number | null;
			}> | null;
			matches_truncated?: boolean | null;
			/** The one-based occurrence to request as `occurrence` for the next page when exact matches are truncated. */
			next_occurrence?: number | null;
			/** Fuzzy alternatives when no exact match exists. These are not exact matches. */
			suggestions?: Array<{
				text?: string | null;
				context?: string | null;
				start_ms?: number | null;
				end_ms?: number | null;
			}> | null;
			suggestions_truncated?: boolean | null;
			hint?: string | null;
			recovery?: string | null;
		}> | null;
	};
	'captions.get': {
		/** English name of the language. */
		english_name?: string | null;
		/** Native name of the language. */
		native_name?: string | null;
		/** A 3 character language code as specified by ISO-639–2. */
		language?: string | null;
		/** The text of the captions for the specified language in SRT format. */
		text?: string | null;
		is_draft?: boolean | null;
		/** The unique hashed identifier of the time-coded transcript. */
		id?: string | null;
		/** The hashed ID of the media the captions belong to. */
		media_id?: string | null;
		/** The active caption payload version, or null when no payload is active. */
		version?: number | null;
		/** Time-coded caption cues when `include=segments`; null otherwise. */
		segments?: Array<{
			/** The segment's start offset from the beginning of the media, in milliseconds. */
			start_ms?: number | null;
			/** The segment's end offset from the beginning of the media, in milliseconds. */
			end_ms?: number | null;
			/** The segment's transcript text. */
			text?: string | null;
		}> | null;
		/** Transcript text split at speaker-turn boundaries when `include=diarized_segments`. The media-level speaker timeline is shared across language tracks. */
		diarized_segments?: Array<{
			/** The speaker-turn segment's start offset from the beginning of the media, in milliseconds. */
			start_ms?: number | null;
			/** The speaker-turn segment's end offset from the beginning of the media, in milliseconds. */
			end_ms?: number | null;
			/** Transcript text attributed to this speaker turn. */
			text?: string | null;
			speaker?: {
				/** The media-specific speaker assignment identifier, or null for an unidentified turn. */
				media_speaker_id?: string | null;
				/** The reusable account speaker-profile identifier, or null for an unidentified turn. */
				speaker_profile_id?: string | null;
				/** The anonymous detected-speaker identifier that can be assigned, or null once resolved or when unknown. */
				detected_speaker_id?: string | null;
				/** The resolved name, a display-only generic label, or `Unknown speaker`. Speakers are numbered by when they first appear in the transcript. Assigning a name does not renumber the other speakers, so generic labels may start at `Speaker 2` or skip numbers. Use `detected_speaker_id` as the identifier. */
				display_label?: string | null;
				/** The assigned speaker profile's name, or null for an unidentified turn. */
				name?: string | null;
			} | null;
		}> | null;
		/** Speaker-data availability when `include=diarized_segments`. Reading a derivable media with no speaker data starts generating it and reports `processing`; read again shortly for `ready`. `disabled` means the account has speaker identification turned off; an account owner or manager can turn it on… */
		diarization_status?: string | null;
		/** Whether speaker data can be generated from the active default transcript when `include=diarized_segments`. When false, the media stays `unavailable`. */
		diarization_derivable?: boolean | null;
		/** The concurrency version for speaker assignments when `include=diarized_segments`, or null when speaker data is unavailable. */
		speaker_data_version?: number | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'captions.list': Array<{
		/** English name of the language. */
		english_name?: string | null;
		/** Native name of the language. */
		native_name?: string | null;
		/** A 3 character language code as specified by ISO-639–2. */
		language?: string | null;
		/** The text of the captions for the specified language in SRT format. */
		text?: string | null;
		is_draft?: boolean | null;
		/** The unique hashed identifier of the time-coded transcript. */
		id?: string | null;
		/** The hashed ID of the media the captions belong to. */
		media_id?: string | null;
		/** The active caption payload version, or null when no payload is active. */
		version?: number | null;
		/** Time-coded caption cues when `include=segments`; null otherwise. */
		segments?: Array<{
			/** The segment's start offset from the beginning of the media, in milliseconds. */
			start_ms?: number | null;
			/** The segment's end offset from the beginning of the media, in milliseconds. */
			end_ms?: number | null;
			/** The segment's transcript text. */
			text?: string | null;
		}> | null;
		/** Transcript text split at speaker-turn boundaries when `include=diarized_segments`. The media-level speaker timeline is shared across language tracks. */
		diarized_segments?: Array<{
			/** The speaker-turn segment's start offset from the beginning of the media, in milliseconds. */
			start_ms?: number | null;
			/** The speaker-turn segment's end offset from the beginning of the media, in milliseconds. */
			end_ms?: number | null;
			/** Transcript text attributed to this speaker turn. */
			text?: string | null;
			speaker?: {
				/** The media-specific speaker assignment identifier, or null for an unidentified turn. */
				media_speaker_id?: string | null;
				/** The reusable account speaker-profile identifier, or null for an unidentified turn. */
				speaker_profile_id?: string | null;
				/** The anonymous detected-speaker identifier that can be assigned, or null once resolved or when unknown. */
				detected_speaker_id?: string | null;
				/** The resolved name, a display-only generic label, or `Unknown speaker`. Speakers are numbered by when they first appear in the transcript. Assigning a name does not renumber the other speakers, so generic labels may start at `Speaker 2` or skip numbers. Use `detected_speaker_id` as the identifier. */
				display_label?: string | null;
				/** The assigned speaker profile's name, or null for an unidentified turn. */
				name?: string | null;
			} | null;
		}> | null;
		/** Speaker-data availability when `include=diarized_segments`. Reading a derivable media with no speaker data starts generating it and reports `processing`; read again shortly for `ready`. `disabled` means the account has speaker identification turned off; an account owner or manager can turn it on… */
		diarization_status?: string | null;
		/** Whether speaker data can be generated from the active default transcript when `include=diarized_segments`. When false, the media stays `unavailable`. */
		diarization_derivable?: boolean | null;
		/** The concurrency version for speaker assignments when `include=diarized_segments`, or null when speaker data is unavailable. */
		speaker_data_version?: number | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'captions.listByMedia': Array<{
		/** English name of the language. */
		english_name?: string | null;
		/** Native name of the language. */
		native_name?: string | null;
		/** A 3 character language code as specified by ISO-639–2. */
		language?: string | null;
		/** The text of the captions for the specified language in SRT format. */
		text?: string | null;
		is_draft?: boolean | null;
		/** The unique hashed identifier of the time-coded transcript. */
		id?: string | null;
		/** The hashed ID of the media the captions belong to. */
		media_id?: string | null;
		/** The active caption payload version, or null when no payload is active. */
		version?: number | null;
		/** Time-coded caption cues when `include=segments`; null otherwise. */
		segments?: Array<{
			/** The segment's start offset from the beginning of the media, in milliseconds. */
			start_ms?: number | null;
			/** The segment's end offset from the beginning of the media, in milliseconds. */
			end_ms?: number | null;
			/** The segment's transcript text. */
			text?: string | null;
		}> | null;
		/** Transcript text split at speaker-turn boundaries when `include=diarized_segments`. The media-level speaker timeline is shared across language tracks. */
		diarized_segments?: Array<{
			/** The speaker-turn segment's start offset from the beginning of the media, in milliseconds. */
			start_ms?: number | null;
			/** The speaker-turn segment's end offset from the beginning of the media, in milliseconds. */
			end_ms?: number | null;
			/** Transcript text attributed to this speaker turn. */
			text?: string | null;
			speaker?: {
				/** The media-specific speaker assignment identifier, or null for an unidentified turn. */
				media_speaker_id?: string | null;
				/** The reusable account speaker-profile identifier, or null for an unidentified turn. */
				speaker_profile_id?: string | null;
				/** The anonymous detected-speaker identifier that can be assigned, or null once resolved or when unknown. */
				detected_speaker_id?: string | null;
				/** The resolved name, a display-only generic label, or `Unknown speaker`. Speakers are numbered by when they first appear in the transcript. Assigning a name does not renumber the other speakers, so generic labels may start at `Speaker 2` or skip numbers. Use `detected_speaker_id` as the identifier. */
				display_label?: string | null;
				/** The assigned speaker profile's name, or null for an unidentified turn. */
				name?: string | null;
			} | null;
		}> | null;
		/** Speaker-data availability when `include=diarized_segments`. Reading a derivable media with no speaker data starts generating it and reports `processing`; read again shortly for `ready`. `disabled` means the account has speaker identification turned off; an account owner or manager can turn it on… */
		diarization_status?: string | null;
		/** Whether speaker data can be generated from the active default transcript when `include=diarized_segments`. When false, the media stays `unavailable`. */
		diarization_derivable?: boolean | null;
		/** The concurrency version for speaker assignments when `include=diarized_segments`, or null when speaker data is unavailable. */
		speaker_data_version?: number | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'captions.purchase': {
		/** Message confirming that caption generation has started */
		message?: string | null;
		/** The unique hashed identifier of the time-coded transcript that was created */
		id?: string | null;
	};
	'captions.update': {
		/** Wistia accepted the call; it answered with no body. */
		success: true;
	};
	'channelCollaborators.create': {
		/** The unique identifier of the channel role. */
		id?: number | null;
		/** The role of the collaborator on the channel. */
		role?: string | null;
		/** The timestamp when this collaborator was added. */
		created_at?: string | null;
		/** The contact or contact group being granted access. */
		share?: {
			id?: number | null;
			name?: string | null;
			/** Either "Contact" or "ContactGroup" */
			type?: string | null;
			/** Email address (only present for Contact type). */
			email?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'channelCollaborators.delete': {
		/** The unique identifier of the channel role. */
		id?: number | null;
		/** The role of the collaborator on the channel. */
		role?: string | null;
		/** The timestamp when this collaborator was added. */
		created_at?: string | null;
		/** The contact or contact group being granted access. */
		share?: {
			id?: number | null;
			name?: string | null;
			/** Either "Contact" or "ContactGroup" */
			type?: string | null;
			/** Email address (only present for Contact type). */
			email?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'channelCollaborators.list': Array<{
		/** The unique identifier of the channel role. */
		id?: number | null;
		/** The role of the collaborator on the channel. */
		role?: string | null;
		/** The timestamp when this collaborator was added. */
		created_at?: string | null;
		/** The contact or contact group being granted access. */
		share?: {
			id?: number | null;
			name?: string | null;
			/** Either "Contact" or "ContactGroup" */
			type?: string | null;
			/** Email address (only present for Contact type). */
			email?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'channelEpisodes.create': {
		/** A unique numeric identifier for the channel episode. */
		id?: number | null;
		/** A unique alphanumeric identifier for the channel episode's channel. */
		channel_hashed_id?: string | null;
		/** The date when the channel episode was originally created. */
		created?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
		/** The channel episode's description or episode notes. */
		description?: string | null;
		/** A short summary of the episode that is displayed when space is limited. */
		summary?: string | null;
		/** A unique alphanumeric identifier for the channel episode. */
		hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's media. */
		media_hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's live stream event, if any. Null when the episode is not linked to a live stream event. */
		live_stream_event_hashed_id?: string | null;
		/** Whether the channel episode has been published or is still in draft form. */
		published?: boolean | null;
		/** The date and time when the episode is scheduled to be published in UTC timezone (only present when publish_status is 'scheduled'). */
		publish_at?: string | null;
		/** The title of the channel episode */
		title?: string | null;
		/** The date when the channel was last updated. */
		updated?: string | null;
		/** Podcast specific settings for the episode. Only present when podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The type of episode. */
			episode_type?: string | null;
			/** The number of the episode. */
			episode_number?: number | null;
			/** The season number of the episode. */
			season_number?: number | null;
			/** Whether the episode contains explicit content. */
			explicit_content?: boolean | null;
			/** Whether to hide the episode from the podcast feed. */
			hide_from_feed?: boolean | null;
		} | null;
	};
	'channelEpisodes.delete': {
		/** A unique numeric identifier for the channel episode. */
		id?: number | null;
		/** A unique alphanumeric identifier for the channel episode's channel. */
		channel_hashed_id?: string | null;
		/** The date when the channel episode was originally created. */
		created?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
		/** The channel episode's description or episode notes. */
		description?: string | null;
		/** A short summary of the episode that is displayed when space is limited. */
		summary?: string | null;
		/** A unique alphanumeric identifier for the channel episode. */
		hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's media. */
		media_hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's live stream event, if any. Null when the episode is not linked to a live stream event. */
		live_stream_event_hashed_id?: string | null;
		/** Whether the channel episode has been published or is still in draft form. */
		published?: boolean | null;
		/** The date and time when the episode is scheduled to be published in UTC timezone (only present when publish_status is 'scheduled'). */
		publish_at?: string | null;
		/** The title of the channel episode */
		title?: string | null;
		/** The date when the channel was last updated. */
		updated?: string | null;
		/** Podcast specific settings for the episode. Only present when podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The type of episode. */
			episode_type?: string | null;
			/** The number of the episode. */
			episode_number?: number | null;
			/** The season number of the episode. */
			season_number?: number | null;
			/** Whether the episode contains explicit content. */
			explicit_content?: boolean | null;
			/** Whether to hide the episode from the podcast feed. */
			hide_from_feed?: boolean | null;
		} | null;
	};
	'channelEpisodes.get': {
		/** A unique numeric identifier for the channel episode. */
		id?: number | null;
		/** A unique alphanumeric identifier for the channel episode's channel. */
		channel_hashed_id?: string | null;
		/** The date when the channel episode was originally created. */
		created?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
		/** The channel episode's description or episode notes. */
		description?: string | null;
		/** A short summary of the episode that is displayed when space is limited. */
		summary?: string | null;
		/** A unique alphanumeric identifier for the channel episode. */
		hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's media. */
		media_hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's live stream event, if any. Null when the episode is not linked to a live stream event. */
		live_stream_event_hashed_id?: string | null;
		/** Whether the channel episode has been published or is still in draft form. */
		published?: boolean | null;
		/** The date and time when the episode is scheduled to be published in UTC timezone (only present when publish_status is 'scheduled'). */
		publish_at?: string | null;
		/** The title of the channel episode */
		title?: string | null;
		/** The date when the channel was last updated. */
		updated?: string | null;
		/** Podcast specific settings for the episode. Only present when podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The type of episode. */
			episode_type?: string | null;
			/** The number of the episode. */
			episode_number?: number | null;
			/** The season number of the episode. */
			season_number?: number | null;
			/** Whether the episode contains explicit content. */
			explicit_content?: boolean | null;
			/** Whether to hide the episode from the podcast feed. */
			hide_from_feed?: boolean | null;
		} | null;
	};
	'channelEpisodes.list': Array<{
		/** A unique numeric identifier for the channel episode. */
		id?: number | null;
		/** A unique alphanumeric identifier for the channel episode's channel. */
		channel_hashed_id?: string | null;
		/** The date when the channel episode was originally created. */
		created?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
		/** The channel episode's description or episode notes. */
		description?: string | null;
		/** A short summary of the episode that is displayed when space is limited. */
		summary?: string | null;
		/** A unique alphanumeric identifier for the channel episode. */
		hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's media. */
		media_hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's live stream event, if any. Null when the episode is not linked to a live stream event. */
		live_stream_event_hashed_id?: string | null;
		/** Whether the channel episode has been published or is still in draft form. */
		published?: boolean | null;
		/** The date and time when the episode is scheduled to be published in UTC timezone (only present when publish_status is 'scheduled'). */
		publish_at?: string | null;
		/** The title of the channel episode */
		title?: string | null;
		/** The date when the channel was last updated. */
		updated?: string | null;
		/** Podcast specific settings for the episode. Only present when podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The type of episode. */
			episode_type?: string | null;
			/** The number of the episode. */
			episode_number?: number | null;
			/** The season number of the episode. */
			season_number?: number | null;
			/** Whether the episode contains explicit content. */
			explicit_content?: boolean | null;
			/** Whether to hide the episode from the podcast feed. */
			hide_from_feed?: boolean | null;
		} | null;
	}>;
	'channelEpisodes.listByChannel': Array<{
		/** A unique numeric identifier for the channel episode. */
		id?: number | null;
		/** A unique alphanumeric identifier for the channel episode's channel. */
		channel_hashed_id?: string | null;
		/** The date when the channel episode was originally created. */
		created?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
		/** The channel episode's description or episode notes. */
		description?: string | null;
		/** A short summary of the episode that is displayed when space is limited. */
		summary?: string | null;
		/** A unique alphanumeric identifier for the channel episode. */
		hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's media. */
		media_hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's live stream event, if any. Null when the episode is not linked to a live stream event. */
		live_stream_event_hashed_id?: string | null;
		/** Whether the channel episode has been published or is still in draft form. */
		published?: boolean | null;
		/** The date and time when the episode is scheduled to be published in UTC timezone (only present when publish_status is 'scheduled'). */
		publish_at?: string | null;
		/** The title of the channel episode */
		title?: string | null;
		/** The date when the channel was last updated. */
		updated?: string | null;
		/** Podcast specific settings for the episode. Only present when podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The type of episode. */
			episode_type?: string | null;
			/** The number of the episode. */
			episode_number?: number | null;
			/** The season number of the episode. */
			season_number?: number | null;
			/** Whether the episode contains explicit content. */
			explicit_content?: boolean | null;
			/** Whether to hide the episode from the podcast feed. */
			hide_from_feed?: boolean | null;
		} | null;
	}>;
	'channelEpisodes.publish': {
		/** A unique numeric identifier for the channel episode. */
		id?: number | null;
		/** A unique alphanumeric identifier for the channel episode's channel. */
		channel_hashed_id?: string | null;
		/** The date when the channel episode was originally created. */
		created?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
		/** The channel episode's description or episode notes. */
		description?: string | null;
		/** A short summary of the episode that is displayed when space is limited. */
		summary?: string | null;
		/** A unique alphanumeric identifier for the channel episode. */
		hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's media. */
		media_hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's live stream event, if any. Null when the episode is not linked to a live stream event. */
		live_stream_event_hashed_id?: string | null;
		/** Whether the channel episode has been published or is still in draft form. */
		published?: boolean | null;
		/** The date and time when the episode is scheduled to be published in UTC timezone (only present when publish_status is 'scheduled'). */
		publish_at?: string | null;
		/** The title of the channel episode */
		title?: string | null;
		/** The date when the channel was last updated. */
		updated?: string | null;
		/** Podcast specific settings for the episode. Only present when podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The type of episode. */
			episode_type?: string | null;
			/** The number of the episode. */
			episode_number?: number | null;
			/** The season number of the episode. */
			season_number?: number | null;
			/** Whether the episode contains explicit content. */
			explicit_content?: boolean | null;
			/** Whether to hide the episode from the podcast feed. */
			hide_from_feed?: boolean | null;
		} | null;
	};
	'channelEpisodes.unpublish': {
		/** A unique numeric identifier for the channel episode. */
		id?: number | null;
		/** A unique alphanumeric identifier for the channel episode's channel. */
		channel_hashed_id?: string | null;
		/** The date when the channel episode was originally created. */
		created?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
		/** The channel episode's description or episode notes. */
		description?: string | null;
		/** A short summary of the episode that is displayed when space is limited. */
		summary?: string | null;
		/** A unique alphanumeric identifier for the channel episode. */
		hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's media. */
		media_hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's live stream event, if any. Null when the episode is not linked to a live stream event. */
		live_stream_event_hashed_id?: string | null;
		/** Whether the channel episode has been published or is still in draft form. */
		published?: boolean | null;
		/** The date and time when the episode is scheduled to be published in UTC timezone (only present when publish_status is 'scheduled'). */
		publish_at?: string | null;
		/** The title of the channel episode */
		title?: string | null;
		/** The date when the channel was last updated. */
		updated?: string | null;
		/** Podcast specific settings for the episode. Only present when podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The type of episode. */
			episode_type?: string | null;
			/** The number of the episode. */
			episode_number?: number | null;
			/** The season number of the episode. */
			season_number?: number | null;
			/** Whether the episode contains explicit content. */
			explicit_content?: boolean | null;
			/** Whether to hide the episode from the podcast feed. */
			hide_from_feed?: boolean | null;
		} | null;
	};
	'channelEpisodes.update': {
		/** A unique numeric identifier for the channel episode. */
		id?: number | null;
		/** A unique alphanumeric identifier for the channel episode's channel. */
		channel_hashed_id?: string | null;
		/** The date when the channel episode was originally created. */
		created?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
		/** The channel episode's description or episode notes. */
		description?: string | null;
		/** A short summary of the episode that is displayed when space is limited. */
		summary?: string | null;
		/** A unique alphanumeric identifier for the channel episode. */
		hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's media. */
		media_hashed_id?: string | null;
		/** A unique alphanumeric identifier for the channel episode's live stream event, if any. Null when the episode is not linked to a live stream event. */
		live_stream_event_hashed_id?: string | null;
		/** Whether the channel episode has been published or is still in draft form. */
		published?: boolean | null;
		/** The date and time when the episode is scheduled to be published in UTC timezone (only present when publish_status is 'scheduled'). */
		publish_at?: string | null;
		/** The title of the channel episode */
		title?: string | null;
		/** The date when the channel was last updated. */
		updated?: string | null;
		/** Podcast specific settings for the episode. Only present when podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The type of episode. */
			episode_type?: string | null;
			/** The number of the episode. */
			episode_number?: number | null;
			/** The season number of the episode. */
			season_number?: number | null;
			/** Whether the episode contains explicit content. */
			explicit_content?: boolean | null;
			/** Whether to hide the episode from the podcast feed. */
			hide_from_feed?: boolean | null;
		} | null;
	};
	'channels.create': {
		/** The numeric id of the channel. */
		id?: number | null;
		/** The date when the channel was originally created. */
		created?: string | null;
		/** The channel's description. */
		description?: string | null;
		/** A unique alphanumeric identifier for this channel. */
		hashed_id?: string | null;
		/** The number of medias in the channel. */
		media_count?: number | null;
		/** The number of live stream events in the channel. */
		live_stream_event_count?: number | null;
		/** The display name for the channel */
		name?: string | null;
		/** The link viewers use to watch the channel: the channel's active custom domain when one is attached, otherwise the Wistia-hosted channel page. This is the link to share with an audience. */
		public_url?: string | null;
		/** Whether the channel is locked. Only invited users logged into Wistia will be able to view this channel. */
		locked?: boolean | null;
		/** The date when the channel was last updated. */
		updated?: string | null;
		/** Whether episodes are automatically published when added to the channel. */
		auto_publish_enabled?: boolean | null;
		/** Whether podcasting is enabled for the channel. */
		podcast_enabled?: boolean | null;
		/** The page on your own website where you embedded this channel, as entered under "Embedded URL" in channel settings. Null when nothing has been entered. */
		custom_url?: string | null;
		/** The channel's destination URL: custom_url when one is entered, otherwise public_url (the active custom domain or Wistia-hosted channel page). Also used for the channel's podcast feed and episode links. */
		embedded_url?: string | null;
		/** Podcast specific settings for the channel. Only present when podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The channel's copyright information, published in the RSS feed as `<copyright>`. */
			copyright?: string | null;
			/** The format for episodes for the podcast channel, published in the RSS feed as `<itunes:type>`. `episodic_with_seasons` is published as `episodic`. */
			episode_format?: string | null;
			/** The name of the author(s) for the channel, published in the RSS feed as `<itunes:author>`. */
			author_name?: string | null;
			/** Whether the channel contains explicit content, published in the RSS feed as `<itunes:explicit>`. */
			explicit?: boolean | null;
			/** The podcast owner's name, published in the channel's public RSS feed as `<itunes:owner>`. Podcast directories use this as the show's administrative contact. */
			owner_name?: string | null;
			/** The podcast owner's email address, published in the channel's public RSS feed as `<itunes:owner>`. Podcast directories such as Apple Podcasts require it for ownership verification. */
			owner_email?: string | null;
			/** The primary category for the channel, published in the RSS feed as `<itunes:category>`. */
			category1?: string | null;
			/** The secondary category for the channel, published in the RSS feed as `<itunes:category>`. */
			category2?: string | null;
			/** The third category for the channel, published in the RSS feed as `<itunes:category>`. */
			category3?: string | null;
			/** The ISO 639-1 language code for the channel, published in the RSS feed as `<language>`. */
			language?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'channels.delete': {
		/** The numeric id of the channel. */
		id?: number | null;
		/** The date when the channel was originally created. */
		created?: string | null;
		/** The channel's description. */
		description?: string | null;
		/** A unique alphanumeric identifier for this channel. */
		hashed_id?: string | null;
		/** The number of medias in the channel. */
		media_count?: number | null;
		/** The number of live stream events in the channel. */
		live_stream_event_count?: number | null;
		/** The display name for the channel */
		name?: string | null;
		/** The link viewers use to watch the channel: the channel's active custom domain when one is attached, otherwise the Wistia-hosted channel page. This is the link to share with an audience. */
		public_url?: string | null;
		/** Whether the channel is locked. Only invited users logged into Wistia will be able to view this channel. */
		locked?: boolean | null;
		/** The date when the channel was last updated. */
		updated?: string | null;
		/** Whether episodes are automatically published when added to the channel. */
		auto_publish_enabled?: boolean | null;
		/** Whether podcasting is enabled for the channel. */
		podcast_enabled?: boolean | null;
		/** The page on your own website where you embedded this channel, as entered under "Embedded URL" in channel settings. Null when nothing has been entered. */
		custom_url?: string | null;
		/** The channel's destination URL: custom_url when one is entered, otherwise public_url (the active custom domain or Wistia-hosted channel page). Also used for the channel's podcast feed and episode links. */
		embedded_url?: string | null;
		/** Podcast specific settings for the channel. Only present when podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The channel's copyright information, published in the RSS feed as `<copyright>`. */
			copyright?: string | null;
			/** The format for episodes for the podcast channel, published in the RSS feed as `<itunes:type>`. `episodic_with_seasons` is published as `episodic`. */
			episode_format?: string | null;
			/** The name of the author(s) for the channel, published in the RSS feed as `<itunes:author>`. */
			author_name?: string | null;
			/** Whether the channel contains explicit content, published in the RSS feed as `<itunes:explicit>`. */
			explicit?: boolean | null;
			/** The podcast owner's name, published in the channel's public RSS feed as `<itunes:owner>`. Podcast directories use this as the show's administrative contact. */
			owner_name?: string | null;
			/** The podcast owner's email address, published in the channel's public RSS feed as `<itunes:owner>`. Podcast directories such as Apple Podcasts require it for ownership verification. */
			owner_email?: string | null;
			/** The primary category for the channel, published in the RSS feed as `<itunes:category>`. */
			category1?: string | null;
			/** The secondary category for the channel, published in the RSS feed as `<itunes:category>`. */
			category2?: string | null;
			/** The third category for the channel, published in the RSS feed as `<itunes:category>`. */
			category3?: string | null;
			/** The ISO 639-1 language code for the channel, published in the RSS feed as `<language>`. */
			language?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'channels.get': {
		/** The numeric id of the channel. */
		id?: number | null;
		/** The date when the channel was originally created. */
		created?: string | null;
		/** The channel's description. */
		description?: string | null;
		/** A unique alphanumeric identifier for this channel. */
		hashed_id?: string | null;
		/** The number of medias in the channel. */
		media_count?: number | null;
		/** The number of live stream events in the channel. */
		live_stream_event_count?: number | null;
		/** The display name for the channel */
		name?: string | null;
		/** The link viewers use to watch the channel: the channel's active custom domain when one is attached, otherwise the Wistia-hosted channel page. This is the link to share with an audience. */
		public_url?: string | null;
		/** Whether the channel is locked. Only invited users logged into Wistia will be able to view this channel. */
		locked?: boolean | null;
		/** The date when the channel was last updated. */
		updated?: string | null;
		/** Whether episodes are automatically published when added to the channel. */
		auto_publish_enabled?: boolean | null;
		/** Whether podcasting is enabled for the channel. */
		podcast_enabled?: boolean | null;
		/** The page on your own website where you embedded this channel, as entered under "Embedded URL" in channel settings. Null when nothing has been entered. */
		custom_url?: string | null;
		/** The channel's destination URL: custom_url when one is entered, otherwise public_url (the active custom domain or Wistia-hosted channel page). Also used for the channel's podcast feed and episode links. */
		embedded_url?: string | null;
		/** Podcast specific settings for the channel. Only present when podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The channel's copyright information, published in the RSS feed as `<copyright>`. */
			copyright?: string | null;
			/** The format for episodes for the podcast channel, published in the RSS feed as `<itunes:type>`. `episodic_with_seasons` is published as `episodic`. */
			episode_format?: string | null;
			/** The name of the author(s) for the channel, published in the RSS feed as `<itunes:author>`. */
			author_name?: string | null;
			/** Whether the channel contains explicit content, published in the RSS feed as `<itunes:explicit>`. */
			explicit?: boolean | null;
			/** The podcast owner's name, published in the channel's public RSS feed as `<itunes:owner>`. Podcast directories use this as the show's administrative contact. */
			owner_name?: string | null;
			/** The podcast owner's email address, published in the channel's public RSS feed as `<itunes:owner>`. Podcast directories such as Apple Podcasts require it for ownership verification. */
			owner_email?: string | null;
			/** The primary category for the channel, published in the RSS feed as `<itunes:category>`. */
			category1?: string | null;
			/** The secondary category for the channel, published in the RSS feed as `<itunes:category>`. */
			category2?: string | null;
			/** The third category for the channel, published in the RSS feed as `<itunes:category>`. */
			category3?: string | null;
			/** The ISO 639-1 language code for the channel, published in the RSS feed as `<language>`. */
			language?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'channels.list': Array<{
		/** The numeric id of the channel. */
		id?: number | null;
		/** The date when the channel was originally created. */
		created?: string | null;
		/** The channel's description. */
		description?: string | null;
		/** A unique alphanumeric identifier for this channel. */
		hashed_id?: string | null;
		/** The number of medias in the channel. */
		media_count?: number | null;
		/** The number of live stream events in the channel. */
		live_stream_event_count?: number | null;
		/** The display name for the channel */
		name?: string | null;
		/** The link viewers use to watch the channel: the channel's active custom domain when one is attached, otherwise the Wistia-hosted channel page. This is the link to share with an audience. */
		public_url?: string | null;
		/** Whether the channel is locked. Only invited users logged into Wistia will be able to view this channel. */
		locked?: boolean | null;
		/** The date when the channel was last updated. */
		updated?: string | null;
		/** Whether episodes are automatically published when added to the channel. */
		auto_publish_enabled?: boolean | null;
		/** Whether podcasting is enabled for the channel. */
		podcast_enabled?: boolean | null;
		/** The page on your own website where you embedded this channel, as entered under "Embedded URL" in channel settings. Null when nothing has been entered. */
		custom_url?: string | null;
		/** The channel's destination URL: custom_url when one is entered, otherwise public_url (the active custom domain or Wistia-hosted channel page). Also used for the channel's podcast feed and episode links. */
		embedded_url?: string | null;
		/** Podcast specific settings for the channel. Only present when podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The channel's copyright information, published in the RSS feed as `<copyright>`. */
			copyright?: string | null;
			/** The format for episodes for the podcast channel, published in the RSS feed as `<itunes:type>`. `episodic_with_seasons` is published as `episodic`. */
			episode_format?: string | null;
			/** The name of the author(s) for the channel, published in the RSS feed as `<itunes:author>`. */
			author_name?: string | null;
			/** Whether the channel contains explicit content, published in the RSS feed as `<itunes:explicit>`. */
			explicit?: boolean | null;
			/** The podcast owner's name, published in the channel's public RSS feed as `<itunes:owner>`. Podcast directories use this as the show's administrative contact. */
			owner_name?: string | null;
			/** The podcast owner's email address, published in the channel's public RSS feed as `<itunes:owner>`. Podcast directories such as Apple Podcasts require it for ownership verification. */
			owner_email?: string | null;
			/** The primary category for the channel, published in the RSS feed as `<itunes:category>`. */
			category1?: string | null;
			/** The secondary category for the channel, published in the RSS feed as `<itunes:category>`. */
			category2?: string | null;
			/** The third category for the channel, published in the RSS feed as `<itunes:category>`. */
			category3?: string | null;
			/** The ISO 639-1 language code for the channel, published in the RSS feed as `<language>`. */
			language?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'channels.listCustomizations': {
		/** How the channel embeds on a page. `inline` renders in the page; `popover` opens in an overlay. */
		mode?: string | null;
		/** Whether the next episode plays automatically when one ends. */
		should_auto_advance?: boolean | null;
		/** Whether viewers get a search bar for the channel's episodes. */
		should_show_search?: boolean | null;
		/** Whether the transcript is shown next to the playing episode. */
		should_show_transcript?: boolean | null;
		/** The saved layout of episode cards. If `null`, the channel uses its default layout. */
		video_cards_layout?: string | null;
		/** The word used for an episode in the viewer page. */
		content_type_label?: string | null;
		/** The accent color as a hexadecimal RGB string. A color applied from the Brand Kit keeps its leading `#`. */
		color?: string | null;
		/** The page background as a hexadecimal RGB string, a named preset (`dark`, `light`, `brandDark`, or `brandLight`), or a gradient inherited from the Brand. Each gradient stop is a [color, percentage] pair. The percentage can be a number or a numeric string. Defaults to `000000` when no color is… */
		background_color?: (string | Array<Array<WistiaJsonValue>>) | null;
		/** Whether player icons use a higher-contrast treatment. */
		contrast_icons?: boolean | null;
		/** Whether player controls render on an opaque background. */
		opaque_controls?: boolean | null;
		/** The corner radius of episode cards in pixels, or `null` when no radius is specified. */
		rounded_channel?: number | null;
		/** The Google Font applied to the viewer page, or `null` when none is applied. */
		google_font?: string | null;
		/** The name of the Brand Kit font applied to the viewer page, or null when none is. */
		custom_font?: string | null;
		/** The URL of the Brand Kit font file, or null when no custom font is applied. */
		custom_font_url?: string | null;
		/** The title shown in the channel header. */
		title?: string | null;
		/** The custom header description. An empty string means no custom description is set. */
		description?: string | null;
		/** Whether the header with the title, description and hero is shown. */
		header_enabled?: boolean | null;
		/** Scale applied to the header text. 1 is the default size. */
		header_font_size_multiplier?: number | null;
		/** The header image URL, or `null` when no image is configured. */
		hero_image_url?: string | null;
		/** The saved alignment of the channel heading. If `null`, the channel uses its default alignment. */
		hero_alignment?: string | null;
		/** The hashed ID of the media that plays as the channel trailer, or null when there is none. */
		trailer_id?: string | null;
		/** The hashed ID of the media that plays behind the header, or null when there is none. */
		video_background_hashed_id?: string | null;
		/** Whether the header logo is enabled. A logo image is displayed when `logo_url` is also set. */
		logo_enabled?: boolean | null;
		/** The logo image URL, or null when none is set. */
		logo_url?: string | null;
		/** Where the logo links to, or null when it does not link anywhere. */
		logo_target_url?: string | null;
		/** The logo's alt text, or null when none is set. */
		logo_alt_text?: string | null;
		/** Scale applied to the logo. 1 is the default size. */
		logo_size_multiplier?: number | null;
		/** The episode pinned to the top of the channel. */
		featured?: {
			/** Whether the selected episode is enabled as the channel's featured episode. A selection enables it by default. Returns `false` when no episode is selected. */
			on?: boolean | null;
			/** The hashed ID of the featured media or live event, or null when none is selected. */
			media_id?: string | null;
			/** The saved heading above the featured episode, or `null` when unset. */
			section_title?: string | null;
			/** The headline shown for the featured episode when its own name is not used, or null. */
			section_headline?: string | null;
			/** The description shown for the featured episode when its own description is not used, or null. */
			description?: string | null;
			/** Whether the featured episode's own name and description are shown instead of the headline and description above. */
			should_use_media_name_and_description?: boolean | null;
		} | null;
		/** Email subscription settings for the channel. */
		subscribe?: {
			/** Whether viewers can subscribe by email. */
			on?: boolean | null;
			/** Whether viewers must enter an email address to watch channel episodes. */
			required?: boolean | null;
			/** Whether the subscription form asks for first and last name when shown. Defaults to `false`. */
			ask_name?: boolean | null;
			/** The saved heading above the form. Returns `null` when unset and an empty string when saved empty. */
			top_text?: string | null;
			/** The saved legal notice below the form. Returns `null` when unset and an empty string when saved empty. */
			bottom_text?: string | null;
		} | null;
		/** Whether the footer is shown. */
		footer_enabled?: boolean | null;
		/** The footer title. */
		footer_title?: string | null;
		/** The body text shown in the channel footer. */
		footer_text?: string | null;
		/** How the footer text is aligned. */
		footer_alignment?: string | null;
		/** The footer text size in pixels. */
		footer_size_in_px?: number | null;
		/** The font used for the footer title. */
		footer_title_font?: string | null;
		/** The image shown when the channel link is shared on social networks. Falls back to the hero image. */
		social_image_url?: string | null;
	};
	'channels.update': {
		/** The numeric id of the channel. */
		id?: number | null;
		/** The date when the channel was originally created. */
		created?: string | null;
		/** The channel's description. */
		description?: string | null;
		/** A unique alphanumeric identifier for this channel. */
		hashed_id?: string | null;
		/** The number of medias in the channel. */
		media_count?: number | null;
		/** The number of live stream events in the channel. */
		live_stream_event_count?: number | null;
		/** The display name for the channel */
		name?: string | null;
		/** The link viewers use to watch the channel: the channel's active custom domain when one is attached, otherwise the Wistia-hosted channel page. This is the link to share with an audience. */
		public_url?: string | null;
		/** Whether the channel is locked. Only invited users logged into Wistia will be able to view this channel. */
		locked?: boolean | null;
		/** The date when the channel was last updated. */
		updated?: string | null;
		/** Whether episodes are automatically published when added to the channel. */
		auto_publish_enabled?: boolean | null;
		/** Whether podcasting is enabled for the channel. */
		podcast_enabled?: boolean | null;
		/** The page on your own website where you embedded this channel, as entered under "Embedded URL" in channel settings. Null when nothing has been entered. */
		custom_url?: string | null;
		/** The channel's destination URL: custom_url when one is entered, otherwise public_url (the active custom domain or Wistia-hosted channel page). Also used for the channel's podcast feed and episode links. */
		embedded_url?: string | null;
		/** Podcast specific settings for the channel. Only present when podcasting is enabled for the channel. */
		podcast_settings?: {
			/** The channel's copyright information, published in the RSS feed as `<copyright>`. */
			copyright?: string | null;
			/** The format for episodes for the podcast channel, published in the RSS feed as `<itunes:type>`. `episodic_with_seasons` is published as `episodic`. */
			episode_format?: string | null;
			/** The name of the author(s) for the channel, published in the RSS feed as `<itunes:author>`. */
			author_name?: string | null;
			/** Whether the channel contains explicit content, published in the RSS feed as `<itunes:explicit>`. */
			explicit?: boolean | null;
			/** The podcast owner's name, published in the channel's public RSS feed as `<itunes:owner>`. Podcast directories use this as the show's administrative contact. */
			owner_name?: string | null;
			/** The podcast owner's email address, published in the channel's public RSS feed as `<itunes:owner>`. Podcast directories such as Apple Podcasts require it for ownership verification. */
			owner_email?: string | null;
			/** The primary category for the channel, published in the RSS feed as `<itunes:category>`. */
			category1?: string | null;
			/** The secondary category for the channel, published in the RSS feed as `<itunes:category>`. */
			category2?: string | null;
			/** The third category for the channel, published in the RSS feed as `<itunes:category>`. */
			category3?: string | null;
			/** The ISO 639-1 language code for the channel, published in the RSS feed as `<language>`. */
			language?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'contacts.invite': {
		/** The contacts that were created (or already existed) for the requested emails. */
		contacts?: Array<{
			id?: number | null;
			email?: string | null;
			role?: string | null;
		}> | null;
	};
	'customMetadataFieldDefinitions.archive': {
		/** Wistia accepted the call; it answered with no body. */
		success: true;
	};
	'customMetadataFieldDefinitions.create': {
		/** The field's immutable identifier, unique within the account. Use this (not the label) to address the field. */
		key?: string | null;
		/** The field's editable display name. */
		label?: string | null;
		/** The field's data type. Immutable after creation. */
		field_type?: string | null;
		/** The field's display order within the account, ascending from 0. May be null. */
		position?: number | null;
		/** When the field was archived, or null if it is active. */
		archived_at?: string | null;
		/** Type-specific configuration. Present only for field types that have any: an object with `options` for single_select and multi_select fields, an object with `used_currencies` for money fields, and an object with `allows_group_refs` for contact_ref and contact_multi_ref fields. */
		config?:
			| (
					| {
							/** The field's active options, in display order. */
							options?: Array<{
								/** The option's immutable identifier, unique within the field. */
								key?: string | null;
								/** The option's editable display name. */
								label?: string | null;
								/** The option's display order within the field, ascending from 0. May be null. */
								position?: number | null;
							}> | null;
					  }
					| {
							/** Distinct currency codes among this field's values, ascending. */
							used_currencies?: Array<string> | null;
					  }
					| {
							/** Whether values may reference contact groups in addition to contacts. */
							allows_group_refs?: boolean | null;
					  }
			  )
			| null;
		/** The date that the field was originally created. */
		created_at?: string | null;
		/** The date that the field was last updated. */
		updated_at?: string | null;
		/** The most recent recorded write to this field definition (created, updated, archived, or restored), with who made it and through which surface. Null when no write has been recorded; system-initiated writes are not recorded. */
		last_write?: {
			/** When the write happened. */
			at?: string | null;
			/** The surface the write came through. */
			source?: string | null;
			/** The contact who made the write, or null when the write had no acting contact. */
			actor?: {
				type?: string | null;
				/** The contact's hashed id. */
				id?: string | null;
				/** The contact's display name. */
				name?: string | null;
			} | null;
		} | null;
	};
	'customMetadataFieldDefinitions.get': {
		/** The field's immutable identifier, unique within the account. Use this (not the label) to address the field. */
		key?: string | null;
		/** The field's editable display name. */
		label?: string | null;
		/** The field's data type. Immutable after creation. */
		field_type?: string | null;
		/** The field's display order within the account, ascending from 0. May be null. */
		position?: number | null;
		/** When the field was archived, or null if it is active. */
		archived_at?: string | null;
		/** Type-specific configuration. Present only for field types that have any: an object with `options` for single_select and multi_select fields, an object with `used_currencies` for money fields, and an object with `allows_group_refs` for contact_ref and contact_multi_ref fields. */
		config?:
			| (
					| {
							/** The field's active options, in display order. */
							options?: Array<{
								/** The option's immutable identifier, unique within the field. */
								key?: string | null;
								/** The option's editable display name. */
								label?: string | null;
								/** The option's display order within the field, ascending from 0. May be null. */
								position?: number | null;
							}> | null;
					  }
					| {
							/** Distinct currency codes among this field's values, ascending. */
							used_currencies?: Array<string> | null;
					  }
					| {
							/** Whether values may reference contact groups in addition to contacts. */
							allows_group_refs?: boolean | null;
					  }
			  )
			| null;
		/** The date that the field was originally created. */
		created_at?: string | null;
		/** The date that the field was last updated. */
		updated_at?: string | null;
		/** The most recent recorded write to this field definition (created, updated, archived, or restored), with who made it and through which surface. Null when no write has been recorded; system-initiated writes are not recorded. */
		last_write?: {
			/** When the write happened. */
			at?: string | null;
			/** The surface the write came through. */
			source?: string | null;
			/** The contact who made the write, or null when the write had no acting contact. */
			actor?: {
				type?: string | null;
				/** The contact's hashed id. */
				id?: string | null;
				/** The contact's display name. */
				name?: string | null;
			} | null;
		} | null;
	};
	'customMetadataFieldDefinitions.list': Array<{
		/** The field's immutable identifier, unique within the account. Use this (not the label) to address the field. */
		key?: string | null;
		/** The field's editable display name. */
		label?: string | null;
		/** The field's data type. Immutable after creation. */
		field_type?: string | null;
		/** The field's display order within the account, ascending from 0. May be null. */
		position?: number | null;
		/** When the field was archived, or null if it is active. */
		archived_at?: string | null;
		/** Type-specific configuration. Present only for field types that have any: an object with `options` for single_select and multi_select fields, an object with `used_currencies` for money fields, and an object with `allows_group_refs` for contact_ref and contact_multi_ref fields. */
		config?:
			| (
					| {
							/** The field's active options, in display order. */
							options?: Array<{
								/** The option's immutable identifier, unique within the field. */
								key?: string | null;
								/** The option's editable display name. */
								label?: string | null;
								/** The option's display order within the field, ascending from 0. May be null. */
								position?: number | null;
							}> | null;
					  }
					| {
							/** Distinct currency codes among this field's values, ascending. */
							used_currencies?: Array<string> | null;
					  }
					| {
							/** Whether values may reference contact groups in addition to contacts. */
							allows_group_refs?: boolean | null;
					  }
			  )
			| null;
		/** The date that the field was originally created. */
		created_at?: string | null;
		/** The date that the field was last updated. */
		updated_at?: string | null;
		/** The most recent recorded write to this field definition (created, updated, archived, or restored), with who made it and through which surface. Null when no write has been recorded; system-initiated writes are not recorded. */
		last_write?: {
			/** When the write happened. */
			at?: string | null;
			/** The surface the write came through. */
			source?: string | null;
			/** The contact who made the write, or null when the write had no acting contact. */
			actor?: {
				type?: string | null;
				/** The contact's hashed id. */
				id?: string | null;
				/** The contact's display name. */
				name?: string | null;
			} | null;
		} | null;
	}>;
	'customMetadataFieldDefinitions.restore': {
		/** The field's immutable identifier, unique within the account. Use this (not the label) to address the field. */
		key?: string | null;
		/** The field's editable display name. */
		label?: string | null;
		/** The field's data type. Immutable after creation. */
		field_type?: string | null;
		/** The field's display order within the account, ascending from 0. May be null. */
		position?: number | null;
		/** When the field was archived, or null if it is active. */
		archived_at?: string | null;
		/** Type-specific configuration. Present only for field types that have any: an object with `options` for single_select and multi_select fields, an object with `used_currencies` for money fields, and an object with `allows_group_refs` for contact_ref and contact_multi_ref fields. */
		config?:
			| (
					| {
							/** The field's active options, in display order. */
							options?: Array<{
								/** The option's immutable identifier, unique within the field. */
								key?: string | null;
								/** The option's editable display name. */
								label?: string | null;
								/** The option's display order within the field, ascending from 0. May be null. */
								position?: number | null;
							}> | null;
					  }
					| {
							/** Distinct currency codes among this field's values, ascending. */
							used_currencies?: Array<string> | null;
					  }
					| {
							/** Whether values may reference contact groups in addition to contacts. */
							allows_group_refs?: boolean | null;
					  }
			  )
			| null;
		/** The date that the field was originally created. */
		created_at?: string | null;
		/** The date that the field was last updated. */
		updated_at?: string | null;
		/** The most recent recorded write to this field definition (created, updated, archived, or restored), with who made it and through which surface. Null when no write has been recorded; system-initiated writes are not recorded. */
		last_write?: {
			/** When the write happened. */
			at?: string | null;
			/** The surface the write came through. */
			source?: string | null;
			/** The contact who made the write, or null when the write had no acting contact. */
			actor?: {
				type?: string | null;
				/** The contact's hashed id. */
				id?: string | null;
				/** The contact's display name. */
				name?: string | null;
			} | null;
		} | null;
	};
	'customMetadataFieldDefinitions.update': {
		/** The field's immutable identifier, unique within the account. Use this (not the label) to address the field. */
		key?: string | null;
		/** The field's editable display name. */
		label?: string | null;
		/** The field's data type. Immutable after creation. */
		field_type?: string | null;
		/** The field's display order within the account, ascending from 0. May be null. */
		position?: number | null;
		/** When the field was archived, or null if it is active. */
		archived_at?: string | null;
		/** Type-specific configuration. Present only for field types that have any: an object with `options` for single_select and multi_select fields, an object with `used_currencies` for money fields, and an object with `allows_group_refs` for contact_ref and contact_multi_ref fields. */
		config?:
			| (
					| {
							/** The field's active options, in display order. */
							options?: Array<{
								/** The option's immutable identifier, unique within the field. */
								key?: string | null;
								/** The option's editable display name. */
								label?: string | null;
								/** The option's display order within the field, ascending from 0. May be null. */
								position?: number | null;
							}> | null;
					  }
					| {
							/** Distinct currency codes among this field's values, ascending. */
							used_currencies?: Array<string> | null;
					  }
					| {
							/** Whether values may reference contact groups in addition to contacts. */
							allows_group_refs?: boolean | null;
					  }
			  )
			| null;
		/** The date that the field was originally created. */
		created_at?: string | null;
		/** The date that the field was last updated. */
		updated_at?: string | null;
		/** The most recent recorded write to this field definition (created, updated, archived, or restored), with who made it and through which surface. Null when no write has been recorded; system-initiated writes are not recorded. */
		last_write?: {
			/** When the write happened. */
			at?: string | null;
			/** The surface the write came through. */
			source?: string | null;
			/** The contact who made the write, or null when the write had no acting contact. */
			actor?: {
				type?: string | null;
				/** The contact's hashed id. */
				id?: string | null;
				/** The contact's display name. */
				name?: string | null;
			} | null;
		} | null;
	};
	'customMetadataFieldValues.clear': {
		/** Wistia accepted the call; it answered with no body. */
		success: true;
	};
	'customMetadataFieldValues.get': {
		/** The field definition's immutable identifier. Use this (not the label) to address the field this value belongs to. */
		key?: string | null;
		/** The field definition's data type, which determines the shape of `value`. */
		field_type?: string | null;
		/** The resolved, typed value for this field on this media. The type follows `field_type`: a string for text-like types (text, short_text, url, email, money, time, datetime), a number for `number`, an ISO 8601 date string for `date`, a boolean for `boolean`, the selected option's key (a string) for… */
		value?:
			| (
					| string
					| number
					| boolean
					| Array<
							| string
							| {
									type?: string | null;
									id?: string | null;
							  }
					  >
					| {
							type?: string | null;
							id?: string | null;
					  }
			  )
			| null;
		/** The date that this value was last updated. */
		updated_at?: string | null;
		/** The most recent recorded write to this value on this media, with who made it and through which surface. Null when no write has been recorded; system-initiated writes (e.g. default-value backfills) are not recorded. */
		last_write?: {
			/** When the write happened. */
			at?: string | null;
			/** The surface the write came through. */
			source?: string | null;
			/** The contact who made the write, or null when the write had no acting contact. */
			actor?: {
				type?: string | null;
				/** The contact's hashed id. */
				id?: string | null;
				/** The contact's display name. */
				name?: string | null;
			} | null;
		} | null;
	};
	'customMetadataFieldValues.list': Array<{
		/** The field definition's immutable identifier. Use this (not the label) to address the field this value belongs to. */
		key?: string | null;
		/** The field definition's data type, which determines the shape of `value`. */
		field_type?: string | null;
		/** The resolved, typed value for this field on this media. The type follows `field_type`: a string for text-like types (text, short_text, url, email, money, time, datetime), a number for `number`, an ISO 8601 date string for `date`, a boolean for `boolean`, the selected option's key (a string) for… */
		value?:
			| (
					| string
					| number
					| boolean
					| Array<
							| string
							| {
									type?: string | null;
									id?: string | null;
							  }
					  >
					| {
							type?: string | null;
							id?: string | null;
					  }
			  )
			| null;
		/** The date that this value was last updated. */
		updated_at?: string | null;
		/** The most recent recorded write to this value on this media, with who made it and through which surface. Null when no write has been recorded; system-initiated writes (e.g. default-value backfills) are not recorded. */
		last_write?: {
			/** When the write happened. */
			at?: string | null;
			/** The surface the write came through. */
			source?: string | null;
			/** The contact who made the write, or null when the write had no acting contact. */
			actor?: {
				type?: string | null;
				/** The contact's hashed id. */
				id?: string | null;
				/** The contact's display name. */
				name?: string | null;
			} | null;
		} | null;
	}>;
	'customMetadataFieldValues.set':
		| {
				/** The field definition's immutable identifier. Use this (not the label) to address the field this value belongs to. */
				key?: string | null;
				/** The field definition's data type, which determines the shape of `value`. */
				field_type?: string | null;
				/** The resolved, typed value for this field on this media. The type follows `field_type`: a string for text-like types (text, short_text, url, email, money, time, datetime), a number for `number`, an ISO 8601 date string for `date`, a boolean for `boolean`, the selected option's key (a string) for… */
				value?:
					| (
							| string
							| number
							| boolean
							| Array<
									| string
									| {
											type?: string | null;
											id?: string | null;
									  }
							  >
							| {
									type?: string | null;
									id?: string | null;
							  }
					  )
					| null;
				/** The date that this value was last updated. */
				updated_at?: string | null;
				/** The most recent recorded write to this value on this media, with who made it and through which surface. Null when no write has been recorded; system-initiated writes (e.g. default-value backfills) are not recorded. */
				last_write?: {
					/** When the write happened. */
					at?: string | null;
					/** The surface the write came through. */
					source?: string | null;
					/** The contact who made the write, or null when the write had no acting contact. */
					actor?: {
						type?: string | null;
						/** The contact's hashed id. */
						id?: string | null;
						/** The contact's display name. */
						name?: string | null;
					} | null;
				} | null;
		  }
		| {
				/** Wistia accepted the call; it answered with no body. */ success: true;
		  };
	'customizations.create': {
		/** The color of the video player. */
		playerColor?: string | null;
		stillUrl?: string | null;
		/** Whether the video should auto play or not. */
		autoPlay?: string | null;
		bpbTime?: string | null;
		controlsVisibleOnLoad?: string | null;
		/** Behavior of the video at the end. */
		endVideoBehavior?: string | null;
		fullscreenButton?: string | null;
		branding?: string | null;
		playbar?: string | null;
		/** Indicates if the play button is visible. */
		playButton?: string | null;
		settingsControl?: string | null;
		showCustomerLogo?: string | null;
		qualityControl?: string | null;
		playbackRateControl?: string | null;
		smallPlayButton?: string | null;
		spherical?: string | null;
		volumeControl?: string | null;
		copyLinkAndThumbnailEnabled?: string | null;
		doNotTrack?: string | null;
		email?: string | null;
		fitStrategy?: string | null;
		fullscreenOnRotateToLandscape?: string | null;
		muted?: string | null;
		playlistLinks?: string | null;
		playlistLoop?: string | null;
		playsinline?: string | null;
		playPauseNotifier?: string | null;
		playSuspendedOffScreen?: string | null;
		preload?: string | null;
		qualityMax?: string | null;
		qualityMin?: string | null;
		resumable?: string | null;
		seo?: string | null;
		silentAutoPlay?: string | null;
		time?: string | null;
		thumbnailAltText?: string | null;
		videoFoam?: string | null;
		volume?: string | null;
		wmode?: string | null;
		/** String representation of whether the key moments feature is enabled. */
		keyMoments?: string | null;
		/** Container for player plugin configurations. Plugin keys are extensible and not strictly validated; the documented sub-objects represent the most common plugins. */
		plugin?: {
			passwordProtectedVideo?: {
				on?: string | null;
				src?: string | null;
				challenge?: string | null;
				async?: string | null;
			} | null;
			videoThumbnail?: {
				clickToPlayButton?: string | null;
			} | null;
			'socialbar-v1'?: {
				buttons?: string | null;
				showTweetCount?: string | null;
				tweetText?: string | null;
				height?: string | null;
			} | null;
			chapters?: {
				visibleOnLoad?: string | null;
				chapterList?: Array<{
					id?: string | null;
					title?: string | null;
					time?: string | null;
					deleted?: string | null;
				}> | null;
				on?: string | null;
			} | null;
			/** Adds a Call To Action to your Video (response format) */
			'postRoll-v1'?: {
				/** String representation of whether the video can be rewatched. */
				rewatch?: string | null;
				/** The URL of the text to be displayed. */
				text?: string | null;
				/** The URL of the link to be displayed. */
				link?: string | null;
				/** The time when the post-roll should be displayed as a string. */
				time?: string | null;
				/** String representation of whether the post-roll will automatically adjust its size. */
				autoSize?: string | null;
				style?: {
					/** The background color of the post-roll. */
					backgroundColor?: string | null;
				} | null;
				/** The type of call-to-action to be displayed. */
				ctaType?: string | null;
				/** String representation of whether the post-roll is enabled. */
				on?: string | null;
				/** The key used for tracking conversion opportunities. */
				conversionOpportunityKey?: string | null;
			} | null;
			/** Captions plugin configuration (response format) */
			'captions-v1'?: {
				/** String representation of whether the captions plugin is enabled ("true" or "false"). */
				on?: string | null;
				/** String representation of whether captions are turned on by default ("true" or "false"). */
				onByDefault?: string | null;
			} | null;
		} | null;
		private?: {
			password_protect_on?: string | null;
			show_comments?: string | null;
		} | null;
		encrypted?: {
			password_protect_password?: string | null;
		} | null;
	};
	'customizations.deleteAll': {
		/** Wistia accepted the call; it answered with no body. */
		success: true;
	};
	'customizations.getAccess': {
		private?: {
			password_protect_on?: string | null;
		} | null;
		encrypted?: {
			password_protect_password?: string | null;
		} | null;
		plugin?: {
			passwordProtectedVideo?: {
				on?: string | null;
				challenge?: string | null;
				src?: string | null;
				async?: string | null;
			} | null;
		} | null;
	};
	'customizations.getAccessibility': {
		captionsBackgroundColor?: string | null;
		captionsBorderRadius?: string | null;
		captionsTextColor?: string | null;
		captionsTextSize?: string | null;
		captionsFontFamily?: string | null;
		transcriptEnabled?: string | null;
		showTranscriptSpeakers?: string | null;
		audioDescriptionControl?: string | null;
		plugin?: {
			captions?: {
				on?: string | null;
				onByDefault?: string | null;
			} | null;
			'captions-v1'?: {
				on?: string | null;
				onByDefault?: string | null;
			} | null;
			extendedAudioDescription?: {
				on?: string | null;
			} | null;
		} | null;
	};
	'customizations.getAppearance': {
		playerColor?: string | null;
		playerColorGradient?: {
			on?: string | null;
			colors?: Array<Array<WistiaJsonValue>> | null;
		} | null;
		roundedPlayer?: string | null;
		opaqueControls?: string | null;
		contrastIcons?: string | null;
		branding?: string | null;
		showCustomerLogo?: string | null;
		customerLogoImageUrl?: string | null;
		customerLogoTargetUrl?: string | null;
		customerLogoPlacement?: string | null;
		customerLogoSizePercent?: string | null;
	};
	'customizations.getEngagement': {
		plugin?: {
			'postRoll-v1'?: {
				rewatch?: string | null;
				text?: string | null;
				link?: string | null;
				time?: string | null;
				autoSize?: string | null;
				style?: {
					backgroundColor?: string | null;
				} | null;
				ctaType?: string | null;
				on?: string | null;
				conversionOpportunityKey?: string | null;
			} | null;
			'midrollLink-v1'?: {
				on?: string | null;
				links?: Array<{
					text?: string | null;
					url?: string | null;
					time?: string | null;
					duration?: string | null;
					conversionOpportunityKey?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'customizations.getLeadCapture': {
		plugin?: {
			'requireEmail-v1'?: {
				on?: string | null;
			} | null;
			form?: {
				on?: string | null;
			} | null;
			hubspotForm?: {
				on?: string | null;
			} | null;
			marketoForm?: {
				on?: string | null;
			} | null;
			pardotForm?: {
				on?: string | null;
			} | null;
		} | null;
	};
	'customizations.getPlayback': {
		autoPlay?: string | null;
		silentAutoPlay?: string | null;
		muted?: string | null;
		volume?: string | null;
		controlsVisibleOnLoad?: string | null;
		playButton?: string | null;
		smallPlayButton?: string | null;
		playbar?: string | null;
		volumeControl?: string | null;
		fullscreenButton?: string | null;
		settingsControl?: string | null;
		playbackRateControl?: string | null;
		qualityControl?: string | null;
		qualityMin?: string | null;
		qualityMax?: string | null;
		videoQuality?: string | null;
		hls?: string | null;
		endVideoBehavior?: string | null;
		playsinline?: string | null;
		playlistLoop?: string | null;
		playlistLinks?: string | null;
		playPauseNotifier?: string | null;
		playSuspendedOffScreen?: string | null;
		resumable?: string | null;
		preload?: string | null;
		time?: string | null;
		keyMoments?: string | null;
		fullscreenOnRotateToLandscape?: string | null;
		fakeFullScreen?: string | null;
		/** Either a string (e.g. "true") when set as a boolean, or an object with string-valued min/max width/height when set as a responsive-size config. */
		videoFoam?:
			| (
					| string
					| {
							minWidth?: string | null;
							maxWidth?: string | null;
							minHeight?: string | null;
							maxHeight?: string | null;
					  }
			  )
			| null;
		wmode?: string | null;
		bpbTime?: string | null;
		spherical?: string | null;
		clickForSound?:
			| (
					| string
					| {
							showText?: string | null;
					  }
			  )
			| null;
		seo?: string | null;
		doNotTrack?: string | null;
		copyLinkAndThumbnailEnabled?: string | null;
		email?: string | null;
		googleAnalytics?: string | null;
	};
	'customizations.getRelatedMedia': {
		plugin?: {
			relatedMedia?: {
				on?: string | null;
				hashedIdList?: Array<string> | null;
				shouldShowOnPause?: string | null;
				shouldShowOnEnd?: string | null;
				mediaLabelText?: string | null;
				watchButtonText?: string | null;
			} | null;
		} | null;
	};
	'customizations.getSharing': {
		plugin?: {
			share?: {
				on?: string | null;
				channels?: Array<string> | null;
				tweetText?: string | null;
				downloadType?: string | null;
				overrideUrl?: string | null;
				pageUrl?: string | null;
				pageTitle?: string | null;
				conversionOpportunityKey?: string | null;
			} | null;
		} | null;
	};
	'customizations.getThumbnail': {
		stillUrl?: string | null;
		thumbnailAltText?: string | null;
		fitStrategy?: string | null;
		unalteredStillImageAsset?:
			| (
					| string
					| {
							url?: string | null;
							width?: string | null;
							height?: string | null;
					  }
			  )
			| null;
		plugin?: {
			videoThumbnail?: {
				clickToPlayButton?: string | null;
				clickForSound?:
					| (
							| string
							| {
									on?: string | null;
									showText?: string | null;
							  }
					  )
					| null;
				hashedId?: string | null;
				trimStart?: string | null;
				trimEnd?: string | null;
				priorityMode?: string | null;
			} | null;
			'thumbnailTextOverlay-v2'?: {
				on?: string | null;
				text?: string | null;
			} | null;
		} | null;
	};
	'customizations.list': {
		/** The color of the video player. */
		playerColor?: string | null;
		stillUrl?: string | null;
		/** Whether the video should auto play or not. */
		autoPlay?: string | null;
		bpbTime?: string | null;
		controlsVisibleOnLoad?: string | null;
		/** Behavior of the video at the end. */
		endVideoBehavior?: string | null;
		fullscreenButton?: string | null;
		branding?: string | null;
		playbar?: string | null;
		/** Indicates if the play button is visible. */
		playButton?: string | null;
		settingsControl?: string | null;
		showCustomerLogo?: string | null;
		qualityControl?: string | null;
		playbackRateControl?: string | null;
		smallPlayButton?: string | null;
		spherical?: string | null;
		volumeControl?: string | null;
		copyLinkAndThumbnailEnabled?: string | null;
		doNotTrack?: string | null;
		email?: string | null;
		fitStrategy?: string | null;
		fullscreenOnRotateToLandscape?: string | null;
		muted?: string | null;
		playlistLinks?: string | null;
		playlistLoop?: string | null;
		playsinline?: string | null;
		playPauseNotifier?: string | null;
		playSuspendedOffScreen?: string | null;
		preload?: string | null;
		qualityMax?: string | null;
		qualityMin?: string | null;
		resumable?: string | null;
		seo?: string | null;
		silentAutoPlay?: string | null;
		time?: string | null;
		thumbnailAltText?: string | null;
		videoFoam?: string | null;
		volume?: string | null;
		wmode?: string | null;
		/** String representation of whether the key moments feature is enabled. */
		keyMoments?: string | null;
		/** Container for player plugin configurations. Plugin keys are extensible and not strictly validated; the documented sub-objects represent the most common plugins. */
		plugin?: {
			passwordProtectedVideo?: {
				on?: string | null;
				src?: string | null;
				challenge?: string | null;
				async?: string | null;
			} | null;
			videoThumbnail?: {
				clickToPlayButton?: string | null;
			} | null;
			'socialbar-v1'?: {
				buttons?: string | null;
				showTweetCount?: string | null;
				tweetText?: string | null;
				height?: string | null;
			} | null;
			chapters?: {
				visibleOnLoad?: string | null;
				chapterList?: Array<{
					id?: string | null;
					title?: string | null;
					time?: string | null;
					deleted?: string | null;
				}> | null;
				on?: string | null;
			} | null;
			/** Adds a Call To Action to your Video (response format) */
			'postRoll-v1'?: {
				/** String representation of whether the video can be rewatched. */
				rewatch?: string | null;
				/** The URL of the text to be displayed. */
				text?: string | null;
				/** The URL of the link to be displayed. */
				link?: string | null;
				/** The time when the post-roll should be displayed as a string. */
				time?: string | null;
				/** String representation of whether the post-roll will automatically adjust its size. */
				autoSize?: string | null;
				style?: {
					/** The background color of the post-roll. */
					backgroundColor?: string | null;
				} | null;
				/** The type of call-to-action to be displayed. */
				ctaType?: string | null;
				/** String representation of whether the post-roll is enabled. */
				on?: string | null;
				/** The key used for tracking conversion opportunities. */
				conversionOpportunityKey?: string | null;
			} | null;
			/** Captions plugin configuration (response format) */
			'captions-v1'?: {
				/** String representation of whether the captions plugin is enabled ("true" or "false"). */
				on?: string | null;
				/** String representation of whether captions are turned on by default ("true" or "false"). */
				onByDefault?: string | null;
			} | null;
		} | null;
		private?: {
			password_protect_on?: string | null;
			show_comments?: string | null;
		} | null;
		encrypted?: {
			password_protect_password?: string | null;
		} | null;
	};
	'customizations.listChapters': {
		plugin?: {
			chapters?: {
				on?: string | null;
				visibleOnLoad?: string | null;
				chapterList?: Array<{
					id?: string | null;
					title?: string | null;
					time?: string | null;
					deleted?: string | null;
				}> | null;
			} | null;
			audioChapters?: {
				on?: string | null;
				visibleOnLoad?: string | null;
				chapterList?: Array<{
					id?: string | null;
					title?: string | null;
					time?: string | null;
					deleted?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'customizations.update': {
		/** The color of the video player. */
		playerColor?: string | null;
		stillUrl?: string | null;
		/** Whether the video should auto play or not. */
		autoPlay?: string | null;
		bpbTime?: string | null;
		controlsVisibleOnLoad?: string | null;
		/** Behavior of the video at the end. */
		endVideoBehavior?: string | null;
		fullscreenButton?: string | null;
		branding?: string | null;
		playbar?: string | null;
		/** Indicates if the play button is visible. */
		playButton?: string | null;
		settingsControl?: string | null;
		showCustomerLogo?: string | null;
		qualityControl?: string | null;
		playbackRateControl?: string | null;
		smallPlayButton?: string | null;
		spherical?: string | null;
		volumeControl?: string | null;
		copyLinkAndThumbnailEnabled?: string | null;
		doNotTrack?: string | null;
		email?: string | null;
		fitStrategy?: string | null;
		fullscreenOnRotateToLandscape?: string | null;
		muted?: string | null;
		playlistLinks?: string | null;
		playlistLoop?: string | null;
		playsinline?: string | null;
		playPauseNotifier?: string | null;
		playSuspendedOffScreen?: string | null;
		preload?: string | null;
		qualityMax?: string | null;
		qualityMin?: string | null;
		resumable?: string | null;
		seo?: string | null;
		silentAutoPlay?: string | null;
		time?: string | null;
		thumbnailAltText?: string | null;
		videoFoam?: string | null;
		volume?: string | null;
		wmode?: string | null;
		/** String representation of whether the key moments feature is enabled. */
		keyMoments?: string | null;
		/** Container for player plugin configurations. Plugin keys are extensible and not strictly validated; the documented sub-objects represent the most common plugins. */
		plugin?: {
			passwordProtectedVideo?: {
				on?: string | null;
				src?: string | null;
				challenge?: string | null;
				async?: string | null;
			} | null;
			videoThumbnail?: {
				clickToPlayButton?: string | null;
			} | null;
			'socialbar-v1'?: {
				buttons?: string | null;
				showTweetCount?: string | null;
				tweetText?: string | null;
				height?: string | null;
			} | null;
			chapters?: {
				visibleOnLoad?: string | null;
				chapterList?: Array<{
					id?: string | null;
					title?: string | null;
					time?: string | null;
					deleted?: string | null;
				}> | null;
				on?: string | null;
			} | null;
			/** Adds a Call To Action to your Video (response format) */
			'postRoll-v1'?: {
				/** String representation of whether the video can be rewatched. */
				rewatch?: string | null;
				/** The URL of the text to be displayed. */
				text?: string | null;
				/** The URL of the link to be displayed. */
				link?: string | null;
				/** The time when the post-roll should be displayed as a string. */
				time?: string | null;
				/** String representation of whether the post-roll will automatically adjust its size. */
				autoSize?: string | null;
				style?: {
					/** The background color of the post-roll. */
					backgroundColor?: string | null;
				} | null;
				/** The type of call-to-action to be displayed. */
				ctaType?: string | null;
				/** String representation of whether the post-roll is enabled. */
				on?: string | null;
				/** The key used for tracking conversion opportunities. */
				conversionOpportunityKey?: string | null;
			} | null;
			/** Captions plugin configuration (response format) */
			'captions-v1'?: {
				/** String representation of whether the captions plugin is enabled ("true" or "false"). */
				on?: string | null;
				/** String representation of whether captions are turned on by default ("true" or "false"). */
				onByDefault?: string | null;
			} | null;
		} | null;
		private?: {
			password_protect_on?: string | null;
			show_comments?: string | null;
		} | null;
		encrypted?: {
			password_protect_password?: string | null;
		} | null;
	};
	'customizations.updateAccess': {
		private?: {
			password_protect_on?: string | null;
		} | null;
		encrypted?: {
			password_protect_password?: string | null;
		} | null;
		plugin?: {
			passwordProtectedVideo?: {
				on?: string | null;
				challenge?: string | null;
				src?: string | null;
				async?: string | null;
			} | null;
		} | null;
	};
	'customizations.updateAccessibility': {
		captionsBackgroundColor?: string | null;
		captionsBorderRadius?: string | null;
		captionsTextColor?: string | null;
		captionsTextSize?: string | null;
		captionsFontFamily?: string | null;
		transcriptEnabled?: string | null;
		showTranscriptSpeakers?: string | null;
		audioDescriptionControl?: string | null;
		plugin?: {
			captions?: {
				on?: string | null;
				onByDefault?: string | null;
			} | null;
			'captions-v1'?: {
				on?: string | null;
				onByDefault?: string | null;
			} | null;
			extendedAudioDescription?: {
				on?: string | null;
			} | null;
		} | null;
	};
	'customizations.updateAppearance': {
		playerColor?: string | null;
		playerColorGradient?: {
			on?: string | null;
			colors?: Array<Array<WistiaJsonValue>> | null;
		} | null;
		roundedPlayer?: string | null;
		opaqueControls?: string | null;
		contrastIcons?: string | null;
		branding?: string | null;
		showCustomerLogo?: string | null;
		customerLogoImageUrl?: string | null;
		customerLogoTargetUrl?: string | null;
		customerLogoPlacement?: string | null;
		customerLogoSizePercent?: string | null;
	};
	'customizations.updateChapters': {
		plugin?: {
			chapters?: {
				on?: string | null;
				visibleOnLoad?: string | null;
				chapterList?: Array<{
					id?: string | null;
					title?: string | null;
					time?: string | null;
					deleted?: string | null;
				}> | null;
			} | null;
			audioChapters?: {
				on?: string | null;
				visibleOnLoad?: string | null;
				chapterList?: Array<{
					id?: string | null;
					title?: string | null;
					time?: string | null;
					deleted?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'customizations.updateEngagement': {
		plugin?: {
			'postRoll-v1'?: {
				rewatch?: string | null;
				text?: string | null;
				link?: string | null;
				time?: string | null;
				autoSize?: string | null;
				style?: {
					backgroundColor?: string | null;
				} | null;
				ctaType?: string | null;
				on?: string | null;
				conversionOpportunityKey?: string | null;
			} | null;
			'midrollLink-v1'?: {
				on?: string | null;
				links?: Array<{
					text?: string | null;
					url?: string | null;
					time?: string | null;
					duration?: string | null;
					conversionOpportunityKey?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'customizations.updateLeadCapture': {
		plugin?: {
			'requireEmail-v1'?: {
				on?: string | null;
			} | null;
			form?: {
				on?: string | null;
			} | null;
			hubspotForm?: {
				on?: string | null;
			} | null;
			marketoForm?: {
				on?: string | null;
			} | null;
			pardotForm?: {
				on?: string | null;
			} | null;
		} | null;
	};
	'customizations.updatePlayback': {
		autoPlay?: string | null;
		silentAutoPlay?: string | null;
		muted?: string | null;
		volume?: string | null;
		controlsVisibleOnLoad?: string | null;
		playButton?: string | null;
		smallPlayButton?: string | null;
		playbar?: string | null;
		volumeControl?: string | null;
		fullscreenButton?: string | null;
		settingsControl?: string | null;
		playbackRateControl?: string | null;
		qualityControl?: string | null;
		qualityMin?: string | null;
		qualityMax?: string | null;
		videoQuality?: string | null;
		hls?: string | null;
		endVideoBehavior?: string | null;
		playsinline?: string | null;
		playlistLoop?: string | null;
		playlistLinks?: string | null;
		playPauseNotifier?: string | null;
		playSuspendedOffScreen?: string | null;
		resumable?: string | null;
		preload?: string | null;
		time?: string | null;
		keyMoments?: string | null;
		fullscreenOnRotateToLandscape?: string | null;
		fakeFullScreen?: string | null;
		/** Either a string (e.g. "true") when set as a boolean, or an object with string-valued min/max width/height when set as a responsive-size config. */
		videoFoam?:
			| (
					| string
					| {
							minWidth?: string | null;
							maxWidth?: string | null;
							minHeight?: string | null;
							maxHeight?: string | null;
					  }
			  )
			| null;
		wmode?: string | null;
		bpbTime?: string | null;
		spherical?: string | null;
		clickForSound?:
			| (
					| string
					| {
							showText?: string | null;
					  }
			  )
			| null;
		seo?: string | null;
		doNotTrack?: string | null;
		copyLinkAndThumbnailEnabled?: string | null;
		email?: string | null;
		googleAnalytics?: string | null;
	};
	'customizations.updateRelatedMedia': {
		plugin?: {
			relatedMedia?: {
				on?: string | null;
				hashedIdList?: Array<string> | null;
				shouldShowOnPause?: string | null;
				shouldShowOnEnd?: string | null;
				mediaLabelText?: string | null;
				watchButtonText?: string | null;
			} | null;
		} | null;
	};
	'customizations.updateSharing': {
		plugin?: {
			share?: {
				on?: string | null;
				channels?: Array<string> | null;
				tweetText?: string | null;
				downloadType?: string | null;
				overrideUrl?: string | null;
				pageUrl?: string | null;
				pageTitle?: string | null;
				conversionOpportunityKey?: string | null;
			} | null;
		} | null;
	};
	'customizations.updateThumbnail': {
		stillUrl?: string | null;
		thumbnailAltText?: string | null;
		fitStrategy?: string | null;
		unalteredStillImageAsset?:
			| (
					| string
					| {
							url?: string | null;
							width?: string | null;
							height?: string | null;
					  }
			  )
			| null;
		plugin?: {
			videoThumbnail?: {
				clickToPlayButton?: string | null;
				clickForSound?:
					| (
							| string
							| {
									on?: string | null;
									showText?: string | null;
							  }
					  )
					| null;
				hashedId?: string | null;
				trimStart?: string | null;
				trimEnd?: string | null;
				priorityMode?: string | null;
			} | null;
			'thumbnailTextOverlay-v2'?: {
				on?: string | null;
				text?: string | null;
			} | null;
		} | null;
	};
	'deletedMedia.list': Array<{
		/** A unique alphanumeric identifier for this media. */
		hashed_id?: string | null;
		/** The media display name. */
		name?: string | null;
		/** The type of media (e.g. Video, Audio). */
		type?: string | null;
		/** The length of the media in seconds. */
		duration?: number | null;
		/** When the media was deleted, in ISO 8601 format. */
		deleted_at?: string | null;
		/** The deadline after which this media is permanently purged and can no longer be restored (deleted_at plus the account's restore window). */
		restore_expires_at?: string | null;
		/** The folder the media will return to if restored without an explicit target. Null if the original folder was also deleted. */
		folder?: {
			hashed_id?: string | null;
			name?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'deletedMedia.restore': {
		message?: string | null;
		background_job_status?: {
			id?: number | null;
			hashed_id?: string | null;
			status?: string | null;
		} | null;
	};
	'expiringAccessTokens.create': {
		/** A token which authorizes requests to Wistia with the scopes and authorizations it was created with. */
		token?: string | null;
	};
	'extendedAudioDescriptions.deleteMedia': {
		id?: string | null;
		ietf_language_tag?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		media?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		provided_media_file?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		contact?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'extendedAudioDescriptions.getMedia': {
		id?: string | null;
		ietf_language_tag?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		media?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		provided_media_file?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		contact?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	} & {
		/** Download links for the audio description files. */
		assets?: {
			/** URL to download the MP3 audio file. */
			mp3_url?: string | null;
			/** The WebVTT file contents with cue timings relative to the original video. Start and end times show when the text is relative to the scene */
			webvtt?: string | null;
			/** The extended WebVTT file contents with timings that include pause durations. Start and end times correspond to when an audio description starts and ends. During this time the video will be paused. */
			webvtt_extended?: string | null;
		} | null;
	};
	'extendedAudioDescriptions.getOrderStatus': {
		request?: {
			/** The hashed ID of the request. Use it to poll the status endpoint. */
			id?: string | null;
			/** The current status of the request. */
			request_status?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** IETF language tag the audio description was requested in (e.g. `eng`, `es-419`). */
			ietf_language_tag?: string | null;
			media?: {
				/** A unique alphanumeric identifier for the record. */
				id?: string | null;
				/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
				index_url?: string | null;
				/** A URL that can be used to fetch this record. */
				url?: string | null;
			} | null;
			/** Link to the resulting media extended audio description. Null while the request is in progress. */
			media_extended_audio_description?: {
				/** A unique alphanumeric identifier for the record. */
				id?: string | null;
				/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
				index_url?: string | null;
				/** A URL that can be used to fetch this record. */
				url?: string | null;
			} | null;
		} | null;
	};
	'extendedAudioDescriptions.listMedia': Array<{
		id?: string | null;
		ietf_language_tag?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		media?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		provided_media_file?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		contact?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'extendedAudioDescriptions.order': {
		/** Message confirming that the extended audio description has been requested. */
		message?: string | null;
		request?: {
			/** The hashed ID of the request. Use it to poll the status endpoint. */
			id?: string | null;
			/** The current status of the request. */
			request_status?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** IETF language tag the audio description was requested in (e.g. `eng`, `es-419`). */
			ietf_language_tag?: string | null;
			media?: {
				/** A unique alphanumeric identifier for the record. */
				id?: string | null;
				/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
				index_url?: string | null;
				/** A URL that can be used to fetch this record. */
				url?: string | null;
			} | null;
			/** Link to the resulting media extended audio description. Null while the request is in progress. */
			media_extended_audio_description?: {
				/** A unique alphanumeric identifier for the record. */
				id?: string | null;
				/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
				index_url?: string | null;
				/** A URL that can be used to fetch this record. */
				url?: string | null;
			} | null;
		} | null;
		/** The credits held for the audio description, deducted when it completes. Null when the audio description is not paid for with credits. Decimal amounts are returned as strings. */
		expected_billed_credits?: string | null;
	};
	'folderSharings.create': {
		/** The URL of the folder that was shared. */
		project?: string | null;
		/** A sharing is an object that links either a contact or a contact group to a folder, including information about the contacts' permissions to that folder. */
		sharing?: {
			id?: number | null;
			is_admin?: boolean | null;
			can_share?: boolean | null;
			can_download?: boolean | null;
			can_upload?: boolean | null;
			share?: {
				id?: number | null;
				name?: string | null;
				type?: string | null;
				email?: string | null;
			} | null;
			folder?: {
				id?: number | null;
				name?: string | null;
			} | null;
			/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
			cursor?: string | null;
		} | null;
	};
	'folderSharings.delete': {
		id?: number | null;
		is_admin?: boolean | null;
		can_share?: boolean | null;
		can_download?: boolean | null;
		can_upload?: boolean | null;
		share?: {
			id?: number | null;
			name?: string | null;
			type?: string | null;
			email?: string | null;
		} | null;
		folder?: {
			id?: number | null;
			name?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'folderSharings.get': {
		id?: number | null;
		is_admin?: boolean | null;
		can_share?: boolean | null;
		can_download?: boolean | null;
		can_upload?: boolean | null;
		share?: {
			id?: number | null;
			name?: string | null;
			type?: string | null;
			email?: string | null;
		} | null;
		folder?: {
			id?: number | null;
			name?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'folderSharings.list': Array<{
		id?: number | null;
		is_admin?: boolean | null;
		can_share?: boolean | null;
		can_download?: boolean | null;
		can_upload?: boolean | null;
		share?: {
			id?: number | null;
			name?: string | null;
			type?: string | null;
			email?: string | null;
		} | null;
		folder?: {
			id?: number | null;
			name?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'folderSharings.update': {
		id?: number | null;
		is_admin?: boolean | null;
		can_share?: boolean | null;
		can_download?: boolean | null;
		can_upload?: boolean | null;
		share?: {
			id?: number | null;
			name?: string | null;
			type?: string | null;
			email?: string | null;
		} | null;
		folder?: {
			id?: number | null;
			name?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'folders.copy': {
		/** The ID of the background job that's been queued for the request. */
		id?: number | null;
		/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
		hashed_id?: string | null;
		/** The status of the background job that's been queued for the request. */
		status?: string | null;
	};
	'folders.create': {
		/** A unique numeric identifier for the folder within the system. */
		id?: number | null;
		/** The folder’s display name. */
		name?: string | null;
		/** The folder’s description. */
		description?: string | null;
		/** The number of different medias that have been uploaded to the folder. */
		media_count?: number | null;
		/** A link to where you can fetch the medias for this folder. */
		medias?: {
			/** A URL for fetching all child records of the parent record. */
			url?: string | null;
		} | null;
		/** The date that the folder was originally created. */
		created?: string | null;
		/** The date that the folder was last updated. */
		updated?: string | null;
		/** A private hashed id, uniquely identifying the folder within the system. */
		hashed_id?: string | null;
		/** A boolean indicating whether the folder is available for public (anonymous) viewing. */
		public?: boolean | null;
		/** If the folder is public, this field contains a string representing the ID used for referencing the folder in public URLs. */
		public_id?: string | null;
		anonymous_can_upload?: boolean | null;
		anonymous_can_download?: boolean | null;
		/** Indicates the folder's access scope, relative to the requesting user. One of: - `library`: a library the requester owns. Libraries can still be shared with specific contacts or contact groups; the only restriction is that they cannot be shared with the whole account. - `shared`: a folder the… */
		kind?: string | null;
		/** Whether this folder is someone's personal library ("My Library"). Unlike `kind`, this is a property of the folder itself and does not depend on who is requesting — it is `true` for a personal library even when that library has been shared with you (where `kind` would read `shared`). Use this,… */
		personal_library?: boolean | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'folders.delete': {
		/** A unique numeric identifier for the folder within the system. */
		id?: number | null;
		/** The folder’s display name. */
		name?: string | null;
		/** The folder’s description. */
		description?: string | null;
		/** The number of different medias that have been uploaded to the folder. */
		media_count?: number | null;
		/** A link to where you can fetch the medias for this folder. */
		medias?: {
			/** A URL for fetching all child records of the parent record. */
			url?: string | null;
		} | null;
		/** The date that the folder was originally created. */
		created?: string | null;
		/** The date that the folder was last updated. */
		updated?: string | null;
		/** A private hashed id, uniquely identifying the folder within the system. */
		hashed_id?: string | null;
		/** A boolean indicating whether the folder is available for public (anonymous) viewing. */
		public?: boolean | null;
		/** If the folder is public, this field contains a string representing the ID used for referencing the folder in public URLs. */
		public_id?: string | null;
		anonymous_can_upload?: boolean | null;
		anonymous_can_download?: boolean | null;
		/** Indicates the folder's access scope, relative to the requesting user. One of: - `library`: a library the requester owns. Libraries can still be shared with specific contacts or contact groups; the only restriction is that they cannot be shared with the whole account. - `shared`: a folder the… */
		kind?: string | null;
		/** Whether this folder is someone's personal library ("My Library"). Unlike `kind`, this is a property of the folder itself and does not depend on who is requesting — it is `true` for a personal library even when that library has been shared with you (where `kind` would read `shared`). Use this,… */
		personal_library?: boolean | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'folders.get': {
		/** A unique numeric identifier for the folder within the system. */
		id?: number | null;
		/** The folder’s display name. */
		name?: string | null;
		/** The folder’s description. */
		description?: string | null;
		/** The number of different medias that have been uploaded to the folder. */
		media_count?: number | null;
		/** A link to where you can fetch the medias for this folder. */
		medias?: {
			/** A URL for fetching all child records of the parent record. */
			url?: string | null;
		} | null;
		/** The date that the folder was originally created. */
		created?: string | null;
		/** The date that the folder was last updated. */
		updated?: string | null;
		/** A private hashed id, uniquely identifying the folder within the system. */
		hashed_id?: string | null;
		/** A boolean indicating whether the folder is available for public (anonymous) viewing. */
		public?: boolean | null;
		/** If the folder is public, this field contains a string representing the ID used for referencing the folder in public URLs. */
		public_id?: string | null;
		anonymous_can_upload?: boolean | null;
		anonymous_can_download?: boolean | null;
		/** Indicates the folder's access scope, relative to the requesting user. One of: - `library`: a library the requester owns. Libraries can still be shared with specific contacts or contact groups; the only restriction is that they cannot be shared with the whole account. - `shared`: a folder the… */
		kind?: string | null;
		/** Whether this folder is someone's personal library ("My Library"). Unlike `kind`, this is a property of the folder itself and does not depend on who is requesting — it is `true` for a personal library even when that library has been shared with you (where `kind` would read `shared`). Use this,… */
		personal_library?: boolean | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'folders.list': Array<{
		/** A unique numeric identifier for the folder within the system. */
		id?: number | null;
		/** The folder’s display name. */
		name?: string | null;
		/** The folder’s description. */
		description?: string | null;
		/** The number of different medias that have been uploaded to the folder. */
		media_count?: number | null;
		/** A link to where you can fetch the medias for this folder. */
		medias?: {
			/** A URL for fetching all child records of the parent record. */
			url?: string | null;
		} | null;
		/** The date that the folder was originally created. */
		created?: string | null;
		/** The date that the folder was last updated. */
		updated?: string | null;
		/** A private hashed id, uniquely identifying the folder within the system. */
		hashed_id?: string | null;
		/** A boolean indicating whether the folder is available for public (anonymous) viewing. */
		public?: boolean | null;
		/** If the folder is public, this field contains a string representing the ID used for referencing the folder in public URLs. */
		public_id?: string | null;
		anonymous_can_upload?: boolean | null;
		anonymous_can_download?: boolean | null;
		/** Indicates the folder's access scope, relative to the requesting user. One of: - `library`: a library the requester owns. Libraries can still be shared with specific contacts or contact groups; the only restriction is that they cannot be shared with the whole account. - `shared`: a folder the… */
		kind?: string | null;
		/** Whether this folder is someone's personal library ("My Library"). Unlike `kind`, this is a property of the folder itself and does not depend on who is requesting — it is `true` for a personal library even when that library has been shared with you (where `kind` would read `shared`). Use this,… */
		personal_library?: boolean | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'folders.update': {
		/** A unique numeric identifier for the folder within the system. */
		id?: number | null;
		/** The folder’s display name. */
		name?: string | null;
		/** The folder’s description. */
		description?: string | null;
		/** The number of different medias that have been uploaded to the folder. */
		media_count?: number | null;
		/** A link to where you can fetch the medias for this folder. */
		medias?: {
			/** A URL for fetching all child records of the parent record. */
			url?: string | null;
		} | null;
		/** The date that the folder was originally created. */
		created?: string | null;
		/** The date that the folder was last updated. */
		updated?: string | null;
		/** A private hashed id, uniquely identifying the folder within the system. */
		hashed_id?: string | null;
		/** A boolean indicating whether the folder is available for public (anonymous) viewing. */
		public?: boolean | null;
		/** If the folder is public, this field contains a string representing the ID used for referencing the folder in public URLs. */
		public_id?: string | null;
		anonymous_can_upload?: boolean | null;
		anonymous_can_download?: boolean | null;
		/** Indicates the folder's access scope, relative to the requesting user. One of: - `library`: a library the requester owns. Libraries can still be shared with specific contacts or contact groups; the only restriction is that they cannot be shared with the whole account. - `shared`: a folder the… */
		kind?: string | null;
		/** Whether this folder is someone's personal library ("My Library"). Unlike `kind`, this is a property of the folder itself and does not depend on who is requesting — it is `true` for a personal library even when that library has been shared with you (where `kind` would read `shared`). Use this,… */
		personal_library?: boolean | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'localizations.create': {
		/** A unique alphanumeric identifier for this localization. */
		hashed_id?: string | null;
		/** A 3-character language code as specified by IETF. */
		language_code?: string | null;
		/** A 2-character language code as specified by ISO-639–2. */
		iso639_2_language_code?: string | null;
		/** The name of the language in English. */
		language_name?: string | null;
		/** The name of the language in the language of the localization. */
		native_language_name?: string | null;
		/** The date when the localization was created. */
		created_at?: string | null;
		/** The date when the localization was last updated. */
		updated_at?: string | null;
		/** The date when the localization was requested. */
		requested_at?: string | null;
		/** The date when the localization was enabled. */
		enabled_at?: string | null;
		/** Whether or not the localization is enabled. */
		enabled?: boolean | null;
		/** The media that the localization is associated with. */
		source_media?: {
			/** A unique alphanumeric identifier for this media. */
			hashed_id?: string | null;
			/** The name of the media. */
			name?: string | null;
			/** The duration of the media in seconds. */
			duration?: number | null;
			/** The date when the media was created. */
			created_at?: string | null;
			/** The date when the media was last updated. */
			updated_at?: string | null;
		} | null;
		/** The transcript for the localization. Selectively serialized in some endpoints. See properties for endpoint. */
		transcript?: {
			/** A unique alphanumeric identifier for this transcript. */
			hashed_id?: string | null;
			/** The name of the language in English. */
			language_name?: string | null;
			/** The name of the language in the language of the localization. */
			native_language_name?: string | null;
			/** The text of the transcript. */
			text?: string | null;
			/** The date when the transcript was created. */
			created_at?: string | null;
			/** The date when the transcript was last updated. */
			updated_at?: string | null;
		} | null;
	} & {
		/** Whether or not the dubbing will be automatically enabled when completed. */
		auto_enable_dubbing?: boolean | null;
		/** The expected number of minutes that will be billed for the dubbing. */
		expected_billed_minutes?: number | null;
		/** The expected price per minute that will be billed for the dubbing. Decimal prices are returned as strings. */
		expected_billed_price_per_minute?: (number | string) | null;
		/** The expected total price that will be billed for the dubbing. Decimal prices are returned as strings. */
		expected_billed_price?: (number | string) | null;
		/** The credits held for the dubbing, deducted when it completes. Null when the dubbing is not paid for with credits. Decimal amounts are returned as strings. */
		expected_billed_credits?: string | null;
		/** The date when the dubbing was billed. */
		billed_at?: string | null;
	};
	'localizations.delete': {
		/** A unique alphanumeric identifier for this localization. */
		hashed_id?: string | null;
		/** A 3-character language code as specified by IETF. */
		language_code?: string | null;
		/** A 2-character language code as specified by ISO-639–2. */
		iso639_2_language_code?: string | null;
		/** The name of the language in English. */
		language_name?: string | null;
		/** The name of the language in the language of the localization. */
		native_language_name?: string | null;
		/** The date when the localization was created. */
		created_at?: string | null;
		/** The date when the localization was last updated. */
		updated_at?: string | null;
		/** The date when the localization was requested. */
		requested_at?: string | null;
		/** The date when the localization was enabled. */
		enabled_at?: string | null;
		/** Whether or not the localization is enabled. */
		enabled?: boolean | null;
		/** The media that the localization is associated with. */
		source_media?: {
			/** A unique alphanumeric identifier for this media. */
			hashed_id?: string | null;
			/** The name of the media. */
			name?: string | null;
			/** The duration of the media in seconds. */
			duration?: number | null;
			/** The date when the media was created. */
			created_at?: string | null;
			/** The date when the media was last updated. */
			updated_at?: string | null;
		} | null;
		/** The transcript for the localization. Selectively serialized in some endpoints. See properties for endpoint. */
		transcript?: {
			/** A unique alphanumeric identifier for this transcript. */
			hashed_id?: string | null;
			/** The name of the language in English. */
			language_name?: string | null;
			/** The name of the language in the language of the localization. */
			native_language_name?: string | null;
			/** The text of the transcript. */
			text?: string | null;
			/** The date when the transcript was created. */
			created_at?: string | null;
			/** The date when the transcript was last updated. */
			updated_at?: string | null;
		} | null;
	};
	'localizations.get': {
		/** A unique alphanumeric identifier for this localization. */
		hashed_id?: string | null;
		/** A 3-character language code as specified by IETF. */
		language_code?: string | null;
		/** A 2-character language code as specified by ISO-639–2. */
		iso639_2_language_code?: string | null;
		/** The name of the language in English. */
		language_name?: string | null;
		/** The name of the language in the language of the localization. */
		native_language_name?: string | null;
		/** The date when the localization was created. */
		created_at?: string | null;
		/** The date when the localization was last updated. */
		updated_at?: string | null;
		/** The date when the localization was requested. */
		requested_at?: string | null;
		/** The date when the localization was enabled. */
		enabled_at?: string | null;
		/** Whether or not the localization is enabled. */
		enabled?: boolean | null;
		/** The media that the localization is associated with. */
		source_media?: {
			/** A unique alphanumeric identifier for this media. */
			hashed_id?: string | null;
			/** The name of the media. */
			name?: string | null;
			/** The duration of the media in seconds. */
			duration?: number | null;
			/** The date when the media was created. */
			created_at?: string | null;
			/** The date when the media was last updated. */
			updated_at?: string | null;
		} | null;
		/** The transcript for the localization. Selectively serialized in some endpoints. See properties for endpoint. */
		transcript?: {
			/** A unique alphanumeric identifier for this transcript. */
			hashed_id?: string | null;
			/** The name of the language in English. */
			language_name?: string | null;
			/** The name of the language in the language of the localization. */
			native_language_name?: string | null;
			/** The text of the transcript. */
			text?: string | null;
			/** The date when the transcript was created. */
			created_at?: string | null;
			/** The date when the transcript was last updated. */
			updated_at?: string | null;
		} | null;
	};
	'localizations.list': Array<{
		/** A unique alphanumeric identifier for this localization. */
		hashed_id?: string | null;
		/** A 3-character language code as specified by IETF. */
		language_code?: string | null;
		/** A 2-character language code as specified by ISO-639–2. */
		iso639_2_language_code?: string | null;
		/** The name of the language in English. */
		language_name?: string | null;
		/** The name of the language in the language of the localization. */
		native_language_name?: string | null;
		/** The date when the localization was created. */
		created_at?: string | null;
		/** The date when the localization was last updated. */
		updated_at?: string | null;
		/** The date when the localization was requested. */
		requested_at?: string | null;
		/** The date when the localization was enabled. */
		enabled_at?: string | null;
		/** Whether or not the localization is enabled. */
		enabled?: boolean | null;
		/** The media that the localization is associated with. */
		source_media?: {
			/** A unique alphanumeric identifier for this media. */
			hashed_id?: string | null;
			/** The name of the media. */
			name?: string | null;
			/** The duration of the media in seconds. */
			duration?: number | null;
			/** The date when the media was created. */
			created_at?: string | null;
			/** The date when the media was last updated. */
			updated_at?: string | null;
		} | null;
		/** The transcript for the localization. Selectively serialized in some endpoints. See properties for endpoint. */
		transcript?: {
			/** A unique alphanumeric identifier for this transcript. */
			hashed_id?: string | null;
			/** The name of the language in English. */
			language_name?: string | null;
			/** The name of the language in the language of the localization. */
			native_language_name?: string | null;
			/** The text of the transcript. */
			text?: string | null;
			/** The date when the transcript was created. */
			created_at?: string | null;
			/** The date when the transcript was last updated. */
			updated_at?: string | null;
		} | null;
	}>;
	'media.archiveMany': {
		/** A confirmation message that the background job has been queued. */
		message?: string | null;
		background_job_status?: {
			/** The ID of the background job that's been queued for the request. */
			id?: number | null;
			/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
			hashed_id?: string | null;
			/** The status of the background job that's been queued for the request. */
			status?: string | null;
		} | null;
	};
	'media.copy': {
		/** A unique numeric identifier for the media within the system. */
		id?: number | null;
		/** The display name of the media. */
		name?: string | null;
		/** A string representing what type of media this is. */
		type?: string | null;
		/** Whether or not the media is archived, either true or false. */
		archived?: boolean | null;
		/** The date when the media was originally uploaded. */
		created?: string | null;
		/** The date when the media was last changed. */
		updated?: string | null;
		/** Specifies the length (in seconds) for audio and video files. Specifies number of pages in the document. Omitted for other types of media. */
		duration?: number | null;
		/** DEPRECATED: If you want to programmatically embed videos, follow the construct an embed code guide. */
		embedCode?: string | null;
		/** A unique alphanumeric identifier for this media. */
		hashed_id?: string | null;
		/** A description for the media which usually appears near the top of the sidebar on the media's page. */
		description?: string | null;
		/** A floating point value between 0 and 1 that indicates the progress of the processing for this file. */
		progress?: number | null;
		/** Post upload processing status. - `queued`: the file is waiting in the queue to be processed. - `processing`: the file is actively being processed. - `ready`: the file has been fully processed and is ready for embedding and viewing. - `failed`: the file was unable to be processed (usually a… */
		status?: string | null;
		/** The title of the section in which the media appears. This attribute is omitted if the media is not in a section (default). */
		section?: string | null;
		thumbnail?: {
			url?: string | null;
			width?: number | null;
			height?: number | null;
		} | null;
		/** Whether the media is protected by Private Video, which keeps its video files off the public delivery path. Null if the media is not protected. */
		protected?: boolean | null;
	} & {
		folder?: {
			/** A unique numeric identifier for the folder within the system. */
			id?: number | null;
			/** The folder’s display name. */
			name?: string | null;
			/** A private hashed id, uniquely identifying the folder within the system. */
			hashed_id?: string | null;
		} | null;
	};
	'media.copyMany': {
		/** A confirmation message that the background job has been queued. */
		message?: string | null;
		background_job_status?: {
			/** The ID of the background job that's been queued for the request. */
			id?: number | null;
			/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
			hashed_id?: string | null;
			/** The status of the background job that's been queued for the request. */
			status?: string | null;
		} | null;
	} & {
		destination?: {
			/** The type of the destination container. */
			type?: string | null;
			/** The name of the destination folder. */
			name?: string | null;
			/** The hashed ID of the destination folder. */
			hashedId?: string | null;
		} | null;
	};
	'media.delete': {
		/** A unique numeric identifier for the media within the system. */
		id?: number | null;
		/** The display name of the media. */
		name?: string | null;
		/** A string representing what type of media this is. */
		type?: string | null;
		/** Whether or not the media is archived, either true or false. */
		archived?: boolean | null;
		/** The date when the media was originally uploaded. */
		created?: string | null;
		/** The date when the media was last changed. */
		updated?: string | null;
		/** Specifies the length (in seconds) for audio and video files. Specifies number of pages in the document. Omitted for other types of media. */
		duration?: number | null;
		/** DEPRECATED: If you want to programmatically embed videos, follow the construct an embed code guide. */
		embedCode?: string | null;
		/** A unique alphanumeric identifier for this media. */
		hashed_id?: string | null;
		/** A description for the media which usually appears near the top of the sidebar on the media's page. */
		description?: string | null;
		/** A floating point value between 0 and 1 that indicates the progress of the processing for this file. */
		progress?: number | null;
		/** Post upload processing status. - `queued`: the file is waiting in the queue to be processed. - `processing`: the file is actively being processed. - `ready`: the file has been fully processed and is ready for embedding and viewing. - `failed`: the file was unable to be processed (usually a… */
		status?: string | null;
		/** The title of the section in which the media appears. This attribute is omitted if the media is not in a section (default). */
		section?: string | null;
		thumbnail?: {
			url?: string | null;
			width?: number | null;
			height?: number | null;
		} | null;
		/** Whether the media is protected by Private Video, which keeps its video files off the public delivery path. Null if the media is not protected. */
		protected?: boolean | null;
	};
	'media.get': {
		/** A unique numeric identifier for the media within the system. */
		id?: number | null;
		/** The display name of the media. */
		name?: string | null;
		/** A string representing what type of media this is. */
		type?: string | null;
		/** Whether or not the media is archived, either true or false. */
		archived?: boolean | null;
		/** The date when the media was originally uploaded. */
		created?: string | null;
		/** The date when the media was last changed. */
		updated?: string | null;
		/** Specifies the length (in seconds) for audio and video files. Specifies number of pages in the document. Omitted for other types of media. */
		duration?: number | null;
		/** DEPRECATED: If you want to programmatically embed videos, follow the construct an embed code guide. */
		embedCode?: string | null;
		/** A unique alphanumeric identifier for this media. */
		hashed_id?: string | null;
		/** A description for the media which usually appears near the top of the sidebar on the media's page. */
		description?: string | null;
		/** A floating point value between 0 and 1 that indicates the progress of the processing for this file. */
		progress?: number | null;
		/** Post upload processing status. - `queued`: the file is waiting in the queue to be processed. - `processing`: the file is actively being processed. - `ready`: the file has been fully processed and is ready for embedding and viewing. - `failed`: the file was unable to be processed (usually a… */
		status?: string | null;
		/** The title of the section in which the media appears. This attribute is omitted if the media is not in a section (default). */
		section?: string | null;
		thumbnail?: {
			url?: string | null;
			width?: number | null;
			height?: number | null;
		} | null;
		/** Whether the media is protected by Private Video, which keeps its video files off the public delivery path. Null if the media is not protected. */
		protected?: boolean | null;
	} & {
		/** Whether the media has a transcript to read. - `ready`: a transcript can be read now in at least one language. - `generating`: none can be read yet, but one is being generated. - `failed`: an English transcript was ordered but none can be read or is being generated, and another order would be… */
		transcript_status?: string | null;
	} & {
		folder?: {
			/** A unique numeric identifier for the folder within the system. */
			id?: number | null;
			/** The folder’s display name. */
			name?: string | null;
			/** A private hashed id, uniquely identifying the folder within the system. */
			hashed_id?: string | null;
		} | null;
	} & {
		/** An array of the assets available for this media. */
		assets?: Array<{
			/** A direct-access URL to the content of the asset. For protected media, the URLs of video, alternate audio and original assets are signed and expire 24 hours after the response was generated; fetch the media again for a fresh URL rather than storing it. */
			url?: string | null;
			/** The width of this specific asset, if applicable. */
			width?: number | null;
			/** The height of this specific asset, if applicable. */
			height?: number | null;
			/** The size of the asset file that’s referenced by url, measured in bytes. */
			file_size?: number | null;
			/** The asset’s content type. */
			content_type?: string | null;
			/** The internal type of the asset, describing how the asset should be used. Values can include OriginalFile, FlashVideoFile, MdFlashVideoFile, HdFlashVideoFile, Mp4VideoFile, MdMp4VideoFile, HdMp4VideoFile, IPhoneVideoFile, StillImageFile, SwfFile, Mp3AudioFile, and LargeImageFile. */
			type?: string | null;
		}> | null;
	} & {
		/** The subfolder (media group) in which the media appears. Null if the media is not in a subfolder. */
		subfolder?: {
			/** A unique alphanumeric identifier for this subfolder. */
			hashed_id?: string | null;
			/** The display name of the subfolder. */
			name?: string | null;
			/** A description for the subfolder. */
			description?: string | null;
			/** The position of this subfolder within its folder, used for ordering. */
			position?: number | null;
			/** The date when the subfolder was created. */
			created?: string | null;
			/** The date when the subfolder was last modified. */
			updated?: string | null;
			/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
			cursor?: string | null;
		} | null;
	} & {
		/** Tags associated with this media. */
		tags?: Array<{
			/** The display name of the tag. */
			name?: string | null;
		}> | null;
	} & {
		/** Active transcript speaker assignments used for diarization. Webinar hosts and panelists are not included. Present when `include=speakers` is requested. */
		speakers?: Array<{
			/** The unique identifier for this transcript speaker assignment on the media. */
			media_speaker_id?: string | null;
			/** The reusable account speaker profile assigned to the transcript speaker. */
			speaker_profile_id?: string | null;
			/** The assigned speaker profile's display name. */
			name?: string | null;
		}> | null;
	} & {
		/** For a media a Mochine edit produced, the hashed ID of the edit revision that produced it. Null for other medias. */
		mochine_edit_id?: string | null;
		/** Set when the media is assembled from separate feeds: `recording` for a Wistia Record take, `live_vod` for the recording of a live event. Null for other medias, including a single feed of a take and Mochine edit outputs (see `mochine_edit_id`). */
		composite_type?: string | null;
		/** Set when `composite_type` is `recording`: the recorder that made the take. `group_record` for Group Record, `quick_record` for Quick Record in the browser, `desktop` for the desktop app, `anonymous_record` for a recording made without signing in and imported into the account, and `legacy_record`… */
		recorder?: string | null;
	};
	'media.getStats': {
		/** A unique numeric identifier for the video within the system. */
		id?: number | null;
		/** A unique alphanumeric identifier for the video within the system. */
		hashed_id?: string | null;
		/** The display name of the video. */
		name?: string | null;
		/** An object representing the aggregated embed statistics for this video. */
		stats?: {
			/** The total number of times that the page containing the embedded video has been loaded. */
			pageLoads?: number | null;
			/** The number of unique visitors to the page containing the embedded video. */
			visitors?: number | null;
			/** An integer between 0 and 100 that shows what percentage of the time someone who saw the page containing the embedded video played the video. */
			percentOfVisitorsClickingPlay?: number | null;
			/** The total number of times that the video has been played. */
			plays?: number | null;
			/** An integer between 0 and 100. It shows the average percentage of the video that was watched over every time the video was played. */
			averagePercentWatched?: number | null;
		} | null;
	};
	'media.importFromUrl': {
		/** A confirmation message that the background job has been queued. */
		message?: string | null;
		background_job_status?: {
			/** The ID of the background job that's been queued for the request. */
			id?: number | null;
			/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
			hashed_id?: string | null;
			/** The status of the background job that's been queued for the request. */
			status?: string | null;
		} | null;
	};
	'media.list': Array<
		{
			/** A unique numeric identifier for the media within the system. */
			id?: number | null;
			/** The display name of the media. */
			name?: string | null;
			/** A string representing what type of media this is. */
			type?: string | null;
			/** Whether or not the media is archived, either true or false. */
			archived?: boolean | null;
			/** The date when the media was originally uploaded. */
			created?: string | null;
			/** The date when the media was last changed. */
			updated?: string | null;
			/** Specifies the length (in seconds) for audio and video files. Specifies number of pages in the document. Omitted for other types of media. */
			duration?: number | null;
			/** DEPRECATED: If you want to programmatically embed videos, follow the construct an embed code guide. */
			embedCode?: string | null;
			/** A unique alphanumeric identifier for this media. */
			hashed_id?: string | null;
			/** A description for the media which usually appears near the top of the sidebar on the media's page. */
			description?: string | null;
			/** A floating point value between 0 and 1 that indicates the progress of the processing for this file. */
			progress?: number | null;
			/** Post upload processing status. - `queued`: the file is waiting in the queue to be processed. - `processing`: the file is actively being processed. - `ready`: the file has been fully processed and is ready for embedding and viewing. - `failed`: the file was unable to be processed (usually a… */
			status?: string | null;
			/** The title of the section in which the media appears. This attribute is omitted if the media is not in a section (default). */
			section?: string | null;
			thumbnail?: {
				url?: string | null;
				width?: number | null;
				height?: number | null;
			} | null;
			/** Whether the media is protected by Private Video, which keeps its video files off the public delivery path. Null if the media is not protected. */
			protected?: boolean | null;
		} & {
			/** Whether the media has a transcript to read. - `ready`: a transcript can be read now in at least one language. - `generating`: none can be read yet, but one is being generated. - `failed`: an English transcript was ordered but none can be read or is being generated, and another order would be… */
			transcript_status?: string | null;
		} & {
			folder?: {
				/** A unique numeric identifier for the folder within the system. */
				id?: number | null;
				/** The folder’s display name. */
				name?: string | null;
				/** A private hashed id, uniquely identifying the folder within the system. */
				hashed_id?: string | null;
			} | null;
		} & {
			/** An array of the assets available for this media. */
			assets?: Array<{
				/** A direct-access URL to the content of the asset. For protected media, the URLs of video, alternate audio and original assets are signed and expire 24 hours after the response was generated; fetch the media again for a fresh URL rather than storing it. */
				url?: string | null;
				/** The width of this specific asset, if applicable. */
				width?: number | null;
				/** The height of this specific asset, if applicable. */
				height?: number | null;
				/** The size of the asset file that’s referenced by url, measured in bytes. */
				file_size?: number | null;
				/** The asset’s content type. */
				content_type?: string | null;
				/** The internal type of the asset, describing how the asset should be used. Values can include OriginalFile, FlashVideoFile, MdFlashVideoFile, HdFlashVideoFile, Mp4VideoFile, MdMp4VideoFile, HdMp4VideoFile, IPhoneVideoFile, StillImageFile, SwfFile, Mp3AudioFile, and LargeImageFile. */
				type?: string | null;
			}> | null;
		} & {
			/** The subfolder (media group) in which the media appears. Null if the media is not in a subfolder. */
			subfolder?: {
				/** A unique alphanumeric identifier for this subfolder. */
				hashed_id?: string | null;
				/** The display name of the subfolder. */
				name?: string | null;
				/** A description for the subfolder. */
				description?: string | null;
				/** The position of this subfolder within its folder, used for ordering. */
				position?: number | null;
				/** The date when the subfolder was created. */
				created?: string | null;
				/** The date when the subfolder was last modified. */
				updated?: string | null;
				/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
				cursor?: string | null;
			} | null;
		} & {
			/** Tags associated with this media. */
			tags?: Array<{
				/** The display name of the tag. */
				name?: string | null;
			}> | null;
		} & {
			/** Active transcript speaker assignments used for diarization. Webinar hosts and panelists are not included. Present when `include=speakers` is requested. */
			speakers?: Array<{
				/** The unique identifier for this transcript speaker assignment on the media. */
				media_speaker_id?: string | null;
				/** The reusable account speaker profile assigned to the transcript speaker. */
				speaker_profile_id?: string | null;
				/** The assigned speaker profile's display name. */
				name?: string | null;
			}> | null;
		} & {
			/** For a media a Mochine edit produced, the hashed ID of the edit revision that produced it. Null for other medias. */
			mochine_edit_id?: string | null;
			/** Set when the media is assembled from separate feeds: `recording` for a Wistia Record take, `live_vod` for the recording of a live event. Null for other medias, including a single feed of a take and Mochine edit outputs (see `mochine_edit_id`). */
			composite_type?: string | null;
			/** Set when `composite_type` is `recording`: the recorder that made the take. `group_record` for Group Record, `quick_record` for Quick Record in the browser, `desktop` for the desktop app, `anonymous_record` for a recording made without signing in and imported into the account, and `legacy_record`… */
			recorder?: string | null;
		} & {
			/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
			cursor?: string | null;
		}
	>;
	'media.moveMany':
		| {
				/** A confirmation message that the background job has been queued. */
				message?: string | null;
				background_job_status?: {
					/** The ID of the background job that's been queued for the request. */
					id?: number | null;
					/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
					hashed_id?: string | null;
					/** The status of the background job that's been queued for the request. */
					status?: string | null;
				} | null;
		  }
		| ({
				/** A confirmation message that the background job has been queued. */
				message?: string | null;
				background_job_status?: {
					/** The ID of the background job that's been queued for the request. */
					id?: number | null;
					/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
					hashed_id?: string | null;
					/** The status of the background job that's been queued for the request. */
					status?: string | null;
				} | null;
		  } & {
				partial_errors?: Array<{
					media_id?: string | null;
					error?: string | null;
				}> | null;
		  });
	'media.restoreMany': {
		/** A confirmation message that the background job has been queued. */
		message?: string | null;
		background_job_status?: {
			/** The ID of the background job that's been queued for the request. */
			id?: number | null;
			/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
			hashed_id?: string | null;
			/** The status of the background job that's been queued for the request. */
			status?: string | null;
		} | null;
	} & {
		container?: {
			/** The type of container the medias will be restored to. */
			type?: string | null;
			/** The display name of the container the medias will be restored to. */
			name?: string | null;
			/** The hashed ID of the container the medias will be restored to. */
			hashedId?: string | null;
		} | null;
	};
	'media.swap': {
		/** A confirmation message that the background job has been queued. */
		message?: string | null;
		background_job_status?: {
			/** The ID of the background job that's been queued for the request. */
			id?: number | null;
			/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
			hashed_id?: string | null;
			/** The status of the background job that's been queued for the request. */
			status?: string | null;
		} | null;
	} & {
		media?: {
			/** A unique numeric identifier for the media within the system. */
			id?: number | null;
			/** The display name of the media. */
			name?: string | null;
			/** A string representing what type of media this is. */
			type?: string | null;
			/** Whether or not the media is archived, either true or false. */
			archived?: boolean | null;
			/** The date when the media was originally uploaded. */
			created?: string | null;
			/** The date when the media was last changed. */
			updated?: string | null;
			/** Specifies the length (in seconds) for audio and video files. Specifies number of pages in the document. Omitted for other types of media. */
			duration?: number | null;
			/** DEPRECATED: If you want to programmatically embed videos, follow the construct an embed code guide. */
			embedCode?: string | null;
			/** A unique alphanumeric identifier for this media. */
			hashed_id?: string | null;
			/** A description for the media which usually appears near the top of the sidebar on the media's page. */
			description?: string | null;
			/** A floating point value between 0 and 1 that indicates the progress of the processing for this file. */
			progress?: number | null;
			/** Post upload processing status. - `queued`: the file is waiting in the queue to be processed. - `processing`: the file is actively being processed. - `ready`: the file has been fully processed and is ready for embedding and viewing. - `failed`: the file was unable to be processed (usually a… */
			status?: string | null;
			/** The title of the section in which the media appears. This attribute is omitted if the media is not in a section (default). */
			section?: string | null;
			thumbnail?: {
				url?: string | null;
				width?: number | null;
				height?: number | null;
			} | null;
			/** Whether the media is protected by Private Video, which keeps its video files off the public delivery path. Null if the media is not protected. */
			protected?: boolean | null;
		} | null;
	};
	'media.translate': {
		/** A confirmation message that the background job has been queued. */
		message?: string | null;
		background_job_status?: {
			/** The ID of the background job that's been queued for the request. */
			id?: number | null;
			/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
			hashed_id?: string | null;
			/** The status of the background job that's been queued for the request. */
			status?: string | null;
		} | null;
	};
	'media.update': {
		/** A unique numeric identifier for the media within the system. */
		id?: number | null;
		/** The display name of the media. */
		name?: string | null;
		/** A string representing what type of media this is. */
		type?: string | null;
		/** Whether or not the media is archived, either true or false. */
		archived?: boolean | null;
		/** The date when the media was originally uploaded. */
		created?: string | null;
		/** The date when the media was last changed. */
		updated?: string | null;
		/** Specifies the length (in seconds) for audio and video files. Specifies number of pages in the document. Omitted for other types of media. */
		duration?: number | null;
		/** DEPRECATED: If you want to programmatically embed videos, follow the construct an embed code guide. */
		embedCode?: string | null;
		/** A unique alphanumeric identifier for this media. */
		hashed_id?: string | null;
		/** A description for the media which usually appears near the top of the sidebar on the media's page. */
		description?: string | null;
		/** A floating point value between 0 and 1 that indicates the progress of the processing for this file. */
		progress?: number | null;
		/** Post upload processing status. - `queued`: the file is waiting in the queue to be processed. - `processing`: the file is actively being processed. - `ready`: the file has been fully processed and is ready for embedding and viewing. - `failed`: the file was unable to be processed (usually a… */
		status?: string | null;
		/** The title of the section in which the media appears. This attribute is omitted if the media is not in a section (default). */
		section?: string | null;
		thumbnail?: {
			url?: string | null;
			width?: number | null;
			height?: number | null;
		} | null;
		/** Whether the media is protected by Private Video, which keeps its video files off the public delivery path. Null if the media is not protected. */
		protected?: boolean | null;
	} & {
		/** Tags associated with this media. */
		tags?: Array<{
			/** The display name of the tag. */
			name?: string | null;
		}> | null;
	};
	'recordingRooms.create': {
		/** The room's unique name within the account. It is the last part of both URLs. */
		slug?: string | null;
		/** The URL the host opens to record in this room. It requires a Wistia login. */
		host_url?: string | null;
		/** The URL to share with guests. It does not require a Wistia login. */
		guest_url?: string | null;
		/** Whether the host has to let each guest in. When false, guests join as soon as they open the guest link. */
		requires_manual_admission?: boolean | null;
		/** When the room was created. */
		created?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'recordingRooms.delete': {
		/** The room's unique name within the account. It is the last part of both URLs. */
		slug?: string | null;
		/** The URL the host opens to record in this room. It requires a Wistia login. */
		host_url?: string | null;
		/** The URL to share with guests. It does not require a Wistia login. */
		guest_url?: string | null;
		/** Whether the host has to let each guest in. When false, guests join as soon as they open the guest link. */
		requires_manual_admission?: boolean | null;
		/** When the room was created. */
		created?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'recordingRooms.list': Array<{
		/** The room's unique name within the account. It is the last part of both URLs. */
		slug?: string | null;
		/** The URL the host opens to record in this room. It requires a Wistia login. */
		host_url?: string | null;
		/** The URL to share with guests. It does not require a Wistia login. */
		guest_url?: string | null;
		/** Whether the host has to let each guest in. When false, guests join as soon as they open the guest link. */
		requires_manual_admission?: boolean | null;
		/** When the room was created. */
		created?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'recordingRooms.update': {
		/** The room's unique name within the account. It is the last part of both URLs. */
		slug?: string | null;
		/** The URL the host opens to record in this room. It requires a Wistia login. */
		host_url?: string | null;
		/** The URL to share with guests. It does not require a Wistia login. */
		guest_url?: string | null;
		/** Whether the host has to let each guest in. When false, guests join as soon as they open the guest link. */
		requires_manual_admission?: boolean | null;
		/** When the room was created. */
		created?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'resourceUrLs.resolve': {
		/** The kind of resource that was resolved. */
		type?: string | null;
		/** The hashed ID of the resolved resource. */
		hashed_id?: string | null;
		/** The resource's canonical app URLs, keyed by kind. */
		urls?: {
			/** The page where the resource is viewed. */
			show?: string | null;
		} | null;
	};
	'reviewBundles.create': {
		/** A unique alphanumeric identifier for this review bundle. */
		hashed_id?: string | null;
		/** The bundle display name. */
		name?: string | null;
		/** The URL of the bundle. */
		url?: string | null;
		/** Whether the videos in the bundle can be downloaded. */
		allow_downloads?: boolean | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'reviewBundles.delete': {
		/** A unique alphanumeric identifier for this review bundle. */
		hashed_id?: string | null;
		/** The bundle display name. */
		name?: string | null;
		/** The URL of the bundle. */
		url?: string | null;
		/** Whether the videos in the bundle can be downloaded. */
		allow_downloads?: boolean | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'reviewBundles.list': Array<{
		/** A unique alphanumeric identifier for this review bundle. */
		hashed_id?: string | null;
		/** The bundle display name. */
		name?: string | null;
		/** The URL of the bundle. */
		url?: string | null;
		/** Whether the videos in the bundle can be downloaded. */
		allow_downloads?: boolean | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'search.find': {
		/** Matching records, best match first unless `sort` was passed. Empty when `per_page` is 0. */
		content?: Array<{
			/** The record's content type, one of the `content_types` names. */
			type?: string | null;
			/** Media subtype, such as Video or Audio. */
			media_type?: string | null;
			/** The record's hashed ID, accepted by other endpoints and by `in_container`. */
			hashed_id?: string | null;
			name?: string | null;
			description?: string | null;
			/** The record's page in Wistia. */
			url?: string | null;
			/** ISO 8601 creation time. */
			created_at?: string | null;
			/** ISO 8601 last update time. */
			updated_at?: string | null;
			archived?: boolean | null;
			/** Length in seconds. */
			duration?: number | null;
			play_count?: number | null;
			/** When the media was last played, current as of the last day or so. Absent if it has never been played. */
			last_played_at?: string | null;
			/** How the media was created, such as Editor, Live, or Record. */
			origin?: string | null;
			/** Tag names. */
			tags?: Array<string> | null;
			/** Names of assigned speakers. */
			speakers?: Array<string> | null;
			thumbnail_urls?: Array<string> | null;
			/** The uploader's contact hashed ID, as `uploaded_by[]` accepts. */
			uploaded_by?: string | null;
			/** Name of the folder holding a media or subfolder, or of the channel holding an episode. */
			container_name?: string | null;
			/** Hashed ID of the folder holding a media, or of the channel holding an episode. */
			container_hashed_id?: string | null;
			/** Hashed ID of the folder holding a subfolder. */
			folder_hashed_id?: string | null;
			/** Media in a folder or subfolder, or episodes in a channel. */
			media_count?: number | null;
			/** Whether a folder or subfolder belongs to someone's personal library ("My Library"), whoever is asking. */
			personal_library?: boolean | null;
			/** A webinar's lifecycle status. */
			lifecycle_status?: string | null;
			/** ISO 8601 start time of a webinar. */
			scheduled_for?: string | null;
			/** A webinar's scheduled length in minutes. */
			event_duration?: number | null;
			/** Hashed ID of the media an episode plays. */
			media_hashed_id?: string | null;
			/** Hashed ID of the media or webinar an episode plays. */
			episode_content_hashed_id?: string | null;
			/** Whether an episode is published. */
			is_published?: boolean | null;
			/** With `include=custom_metadata`, a media's custom metadata field values, in the same shape as the Get Custom Metadata Field Values endpoint. */
			custom_metadata_field_values?: Array<{
				/** The field definition's immutable identifier. Use this (not the label) to address the field this value belongs to. */
				key?: string | null;
				/** The field definition's data type, which determines the shape of `value`. */
				field_type?: string | null;
				/** The resolved, typed value for this field on this media. The type follows `field_type`: a string for text-like types (text, short_text, url, email, money, time, datetime), a number for `number`, an ISO 8601 date string for `date`, a boolean for `boolean`, the selected option's key (a string) for… */
				value?:
					| (
							| string
							| number
							| boolean
							| Array<
									| string
									| {
											type?: string | null;
											id?: string | null;
									  }
							  >
							| {
									type?: string | null;
									id?: string | null;
							  }
					  )
					| null;
				/** The date that this value was last updated. */
				updated_at?: string | null;
				/** The most recent recorded write to this value on this media, with who made it and through which surface. Null when no write has been recorded; system-initiated writes (e.g. default-value backfills) are not recorded. */
				last_write?: {
					/** When the write happened. */
					at?: string | null;
					/** The surface the write came through. */
					source?: string | null;
					/** The contact who made the write, or null when the write had no acting contact. */
					actor?: {
						type?: string | null;
						/** The contact's hashed id. */
						id?: string | null;
						/** The contact's display name. */
						name?: string | null;
					} | null;
				} | null;
			}> | null;
			/** For a media, the hashed ID of the Mochine edit revision that produced it, or null. */
			mochine_edit_id?: string | null;
			/** With `include_highlights` or `transcript_only`, up to 3 places the query matched spoken words. */
			transcript_matches?: Array<{
				text?: string | null;
				/** The snippet with the matched words in `<mark>` tags. Other characters aren't HTML-escaped, so escape everything except the `<mark>` tags before rendering it as HTML. */
				text_highlighted?: string | null;
				start_time_seconds?: number | null;
				start_time_formatted?: string | null;
			}> | null;
		}> | null;
		/** The number of records in `content`. */
		returned_count?: number | null;
		/** Every record matching the search, beyond this page. */
		total_count?: number | null;
		/** `total_count` split by content type, keyed by the `content_types` names. */
		counts_by_type?: Record<string, number> | null;
		/** The page returned. */
		requested_page?: number | null;
		/** The page size applied, after the default and the maximum of 100. */
		requested_per_page?: number | null;
		/** Whether more matching records follow this page. On the last page inside the first 10,000 matches this stays true when more matches exist, even though the next page returns a 400. */
		may_have_more?: boolean | null;
		/** The Wistia search page with these filters applied. Omitted with a negated language filter. */
		deeplink_url?: string | null;
		/** Whether `deeplink_url` shows exactly these results; false when the page can't express a filter or the sort. */
		deeplink_exact?: boolean | null;
		/** How to widen a search that found nothing. */
		hint?: string | null;
		/** With `include_language_counts`, media per transcript language code. */
		transcript_language_counts?: Record<
			string,
			{
				label?: string | null;
				count?: number | null;
			}
		> | null;
		/** With `include_language_counts`, media per dubbed language code. */
		dubbed_language_counts?: Record<
			string,
			{
				label?: string | null;
				count?: number | null;
			}
		> | null;
	};
	'series.copy': {
		/** The hashed ID of the series */
		id?: string | null;
		/** The hashed ID of the series. Identical to `id`, named to match every other Wistia resource. */
		hashed_id?: string | null;
		/** The title of the series */
		title?: string | null;
		/** The description of the series */
		description?: string | null;
		/** Alt text for the series thumbnail image */
		thumbnail_alt_text?: string | null;
		/** URL of the series thumbnail image, or null if no thumbnail has been set */
		thumbnail_url?: string | null;
		/** When the series was created (UTC) */
		created_at?: string | null;
		/** When the series was last updated (UTC) */
		updated_at?: string | null;
		/** The folder (project) this series belongs to */
		folder?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'series.create': {
		/** The hashed ID of the series */
		id?: string | null;
		/** The hashed ID of the series. Identical to `id`, named to match every other Wistia resource. */
		hashed_id?: string | null;
		/** The title of the series */
		title?: string | null;
		/** The description of the series */
		description?: string | null;
		/** Alt text for the series thumbnail image */
		thumbnail_alt_text?: string | null;
		/** URL of the series thumbnail image, or null if no thumbnail has been set */
		thumbnail_url?: string | null;
		/** When the series was created (UTC) */
		created_at?: string | null;
		/** When the series was last updated (UTC) */
		updated_at?: string | null;
		/** The folder (project) this series belongs to */
		folder?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'series.createWebinar': {
		/** The hashed ID of the webinar */
		id?: string | null;
		/** The hashed ID of the webinar. Identical to `id`, named to match every other Wistia resource. */
		hashed_id?: string | null;
		/** The title of the webinar */
		title?: string | null;
		/** The description of the webinar */
		description?: string | null;
		/** The scheduled start time in W3C format with timezone */
		scheduled_for?: string | null;
		/** Duration of the webinar in minutes */
		event_duration?: number | null;
		/** The IANA time zone identifier the webinar is scheduled in */
		time_zone?: string | null;
		/** The current lifecycle status of the webinar. This is a read-only, system-managed field that Wistia updates as the event moves through its lifecycle; it cannot be set or changed via the API. */
		lifecycle_status?: string | null;
		/** Registration status of the event */
		registration_status?: string | null;
		/** When the event was created (UTC) */
		created_at?: string | null;
		/** When the event was last updated (UTC) */
		updated_at?: string | null;
		/** Link for the audience to join the event */
		audience_link?: string | null;
		/** Link for the host to manage the event */
		host_link?: string | null;
		/** Link for panelists to join the event */
		panelist_link?: string | null;
		/** URL of the webinar's custom thumbnail image, or null if no custom thumbnail has been set */
		thumbnail_url?: string | null;
		/** The folder (project) this webinar belongs to */
		folder?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** The series this webinar belongs to, or null if it is not part of a series */
		series?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'series.deleteMany': {
		/** The hashed ID of the series */
		id?: string | null;
		/** The hashed ID of the series. Identical to `id`, named to match every other Wistia resource. */
		hashed_id?: string | null;
		/** The title of the series */
		title?: string | null;
		/** The description of the series */
		description?: string | null;
		/** Alt text for the series thumbnail image */
		thumbnail_alt_text?: string | null;
		/** URL of the series thumbnail image, or null if no thumbnail has been set */
		thumbnail_url?: string | null;
		/** When the series was created (UTC) */
		created_at?: string | null;
		/** When the series was last updated (UTC) */
		updated_at?: string | null;
		/** The folder (project) this series belongs to */
		folder?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'series.get': {
		/** The hashed ID of the series */
		id?: string | null;
		/** The hashed ID of the series. Identical to `id`, named to match every other Wistia resource. */
		hashed_id?: string | null;
		/** The title of the series */
		title?: string | null;
		/** The description of the series */
		description?: string | null;
		/** Alt text for the series thumbnail image */
		thumbnail_alt_text?: string | null;
		/** URL of the series thumbnail image, or null if no thumbnail has been set */
		thumbnail_url?: string | null;
		/** When the series was created (UTC) */
		created_at?: string | null;
		/** When the series was last updated (UTC) */
		updated_at?: string | null;
		/** The folder (project) this series belongs to */
		folder?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'series.list': Array<{
		/** The hashed ID of the series */
		id?: string | null;
		/** The hashed ID of the series. Identical to `id`, named to match every other Wistia resource. */
		hashed_id?: string | null;
		/** The title of the series */
		title?: string | null;
		/** The description of the series */
		description?: string | null;
		/** Alt text for the series thumbnail image */
		thumbnail_alt_text?: string | null;
		/** URL of the series thumbnail image, or null if no thumbnail has been set */
		thumbnail_url?: string | null;
		/** When the series was created (UTC) */
		created_at?: string | null;
		/** When the series was last updated (UTC) */
		updated_at?: string | null;
		/** The folder (project) this series belongs to */
		folder?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'series.update': {
		/** The hashed ID of the series */
		id?: string | null;
		/** The hashed ID of the series. Identical to `id`, named to match every other Wistia resource. */
		hashed_id?: string | null;
		/** The title of the series */
		title?: string | null;
		/** The description of the series */
		description?: string | null;
		/** Alt text for the series thumbnail image */
		thumbnail_alt_text?: string | null;
		/** URL of the series thumbnail image, or null if no thumbnail has been set */
		thumbnail_url?: string | null;
		/** When the series was created (UTC) */
		created_at?: string | null;
		/** When the series was last updated (UTC) */
		updated_at?: string | null;
		/** The folder (project) this series belongs to */
		folder?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'shareLinks.deleteForMedia': {
		/** Wistia accepted the call; it answered with no body. */
		success: true;
	};
	'shareLinks.getForMedia': {
		/** The hashed ID of the share link. This appears in the link's URL. */
		id?: string | null;
		/** The hashed ID of the media this share link points to. */
		media_id?: string | null;
		/** The full URL viewers can use to view the media via this share link. */
		url?: string | null;
		/** The share link's custom slug, if one is set. When present, the slug replaces the hashed ID in the link's URL. */
		slug?: string | null;
		/** Controls who can view the media via this share link. - `unlocked`: anyone with the link can view the media. - `account`: only signed-in members of the media's account can view. - `locked`: only contacts with access to the media's folder can view. - `domain_verified`: only viewers signed in with… */
		visibility?: string | null;
		/** When the share link was created. */
		created_at?: string | null;
		/** When the share link was last updated. */
		updated_at?: string | null;
	};
	'shareLinks.resolve': {
		/** The hashed ID of the share link. This appears in the link's URL. */
		id?: string | null;
		/** The hashed ID of the media this share link points to. */
		media_id?: string | null;
		/** The full URL viewers can use to view the media via this share link. */
		url?: string | null;
		/** The share link's custom slug, if one is set. When present, the slug replaces the hashed ID in the link's URL. */
		slug?: string | null;
		/** Controls who can view the media via this share link. - `unlocked`: anyone with the link can view the media. - `account`: only signed-in members of the media's account can view. - `locked`: only contacts with access to the media's folder can view. - `domain_verified`: only viewers signed in with… */
		visibility?: string | null;
		/** When the share link was created. */
		created_at?: string | null;
		/** When the share link was last updated. */
		updated_at?: string | null;
	};
	'shareLinks.updateForMedia': {
		/** The hashed ID of the share link. This appears in the link's URL. */
		id?: string | null;
		/** The hashed ID of the media this share link points to. */
		media_id?: string | null;
		/** The full URL viewers can use to view the media via this share link. */
		url?: string | null;
		/** The share link's custom slug, if one is set. When present, the slug replaces the hashed ID in the link's URL. */
		slug?: string | null;
		/** Controls who can view the media via this share link. - `unlocked`: anyone with the link can view the media. - `account`: only signed-in members of the media's account can view. - `locked`: only contacts with access to the media's folder can view. - `domain_verified`: only viewers signed in with… */
		visibility?: string | null;
		/** When the share link was created. */
		created_at?: string | null;
		/** When the share link was last updated. */
		updated_at?: string | null;
	};
	'speakers.assignToMedia': {
		/** `created` when the profile was newly assigned to the media, `reused` when it was already assigned and more turns were named, and `no_op` when nothing changed. */
		status?: string | null;
		speaker?: {
			/** The unique identifier for this transcript speaker assignment on the media. */
			media_speaker_id?: string | null;
			/** The reusable account speaker profile assigned to the transcript speaker. */
			speaker_profile_id?: string | null;
			/** The assigned speaker profile's display name. */
			name?: string | null;
		} | null;
		/** The media's speaker data version after the assignment, or null when the media has no speaker data. */
		speaker_data_version?: number | null;
		/** The number of speaker turns that were renamed. */
		changed_runs?: number | null;
	};
	'speakers.create': {
		/** The unique identifier for this reusable speaker profile. */
		speaker_profile_id?: string | null;
		/** The speaker's display name. */
		name?: string | null;
		/** The speaker's title. */
		title?: string | null;
		/** The URL of the speaker's profile image. */
		image_url?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'speakers.delete': {
		/** The unique identifier for this reusable speaker profile. */
		speaker_profile_id?: string | null;
		/** The speaker's display name. */
		name?: string | null;
		/** The speaker's title. */
		title?: string | null;
		/** The URL of the speaker's profile image. */
		image_url?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'speakers.list': Array<{
		/** The unique identifier for this reusable speaker profile. */
		speaker_profile_id?: string | null;
		/** The speaker's display name. */
		name?: string | null;
		/** The speaker's title. */
		title?: string | null;
		/** The URL of the speaker's profile image. */
		image_url?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'speakers.removeFromMedia': {
		/** Always `removed`. */
		status?: string | null;
		speaker?: {
			/** The unique identifier for this transcript speaker assignment on the media. */
			media_speaker_id?: string | null;
			/** The reusable account speaker profile assigned to the transcript speaker. */
			speaker_profile_id?: string | null;
			/** The assigned speaker profile's display name. */
			name?: string | null;
		} | null;
		/** The media's speaker data version after the removal, or null when the media has no speaker data. */
		speaker_data_version?: number | null;
		/** The number of speaker turns returned to an anonymous detected speaker. */
		changed_runs?: number | null;
	};
	'speakers.update': {
		/** The unique identifier for this reusable speaker profile. */
		speaker_profile_id?: string | null;
		/** The speaker's display name. */
		name?: string | null;
		/** The speaker's title. */
		title?: string | null;
		/** The URL of the speaker's profile image. */
		image_url?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'subfolders.create': {
		/** A unique alphanumeric identifier for this subfolder. */
		hashed_id?: string | null;
		/** The display name of the subfolder. */
		name?: string | null;
		/** A description for the subfolder. */
		description?: string | null;
		/** The position of this subfolder within its folder, used for ordering. */
		position?: number | null;
		/** The date when the subfolder was created. */
		created?: string | null;
		/** The date when the subfolder was last modified. */
		updated?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'subfolders.delete': {
		/** A unique alphanumeric identifier for this subfolder. */
		hashed_id?: string | null;
		/** The display name of the subfolder. */
		name?: string | null;
		/** A description for the subfolder. */
		description?: string | null;
		/** The position of this subfolder within its folder, used for ordering. */
		position?: number | null;
		/** The date when the subfolder was created. */
		created?: string | null;
		/** The date when the subfolder was last modified. */
		updated?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'subfolders.deleteMany': {
		/** A confirmation message that the background job has been queued. */
		message?: string | null;
		background_job_status?: {
			/** The ID of the background job that's been queued for the request. */
			id?: number | null;
			/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
			hashed_id?: string | null;
			/** The status of the background job that's been queued for the request. */
			status?: string | null;
		} | null;
	};
	'subfolders.get': {
		/** A unique alphanumeric identifier for this subfolder. */
		hashed_id?: string | null;
		/** The display name of the subfolder. */
		name?: string | null;
		/** A description for the subfolder. */
		description?: string | null;
		/** The position of this subfolder within its folder, used for ordering. */
		position?: number | null;
		/** The date when the subfolder was created. */
		created?: string | null;
		/** The date when the subfolder was last modified. */
		updated?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	} & {
		/** Array of media files contained in this subfolder. */
		medias?: Array<{
			/** A unique numeric identifier for the media within the system. */
			id?: number | null;
			/** The display name of the media. */
			name?: string | null;
			/** A string representing what type of media this is. */
			type?: string | null;
			/** Whether or not the media is archived, either true or false. */
			archived?: boolean | null;
			/** The date when the media was originally uploaded. */
			created?: string | null;
			/** The date when the media was last changed. */
			updated?: string | null;
			/** Specifies the length (in seconds) for audio and video files. Specifies number of pages in the document. Omitted for other types of media. */
			duration?: number | null;
			/** DEPRECATED: If you want to programmatically embed videos, follow the construct an embed code guide. */
			embedCode?: string | null;
			/** A unique alphanumeric identifier for this media. */
			hashed_id?: string | null;
			/** A description for the media which usually appears near the top of the sidebar on the media's page. */
			description?: string | null;
			/** A floating point value between 0 and 1 that indicates the progress of the processing for this file. */
			progress?: number | null;
			/** Post upload processing status. - `queued`: the file is waiting in the queue to be processed. - `processing`: the file is actively being processed. - `ready`: the file has been fully processed and is ready for embedding and viewing. - `failed`: the file was unable to be processed (usually a… */
			status?: string | null;
			/** The title of the section in which the media appears. This attribute is omitted if the media is not in a section (default). */
			section?: string | null;
			thumbnail?: {
				url?: string | null;
				width?: number | null;
				height?: number | null;
			} | null;
			/** Whether the media is protected by Private Video, which keeps its video files off the public delivery path. Null if the media is not protected. */
			protected?: boolean | null;
		}> | null;
	};
	'subfolders.list': Array<{
		/** A unique alphanumeric identifier for this subfolder. */
		hashed_id?: string | null;
		/** The display name of the subfolder. */
		name?: string | null;
		/** A description for the subfolder. */
		description?: string | null;
		/** The position of this subfolder within its folder, used for ordering. */
		position?: number | null;
		/** The date when the subfolder was created. */
		created?: string | null;
		/** The date when the subfolder was last modified. */
		updated?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'subfolders.update': {
		/** A unique alphanumeric identifier for this subfolder. */
		hashed_id?: string | null;
		/** The display name of the subfolder. */
		name?: string | null;
		/** A description for the subfolder. */
		description?: string | null;
		/** The position of this subfolder within its folder, used for ordering. */
		position?: number | null;
		/** The date when the subfolder was created. */
		created?: string | null;
		/** The date when the subfolder was last modified. */
		updated?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'taggings.createMany': {
		/** A confirmation message that the background job has been queued. */
		message?: string | null;
		background_job_status?: {
			/** The ID of the background job that's been queued for the request. */
			id?: number | null;
			/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
			hashed_id?: string | null;
			/** The status of the background job that's been queued for the request. */
			status?: string | null;
		} | null;
	};
	'tags.create': {
		/** The tag's display name. */
		name?: string | null;
		/** The number of different medias that have been associated with this tag. */
		taggings_count?: number | null;
		/** The date that the tag was originally created. */
		created_at?: string | null;
		/** The date that the tag was last updated. */
		updated_at?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'tags.delete': {
		/** Wistia accepted the call; it answered with no body. */
		success: true;
	};
	'tags.list': Array<{
		/** The tag's display name. */
		name?: string | null;
		/** The number of different medias that have been associated with this tag. */
		taggings_count?: number | null;
		/** The date that the tag was originally created. */
		created_at?: string | null;
		/** The date that the tag was last updated. */
		updated_at?: string | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'trims.createMedia': {
		background_job_status?: {
			/** The ID of the background job that's been queued for the request. */
			id?: number | null;
			/** The unguessable hashed ID of the background job. Prefer this over the numeric ID when polling for status. */
			hashed_id?: string | null;
			/** The status of the background job that's been queued for the request. */
			status?: string | null;
		} | null;
	};
	'webinarCollaborators.create': {
		/** The unique identifier of the webinar role. */
		id?: number | null;
		/** The role of the collaborator on the webinar. Only "admin" is supported. */
		role?: string | null;
		/** The timestamp when this collaborator was added. */
		created_at?: string | null;
		/** The contact or contact group being granted access. */
		share?: {
			id?: number | null;
			name?: string | null;
			/** Either "Contact" or "ContactGroup" */
			type?: string | null;
			/** Email address (only present for Contact type). */
			email?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'webinarCollaborators.delete': {
		/** The unique identifier of the webinar role. */
		id?: number | null;
		/** The role of the collaborator on the webinar. Only "admin" is supported. */
		role?: string | null;
		/** The timestamp when this collaborator was added. */
		created_at?: string | null;
		/** The contact or contact group being granted access. */
		share?: {
			id?: number | null;
			name?: string | null;
			/** Either "Contact" or "ContactGroup" */
			type?: string | null;
			/** Email address (only present for Contact type). */
			email?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'webinarCollaborators.list': Array<{
		/** The unique identifier of the webinar role. */
		id?: number | null;
		/** The role of the collaborator on the webinar. Only "admin" is supported. */
		role?: string | null;
		/** The timestamp when this collaborator was added. */
		created_at?: string | null;
		/** The contact or contact group being granted access. */
		share?: {
			id?: number | null;
			name?: string | null;
			/** Either "Contact" or "ContactGroup" */
			type?: string | null;
			/** Email address (only present for Contact type). */
			email?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'webinarRegistrations.create': {
		/** Unique visitor key generated for the registrant */
		visitor_key?: string | null;
		/** Personalized URL for the registrant to access the webinar */
		personalized_event_url?: string | null;
	};
	'webinarRegistrations.list': {
		registrations?: Array<{
			/** Unique visitor key for the registrant. */
			visitor_key?: string | null;
			/** Registrant's email address. */
			email?: string | null;
			/** Registrant's first name. */
			first_name?: string | null;
			/** Registrant's last name. */
			last_name?: string | null;
			/** Registrant's phone number. */
			phone_number?: string | null;
			/** Registrant's company name. */
			company?: string | null;
			/** Registrant's job title. */
			job_title?: string | null;
			/** Registrant's country. */
			country?: string | null;
			/** When the person registered. */
			registered_at?: string | null;
			/** When the person first attended the webinar. */
			attended_at?: string | null;
			/** Whether the registrant is restricted or allowed. */
			restriction_status?: string | null;
			/** How the registrant was added (e.g., "form", "email"). */
			origin_method?: string | null;
			/** Custom form field responses submitted by the registrant. */
			form_field_data?: Array<{
				/** The registrant's response. */
				value?: string | null;
				/** The form field label. */
				label?: string | null;
			}> | null;
			/** UTM campaign parameter captured at registration. */
			utm_campaign?: string | null;
			/** UTM source parameter captured at registration. */
			utm_source?: string | null;
			/** UTM medium parameter captured at registration. */
			utm_medium?: string | null;
			/** UTM content parameter captured at registration. */
			utm_content?: string | null;
			/** UTM term parameter captured at registration. */
			utm_term?: string | null;
			/** HTTP referrer domain at time of registration. */
			referrer_domain?: string | null;
			/** Region derived from IP address. */
			ip_region?: string | null;
			/** Country derived from IP address. */
			ip_country?: string | null;
			/** City derived from IP address. */
			ip_city?: string | null;
			/** Engagement rate between 0.0 and 1.0. */
			engagement_rate?: number | null;
			/** Focused engagement rate between 0.0 and 1.0. */
			focused_rate?: number | null;
			/** Total seconds of video watched. */
			played_time?: number | null;
			/** Total seconds watched in focused state. */
			focused_played_time?: number | null;
			/** Number of chat messages sent. */
			chat_count?: number | null;
			/** Chat messages sent by the registrant. */
			chats?: Array<{
				/** Video position in seconds (rounded). */
				rounded_player_position?: number | null;
				chats?: Array<string> | null;
			}> | null;
			/** Q&A questions asked by the registrant. */
			qa_questions?: Array<{
				/** Video position in seconds (rounded). */
				rounded_player_position?: number | null;
				qa_questions?: Array<{
					question_text?: string | null;
				}> | null;
			}> | null;
			/** Number of Q&A answers. */
			qa_answers?: number | null;
			/** Poll responses submitted by the registrant. */
			poll_responses?: Array<{
				poll_question_text?: string | null;
				poll_option_text?: string | null;
			}> | null;
			/** Number of poll responses submitted. */
			poll_responses_count?: number | null;
			/** Total number of annotation clicks. */
			annotation_click_count?: number | null;
			/** Per-bucket attendance data for this registrant. */
			attendee_histogram?: Array<number | null> | null;
			/** Per-bucket focused attendance data for this registrant. */
			focused_attendee_histogram?: Array<number | null> | null;
		}> | null;
		page_info?: {
			/** Whether there are more results after this page. */
			has_next_page?: boolean | null;
			/** Whether there are results before this page. */
			has_previous_page?: boolean | null;
			/** Cursor to use for fetching the next page. */
			end_cursor?: string | null;
			/** Cursor to use for fetching the previous page. */
			start_cursor?: string | null;
		} | null;
	};
	'webinars.create': {
		/** The hashed ID of the webinar */
		id?: string | null;
		/** The hashed ID of the webinar. Identical to `id`, named to match every other Wistia resource. */
		hashed_id?: string | null;
		/** The title of the webinar */
		title?: string | null;
		/** The description of the webinar */
		description?: string | null;
		/** The scheduled start time in W3C format with timezone */
		scheduled_for?: string | null;
		/** Duration of the webinar in minutes */
		event_duration?: number | null;
		/** The IANA time zone identifier the webinar is scheduled in */
		time_zone?: string | null;
		/** The current lifecycle status of the webinar. This is a read-only, system-managed field that Wistia updates as the event moves through its lifecycle; it cannot be set or changed via the API. */
		lifecycle_status?: string | null;
		/** Registration status of the event */
		registration_status?: string | null;
		/** When the event was created (UTC) */
		created_at?: string | null;
		/** When the event was last updated (UTC) */
		updated_at?: string | null;
		/** Link for the audience to join the event */
		audience_link?: string | null;
		/** Link for the host to manage the event */
		host_link?: string | null;
		/** Link for panelists to join the event */
		panelist_link?: string | null;
		/** URL of the webinar's custom thumbnail image, or null if no custom thumbnail has been set */
		thumbnail_url?: string | null;
		/** The folder (project) this webinar belongs to */
		folder?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** The series this webinar belongs to, or null if it is not part of a series */
		series?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'webinars.delete': {
		/** The hashed ID of the webinar */
		id?: string | null;
		/** The hashed ID of the webinar. Identical to `id`, named to match every other Wistia resource. */
		hashed_id?: string | null;
		/** The title of the webinar */
		title?: string | null;
		/** The description of the webinar */
		description?: string | null;
		/** The scheduled start time in W3C format with timezone */
		scheduled_for?: string | null;
		/** Duration of the webinar in minutes */
		event_duration?: number | null;
		/** The IANA time zone identifier the webinar is scheduled in */
		time_zone?: string | null;
		/** The current lifecycle status of the webinar. This is a read-only, system-managed field that Wistia updates as the event moves through its lifecycle; it cannot be set or changed via the API. */
		lifecycle_status?: string | null;
		/** Registration status of the event */
		registration_status?: string | null;
		/** When the event was created (UTC) */
		created_at?: string | null;
		/** When the event was last updated (UTC) */
		updated_at?: string | null;
		/** Link for the audience to join the event */
		audience_link?: string | null;
		/** Link for the host to manage the event */
		host_link?: string | null;
		/** Link for panelists to join the event */
		panelist_link?: string | null;
		/** URL of the webinar's custom thumbnail image, or null if no custom thumbnail has been set */
		thumbnail_url?: string | null;
		/** The folder (project) this webinar belongs to */
		folder?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** The series this webinar belongs to, or null if it is not part of a series */
		series?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'webinars.get': {
		/** The hashed ID of the webinar */
		id?: string | null;
		/** The hashed ID of the webinar. Identical to `id`, named to match every other Wistia resource. */
		hashed_id?: string | null;
		/** The title of the webinar */
		title?: string | null;
		/** The description of the webinar */
		description?: string | null;
		/** The scheduled start time in W3C format with timezone */
		scheduled_for?: string | null;
		/** Duration of the webinar in minutes */
		event_duration?: number | null;
		/** The IANA time zone identifier the webinar is scheduled in */
		time_zone?: string | null;
		/** The current lifecycle status of the webinar. This is a read-only, system-managed field that Wistia updates as the event moves through its lifecycle; it cannot be set or changed via the API. */
		lifecycle_status?: string | null;
		/** Registration status of the event */
		registration_status?: string | null;
		/** When the event was created (UTC) */
		created_at?: string | null;
		/** When the event was last updated (UTC) */
		updated_at?: string | null;
		/** Link for the audience to join the event */
		audience_link?: string | null;
		/** Link for the host to manage the event */
		host_link?: string | null;
		/** Link for panelists to join the event */
		panelist_link?: string | null;
		/** URL of the webinar's custom thumbnail image, or null if no custom thumbnail has been set */
		thumbnail_url?: string | null;
		/** The folder (project) this webinar belongs to */
		folder?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** The series this webinar belongs to, or null if it is not part of a series */
		series?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
	'webinars.list': Array<{
		/** The hashed ID of the webinar */
		id?: string | null;
		/** The hashed ID of the webinar. Identical to `id`, named to match every other Wistia resource. */
		hashed_id?: string | null;
		/** The title of the webinar */
		title?: string | null;
		/** The description of the webinar */
		description?: string | null;
		/** The scheduled start time in W3C format with timezone */
		scheduled_for?: string | null;
		/** Duration of the webinar in minutes */
		event_duration?: number | null;
		/** The IANA time zone identifier the webinar is scheduled in */
		time_zone?: string | null;
		/** The current lifecycle status of the webinar. This is a read-only, system-managed field that Wistia updates as the event moves through its lifecycle; it cannot be set or changed via the API. */
		lifecycle_status?: string | null;
		/** Registration status of the event */
		registration_status?: string | null;
		/** When the event was created (UTC) */
		created_at?: string | null;
		/** When the event was last updated (UTC) */
		updated_at?: string | null;
		/** Link for the audience to join the event */
		audience_link?: string | null;
		/** Link for the host to manage the event */
		host_link?: string | null;
		/** Link for panelists to join the event */
		panelist_link?: string | null;
		/** URL of the webinar's custom thumbnail image, or null if no custom thumbnail has been set */
		thumbnail_url?: string | null;
		/** The folder (project) this webinar belongs to */
		folder?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** The series this webinar belongs to, or null if it is not part of a series */
		series?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	}>;
	'webinars.update': {
		/** The hashed ID of the webinar */
		id?: string | null;
		/** The hashed ID of the webinar. Identical to `id`, named to match every other Wistia resource. */
		hashed_id?: string | null;
		/** The title of the webinar */
		title?: string | null;
		/** The description of the webinar */
		description?: string | null;
		/** The scheduled start time in W3C format with timezone */
		scheduled_for?: string | null;
		/** Duration of the webinar in minutes */
		event_duration?: number | null;
		/** The IANA time zone identifier the webinar is scheduled in */
		time_zone?: string | null;
		/** The current lifecycle status of the webinar. This is a read-only, system-managed field that Wistia updates as the event moves through its lifecycle; it cannot be set or changed via the API. */
		lifecycle_status?: string | null;
		/** Registration status of the event */
		registration_status?: string | null;
		/** When the event was created (UTC) */
		created_at?: string | null;
		/** When the event was last updated (UTC) */
		updated_at?: string | null;
		/** Link for the audience to join the event */
		audience_link?: string | null;
		/** Link for the host to manage the event */
		host_link?: string | null;
		/** Link for panelists to join the event */
		panelist_link?: string | null;
		/** URL of the webinar's custom thumbnail image, or null if no custom thumbnail has been set */
		thumbnail_url?: string | null;
		/** The folder (project) this webinar belongs to */
		folder?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** The series this webinar belongs to, or null if it is not part of a series */
		series?: {
			/** A unique alphanumeric identifier for the record. */
			id?: string | null;
			/** A URL for fetching all the records of the given record type. You can pass hashed_ids as a param with multiple values to do a batch fetch for this records type. */
			index_url?: string | null;
			/** A URL that can be used to fetch this record. */
			url?: string | null;
		} | null;
		/** A cursor for stable pagination based on current `sort_by` order. You can pass this to `cursor[before]` or `cursor[after]` as a parameter to fetch the records before or after this record in the same sort order. This is only populated if records were fetched with `cursor[enabled]`, or… */
		cursor?: string | null;
	};
};
