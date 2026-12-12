// Generated from Circleso's OpenAPI spec (https://api-headless.circle.so/api/admin/v2/swagger.yaml,
// fetched 2026-12-12); circleso-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type CirclesoJsonValue =
	| null
	| boolean
	| number
	| string
	| CirclesoJsonValue[]
	| { [key: string]: CirclesoJsonValue | undefined };

export const CIRCLESO_OPERATION_IDS = [
	'accessGroupMembers.add',
	'accessGroupMembers.get',
	'accessGroupMembers.list',
	'accessGroupMembers.remove',
	'accessGroups.archive',
	'accessGroups.create',
	'accessGroups.list',
	'accessGroups.unarchive',
	'accessGroups.update',
	'comments.create',
	'comments.delete',
	'comments.get',
	'comments.list',
	'community.get',
	'community.update',
	'contactNotes.create',
	'contactNotes.list',
	'courseProgress.update',
	'courseSections.create',
	'courseSections.delete',
	'courseSections.get',
	'courseSections.list',
	'courseSections.update',
	'directoryFilterControls.create',
	'directoryFilterControls.delete',
	'directoryFilterControls.get',
	'directoryFilterControls.list',
	'directoryFilterControls.update',
	'directoryFilters.get',
	'embeds.create',
	'embeds.get',
	'eventAttendees.create',
	'eventAttendees.delete',
	'eventAttendees.list',
	'events.create',
	'events.delete',
	'events.duplicate',
	'events.get',
	'events.list',
	'events.update',
	'flaggedContent.approve',
	'flaggedContent.create',
	'flaggedContent.list',
	'flaggedContent.reject',
	'forms.create',
	'forms.delete',
	'forms.duplicate',
	'forms.get',
	'forms.list',
	'forms.listSubmissions',
	'forms.submit',
	'forms.update',
	'gamification.getLeaderboard',
	'imagePosts.create',
	'imagePosts.delete',
	'imagePosts.duplicate',
	'imagePosts.get',
	'imagePosts.list',
	'leads.create',
	'leads.delete',
	'lessons.create',
	'lessons.delete',
	'lessons.get',
	'lessons.list',
	'lessons.reorder',
	'lessons.update',
	'live.listRooms',
	'locations.search',
	'memberAccessGroups.list',
	'memberSpaces.list',
	'memberTags.create',
	'memberTags.delete',
	'memberTags.get',
	'memberTags.list',
	'memberTags.update',
	'members.ban',
	'members.create',
	'members.deactivate',
	'members.delete',
	'members.get',
	'members.list',
	'members.search',
	'members.update',
	'messages.create',
	'pageProfileFields.list',
	'postFollowers.remove',
	'posts.create',
	'posts.delete',
	'posts.get',
	'posts.getSummary',
	'posts.list',
	'posts.update',
	'profileFields.archive',
	'profileFields.create',
	'profileFields.delete',
	'profileFields.list',
	'profileFields.unarchive',
	'profileFields.update',
	'reviews.get',
	'reviews.getSummary',
	'reviews.list',
	'search.list',
	'segments.create',
	'segments.delete',
	'segments.duplicate',
	'segments.list',
	'segments.update',
	'spaceGroupMembers.add',
	'spaceGroupMembers.get',
	'spaceGroupMembers.list',
	'spaceGroupMembers.remove',
	'spaceGroups.create',
	'spaceGroups.delete',
	'spaceGroups.get',
	'spaceGroups.list',
	'spaceGroups.update',
	'spaceMembers.add',
	'spaceMembers.get',
	'spaceMembers.list',
	'spaceMembers.remove',
	'spaces.create',
	'spaces.delete',
	'spaces.get',
	'spaces.list',
	'spaces.update',
	'taggedMembers.create',
	'taggedMembers.delete',
	'taggedMembers.get',
	'taggedMembers.list',
	'topics.create',
	'topics.delete',
	'topics.get',
	'topics.list',
	'topics.update',
	'workflows.activate',
	'workflows.deactivate',
	'workflows.duplicate',
	'workflows.get',
	'workflows.list',
] as const;

export type CirclesoOperationId = (typeof CIRCLESO_OPERATION_IDS)[number];

/** Who the segment includes. The selected_members rule type isn't supported through the API. */
export type CirclesoCommunitySegmentRulesParamsInput = {
	/** Audience type of the segment: all_contacts, all_members, or custom_filters (filtered by rules). */
	rule_type: 'all_contacts' | 'all_members' | 'custom_filters';
	/** The segment's filters. Each item has a key, a value and an optional filter_type. */
	rules: Array<{
		key: string;
		value: string | boolean;
		id?: string;
		filter_type?:
			| 'is'
			| 'is_not'
			| 'contains'
			| 'does_not_contain'
			| 'gt'
			| 'lt'
			| 'eq';
	}>;
};

export type CirclesoFormElementInput = {
	/** ID of an existing element to update. Omit to create a new element. */
	id?: number | null;
	/** Order of the element in the form, starting at 0. */
	position?: number;
	/** Element type: text, field, button, or layout. Cannot be changed on an existing element. */
	type?: 'text' | 'field' | 'button' | 'layout';
	/** ID of the layout element this element is nested in. New elements take their parent from where they are nested in children. */
	parent_element_id?: number | null;
	/** Element-specific attributes, by type. text: text_type (title, subtitle or paragraph) and value. field: field_type (contact_email, contact_name, short_answer, long_answer, single_choice, multiple_choice, dropdown, number, email or link), label, placeholder, required, hidden, options (the list of… */
	attributes?: Record<string, CirclesoJsonValue>;
	/** Child elements nested within this element. Each child follows the same structure as a form_element and can be nested recursively. */
	children?: Array<Record<string, CirclesoJsonValue>>;
};

/** Message content in Circle's rich text format, a TipTap document under body. See https://api.circle.so/get-started/concepts/rich-text-body for the structure. */
export type CirclesoRichTextBodyInput = {
	body?: {
		type?: string;
		content?: Array<{
			type: string;
			content: Array<{
				text?: string | null;
				type: string;
				circle_ios_fallback_text?: string | null;
				attrs?: {
					sgid: string;
					href?: string | null;
					target?: string | null;
				};
				marks?: Array<{
					type?: string;
					attrs?: {
						href?: string;
						target?: string;
					};
				}> | null;
			}>;
		}>;
	};
	circle_ios_fallback_text?: string;
	attachments?: Array<Record<string, CirclesoJsonValue>>;
	inline_attachments?: Array<Record<string, CirclesoJsonValue>>;
	sgids_to_object_map?: Record<string, CirclesoJsonValue>;
	format?: string;
	community_members?: Array<Record<string, CirclesoJsonValue>>;
	entities?: Array<Record<string, CirclesoJsonValue>>;
	group_mentions?: Array<Record<string, CirclesoJsonValue>>;
	polls?: Array<Record<string, CirclesoJsonValue>>;
} | null;

/** Image gallery block for basic posts. Upload each image through direct uploads, then reference its signed_id here. Image URLs, dimensions and variants are returned in inline_attachments, matched by signed_id. */
export type CirclesoTiptapGalleryNodeInput = {
	type: 'gallery';
	attrs: {
		/** Frame shared by every image: square (1:1), portrait (4:5) or landscape (16:9). Images are expected to be cropped to this ratio already. */
		format: 'square' | 'portrait' | 'landscape';
		/** Images in display order. Each must be an image file uploaded to this community. */
		images: Array<{
			/** signed_id returned by direct uploads */
			signed_id: string;
		}>;
	};
};

/** A Tiptap node. Basic posts also accept the typed image gallery node. */
export type CirclesoTiptapNodeInput =
	| CirclesoTiptapGalleryNodeInput
	| {
			type?: string;
			text?: string | null;
			marks?: Array<Record<string, CirclesoJsonValue>>;
			attrs?: Record<string, CirclesoJsonValue>;
			content?: CirclesoTiptapNodeInput[] | null;
	  };

export type CirclesoArrayFilterTypeConfiguration =
	CirclesoBaseFilterInputType & {
		/** Array input type identifier */
		input_type?: string | null;
		payload?: {
			/** Available array options */
			options?: Array<CirclesoArrayOption> | null;
			/** Available filter types for array filters */
			filter_types?: Array<CirclesoArrayFilterTypes> | null;
			/** Mode of the array filter */
			mode?: string | null;
			/** Additional parameters (flexible object) */
			additional_params?: Record<string, CirclesoJsonValue> | null;
		} | null;
	};

/** Available array filter types */
export type CirclesoArrayFilterTypes = string;

export type CirclesoArrayOption = {
	/** Display text for the option */
	text?: string | null;
	/** Option value */
	value?: (string | number) | null;
	/** The group the option should be shown in, can be null */
	group?: string | null;
};

export type CirclesoAsyncSearchFilterTypeConfiguration =
	CirclesoBaseFilterInputType & {
		/** Async search input type identifier */
		input_type?: string | null;
		payload?: {
			/** Available filter types for array filters */
			filter_types?: Array<CirclesoArrayFilterTypes> | null;
			/** Mode of the array filter */
			mode?: string | null;
			/** URL to fetch the async search options */
			url?: string | null;
		} | null;
	};

export type CirclesoBaseFilterInputType = {
	/** Type of the filter */
	type?: string | null;
	/** Unique identifier for the filter */
	key?: string | null;
	/** Display label for the filter */
	label?: string | null;
	/** Icon identifier for the filter */
	icon?: string | null;
	/** Whether multiple selections are allowed */
	allow_multiple?: boolean | null;
	/** Whether the filter is pinned */
	pinned?: boolean | null;
	/** Whether the filter is visible by default */
	visible_by_default?: boolean | null;
	/** Whether admins can customize this filter */
	customizable?: boolean | null;
	/** The group this filter belongs to. Filters are ordered by group first, then within a group by the admin's saved order */
	filter_group?: CirclesoFilterGroups | null;
	/** Whether the filter is currently enabled (customize contexts only) */
	enabled?: boolean | null;
	/** The persisted or default FilterKit::Control for this filter (customize contexts only) */
	filter_kit_control?: CirclesoFilterKitControl | null;
};

/** Search params the client must send with every request for this surface */
export type CirclesoBaseSearchParams = {
	/** Whether members without a name are excluded */
	exclude_empty_name?: boolean | null;
	/** Member status to scope the search to */
	status?: string | null;
	/** Order clause, keyed by sortable field */
	order?: Record<string, CirclesoJsonValue> | null;
	/** Filters that are always applied on this surface */
	filters?: Array<CirclesoBaseSearchParamsFilter> | null;
};

export type CirclesoBaseSearchParamsFilter = {
	id?: string | null;
	key?: string | null;
	value?: (string | boolean) | null;
};

export type CirclesoBooleanFilterTypeConfiguration =
	CirclesoBaseFilterInputType & {
		/** Boolean input type identifier */
		input_type?: string | null;
		/** No payload required for boolean filters */
		payload?: Record<string, CirclesoJsonValue> | null;
	};

/** These are the allowed configurations */
export type CirclesoConfiguration =
	| CirclesoStringFilterTypeConfiguration
	| CirclesoBooleanFilterTypeConfiguration
	| CirclesoRadioFilterTypeConfiguration
	| CirclesoArrayFilterTypeConfiguration
	| CirclesoNearMeFilterTypeConfiguration
	| CirclesoPresetFilterTypeConfiguration
	| CirclesoLocationFilterTypeConfiguration
	| CirclesoSearchFilterTypeConfiguration
	| CirclesoNumberFilterTypeConfiguration
	| CirclesoAsyncSearchFilterTypeConfiguration
	| CirclesoDaysAgoFilterTypeConfiguration
	| CirclesoNumberRangeFilterTypeConfiguration;

export type CirclesoDaysAgoFilterTypeConfiguration =
	CirclesoBaseFilterInputType & {
		/** Days ago input type identifier */
		input_type?: string | null;
		payload?: {
			/** Available filter types for days ago filters */
			filter_types?: Array<CirclesoDaysAgoFilterTypes> | null;
		} | null;
	};

/** Available days ago filter types */
export type CirclesoDaysAgoFilterTypes = string;

/** Groups scope ordering — filters are only sorted relative to others in the same group. Returned in a fixed order: global, presets, profile */
export type CirclesoFilterGroups = string;

export type CirclesoFilterKitControl = {
	id?: number | null;
	community_id?: number | null;
	space_id?: number | null;
	profile_field_id?: number | null;
	key?: string | null;
	filter_type?: string | null;
	enabled?: boolean | null;
	sort_key?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	profile_field?: {
		id?: number | null;
		key?: string | null;
		label?: string | null;
	} | null;
	space?: {
		id?: number | null;
		name?: string | null;
	} | null;
};

/** This is the root object */
export type CirclesoFilterResponse = {
	filter_configurations?: Array<CirclesoConfiguration> | null;
	/** Whether member filtering is enabled for this surface */
	enabled?: boolean | null;
	base_search_params?: CirclesoBaseSearchParams | null;
};

export type CirclesoLocationFilterTypeConfiguration =
	CirclesoBaseFilterInputType & {
		/** Location input type identifier */
		input_type?: string | null;
		payload?: {
			location_search_options?: CirclesoLocationSearchOptions | null;
			/** Render mode for the location filter. If inlined, the location search options will be displayed inline. If popover, the location search options will be displayed in a popover. */
			mode?: string | null;
		} | null;
	};

export type CirclesoLocationSearchOptions = {
	/** Location search key */
	key?: string | null;
	source?: CirclesoLocationSources | null;
};

/** Available location data sources */
export type CirclesoLocationSources = string;

export type CirclesoNearMeCommunityMemberProfileField = {
	/** Profile field identifier */
	id?: number | null;
	/** Profile field text */
	text?: string | null;
};

export type CirclesoNearMeFilterTypeConfiguration =
	CirclesoBaseFilterInputType & {
		/** Near me input type identifier */
		input_type?: string | null;
		payload?: {
			location_search_options?: CirclesoLocationSearchOptions | null;
			/** Whether to require more precise location from user */
			require_user_to_provide_more_precise_location?: boolean | null;
			/** Near me location filter values */
			near_me_location_filter_values?: CirclesoNearMeLocationFilterValues | null;
			/** Community member profile field */
			community_member_profile_field?: CirclesoNearMeCommunityMemberProfileField | null;
		} | null;
	};

export type CirclesoNearMeLocationFilterValues = {
	source?: CirclesoLocationSources | null;
	/** Location identifier */
	id?: string | null;
	/** Location name */
	name?: string | null;
};

export type CirclesoNumberFilterOptions = {
	id?: number | null;
	format?: string | null;
	decimal?: number | null;
	position?: string | null;
	text?: string | null;
};

export type CirclesoNumberFilterTypeConfiguration =
	CirclesoBaseFilterInputType & {
		/** Number input type identifier */
		input_type?: string | null;
		payload?: {
			/** Available filter types for number filters */
			filter_types?: Array<CirclesoNumberFilterTypes> | null;
			/** Additional parameters for the filter */
			additional_params?: Record<string, CirclesoJsonValue> | null;
			number_options?: CirclesoNumberFilterOptions | null;
		} | null;
	};

/** Available number filter types */
export type CirclesoNumberFilterTypes = string;

export type CirclesoNumberRangeFilterTypeConfiguration =
	CirclesoBaseFilterInputType & {
		/** Number range input type identifier */
		input_type?: string | null;
		payload?: {
			/** Available filter types for number range filters */
			filter_types?: Array<CirclesoNumberRangeFilterTypes> | null;
			/** Minimum value for the number range */
			min?: number | null;
			/** Maximum value for the number range */
			max?: number | null;
		} | null;
	};

/** Available number range filter types */
export type CirclesoNumberRangeFilterTypes = string;

export type CirclesoPresetFilterTypeConfiguration =
	CirclesoBaseFilterInputType & {
		/** Preset input type identifier */
		input_type?: string | null;
		payload?: {
			/** Preset parameters (flexible object) */
			preset_params?: Record<string, CirclesoJsonValue> | null;
		} | null;
	};

export type CirclesoRadioFilterTypeConfiguration =
	CirclesoBaseFilterInputType & {
		/** Radio input type identifier */
		input_type?: string | null;
		payload?: {
			/** Available radio button options */
			options?: Array<CirclesoRadioOption> | null;
		} | null;
	};

export type CirclesoRadioOption = {
	/** Option key */
	key?: string | null;
	/** Option value */
	value?: (string | number) | null;
};

export type CirclesoSearchFilterTypeConfiguration =
	CirclesoBaseFilterInputType & {
		/** Search input type identifier */
		input_type?: string | null;
		/** No payload required for search filters */
		payload?: Record<string, CirclesoJsonValue> | null;
	};

export type CirclesoStringFilterTypeConfiguration =
	CirclesoBaseFilterInputType & {
		/** String input type identifier */
		input_type?: string | null;
		payload?: {
			/** Available filter types for string filters */
			filter_types?: Array<CirclesoStringFilterTypes> | null;
			/** Additional parameters for the filter */
			additional_params?: Record<string, CirclesoJsonValue> | null;
		} | null;
	};

/** Available string filter types */
export type CirclesoStringFilterTypes = string;

export type CirclesoAccessGroup = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	status?: string | null;
	community_id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type CirclesoAccessGroupCommunityMember = {
	id?: number | null;
	access_group_id?: number | null;
	community_member_id?: number | null;
	community_id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	community_member?: {
		name?: string | null;
		email?: string | null;
	} | null;
};

export type CirclesoAccessGroupCommunityMembers = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoAccessGroupCommunityMember> | null;
};

export type CirclesoAccessGroups = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoAccessGroup> | null;
};

export type CirclesoAdvancedSearchResults = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<
		| CirclesoAdvancedSearchedPost
		| CirclesoAdvancedSearchedComment
		| CirclesoAdvancedSearchedLesson
		| CirclesoAdvancedSearchedSpace
		| CirclesoAdvancedSearchedCommunityMember
		| CirclesoAdvancedSearchedGroupMention
	> | null;
};

export type CirclesoAdvancedSearchedComment = {
	id?: number | null;
	type?: string | null;
	body?: string | null;
	url?: string | null;
	post_id?: number | null;
	post_slug?: string | null;
	post_name?: string | null;
	space_id?: number | null;
	space_slug?: string | null;
	parent_comment_id?: number | null;
	highlighted_body?: string | null;
	author?: {
		name?: string | null;
		avatar_url?: string | null;
		community_member_id?: number | null;
	} | null;
};

export type CirclesoAdvancedSearchedCommunityMember = {
	type?: string | null;
	id?: number | null;
	name?: string | null;
	email?: string | null;
	headline?: string | null;
	avatar_url?: string | null;
	bio?: string | null;
	public_uid?: string | null;
	location?: string | null;
	user_id?: number | null;
	highlighted_name?: string | null;
	sgid?: string | null;
};

export type CirclesoAdvancedSearchedGroupMention = {
	id?: number | null;
	type?: string | null;
	name?: string | null;
	mention_type?: string | null;
	mention_scope?: string | null;
	highlighted_name?: string | null;
	sgid?: string | null;
};

export type CirclesoAdvancedSearchedLesson = {
	id?: number | null;
	type?: string | null;
	name?: string | null;
	body?: string | null;
	status?: string | null;
	section_name?: string | null;
	section_id?: number | null;
	created_at?: string | null;
	highlighted_name?: string | null;
	highlighted_body?: string | null;
	sgid?: string | null;
	space?: CirclesoSpaceBasicInfo | null;
};

export type CirclesoAdvancedSearchedPost = {
	id?: number | null;
	type?: string | null;
	name?: string | null;
	slug?: string | null;
	url?: string | null;
	created_at?: string | null;
	status?: string | null;
	highlighted_name?: string | null;
	cover_image_url?: string | null;
	body?: string | null;
	highlighted_body?: string | null;
	sgid?: string | null;
	starts_at?: string | null;
	author?: {
		name?: string | null;
		avatar_url?: string | null;
		community_member_id?: number | null;
	} | null;
	space?: CirclesoSpaceBasicInfo | null;
};

export type CirclesoAdvancedSearchedSpace = CirclesoSpaceBasicInfo & {
	type?: string | null;
	highlighted_name?: string | null;
	sgid?: string | null;
	space_type?: string | null;
};

export type CirclesoAiSummary = {
	overview?: string | null;
	content?: string | null;
};

export type CirclesoBasicPost = {
	id?: number | null;
	status?: string | null;
	name?: string | null;
	tiptap_body?: {
		body?: {
			type?: string | null;
			content?: Array<Record<string, CirclesoJsonValue>> | null;
		} | null;
		circle_ios_fallback_text?: string | null;
		attachments?: Array<CirclesoJsonValue> | null;
		inline_attachments?: Array<CirclesoJsonValue> | null;
		sgids_to_object_map?: Record<string, CirclesoJsonValue> | null;
		format?: string | null;
		community_members?: Array<CirclesoSharedCommunityMember> | null;
		entities?: Array<CirclesoJsonValue> | null;
		group_mentions?: Array<CirclesoJsonValue> | null;
		polls?: Array<CirclesoJsonValue> | null;
	} | null;
	body?: {
		id?: number | null;
		name?: string | null;
		body?: string | null;
		record_type?: string | null;
		record_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
	slug?: string | null;
	url?: string | null;
	space_name?: string | null;
	space_slug?: string | null;
	space_id?: number | null;
	user_id?: number | null;
	user_email?: string | null;
	user_name?: string | null;
	comments_count?: number | null;
	community_id?: number | null;
	hide_meta_info?: boolean | null;
	user_avatar_url?: string | null;
	published_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	cover_image?: string | null;
	cover_image_url?: string | null;
	cardview_thumbnail?: string | null;
	cardview_thumbnail_url?: string | null;
	is_pinned?: boolean | null;
	is_comments_enabled?: boolean | null;
	is_comments_closed?: boolean | null;
	is_liking_enabled?: boolean | null;
	flagged_for_approval_at?: string | null;
	custom_html?: string | null;
	likes_count?: number | null;
	topics?: Array<number> | null;
	member_posts_count?: number | null;
	member_comments_count?: number | null;
	member_likes_count?: number | null;
};

export type CirclesoBasicPostCreatedResponse = {
	message?: string | null;
	post?: CirclesoBasicPost | null;
};

export type CirclesoBasicPostDeletedResponse = {
	success?: boolean | null;
	message?: string | null;
};

export type CirclesoBasicPostUpdatedResponse = {
	success?: boolean | null;
	message?: string | null;
	post?: CirclesoBasicPost | null;
};

export type CirclesoComment = {
	id?: number | null;
	parent_comment_id?: number | null;
	flagged_for_approval_at?: string | null;
	created_at?: string | null;
	body?: {
		id?: number | null;
		name?: string | null;
		body?: string | null;
		record_type?: string | null;
		record_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
	user?: {
		id?: number | null;
		name?: string | null;
		avatar_url?: string | null;
		email?: string | null;
	} | null;
	post?: {
		id?: number | null;
		name?: string | null;
		slug?: string | null;
	} | null;
	space?: {
		id?: number | null;
		name?: string | null;
		slug?: string | null;
	} | null;
	replies_count?: number | null;
	replies?: Array<CirclesoComment> | null;
	url?: string | null;
	community_id?: number | null;
	likes_count?: number | null;
	user_posts_count?: number | null;
	user_comments_count?: number | null;
	user_likes_count?: number | null;
	author_type?: string | null;
};

export type CirclesoCommentsList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoComment> | null;
};

export type CirclesoCommunity = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	name?: string | null;
	locale?: string | null;
	slug?: string | null;
	allow_signups_to_public_community?: boolean | null;
	community_switcher_enabled?: boolean | null;
	custom_cta_for_share_links?: boolean | null;
	locked_post_cta_heading?: string | null;
	locked_post_cta_body?: string | null;
	locked_post_cta_button_text?: string | null;
	locked_post_cta_button_url?: string | null;
	custom_tos_enabled?: boolean | null;
	custom_tos?: string | null;
	default_existing_member_space_id?: number | null;
	default_logged_out_space_id?: number | null;
	default_new_member_space_id?: number | null;
	default_search_sorting?: string | null;
	is_private?: boolean | null;
	private_signup_link_label?: string | null;
	private_signup_link_url?: string | null;
	reply_to_email?: string | null;
	white_label?: boolean | null;
	weekly_digest_enabled?: boolean | null;
	digest_subject?: string | null;
	digest_intro?: string | null;
	digests_hide_posts?: boolean | null;
	digests_hide_comments?: boolean | null;
	digests_hide_stats?: boolean | null;
	digests_hide_members?: boolean | null;
	prefs?: {
		has_posts?: boolean | null;
		has_spaces?: boolean | null;
		brand_color?: {
			light?: string | null;
			dark?: string | null;
		} | null;
		brand_text_color?: {
			light?: string | null;
			dark?: string | null;
		} | null;
		has_invited_member?: boolean | null;
	} | null;
	community_setting?: {
		id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		ios_app_enabled?: boolean | null;
		show_ios_app_banner?: boolean | null;
		deactivate_account_enabled?: boolean | null;
		allow_profile_search_indexing?: boolean | null;
		truncate_post_body_in_email_notifications?: boolean | null;
		hide_emails_on_member_profiles?: boolean | null;
		allow_members_to_go_live?: boolean | null;
		enforce_otp_for_signup?: boolean | null;
		community_activity_notifications_email_enabled?: boolean | null;
		community_activity_notifications_in_app_enabled?: boolean | null;
		desktop_app_community_visibility_enabled?: boolean | null;
		allow_moderator_csv_download?: boolean | null;
		member_media_uploads_enabled?: boolean | null;
		default_space_ids?: Array<number> | null;
		default_logged_out_redirect_type?: string | null;
		default_logged_out_redirect_id?: number | null;
	} | null;
};

export type CirclesoCommunityLead = {
	id?: number | null;
	name?: string | null;
	type?: string | null;
	email?: string | null;
	created_at?: string | null;
	member_tags?: Array<CirclesoMemberTag> | null;
	sqid?: string | null;
	public_uid?: string | null;
};

export type CirclesoCommunityMember = {
	id?: number | null;
	first_name?: string | null;
	last_name?: string | null;
	email?: string | null;
	headline?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	community_id?: number | null;
	last_seen_at?: string | null;
	profile_confirmed_at?: string | null;
	/** Effective "member since" / joined date, which an admin can override. [PREVIEW - Only returned for communities with the member-since override beta.] */
	member_since?: string | null;
	/** Whether an admin has overridden member_since. [PREVIEW - Only returned for communities with the member-since override beta.] */
	member_since_overridden?: boolean | null;
	/** Whether the member is individually flagged for approval on new posts and comments subject to moderation. Other moderation rules can also require approval */
	is_flagged?: boolean | null;
	/** Member preferences that update_community_member can change. An unset preference is false */
	preferences?: {
		/** The member's own direct messaging preference */
		messaging_enabled?: boolean | null;
		/** Whether an admin allows this member to use direct messaging */
		messaging_enabled_by_admin?: boolean | null;
		/** The member's preference for showing their email to other members. The community can hide emails even when this is true */
		make_my_email_public?: boolean | null;
		/** Whether the member is shown in the member directory */
		visible_in_member_directory?: boolean | null;
	} | null;
	profile_url?: string | null;
	public_uid?: string | null;
	avatar_url?: string | null;
	user_id?: number | null;
	name?: string | null;
	/** Timestamp the member accepted their invitation or terms, formatted as `"YYYY-MM-DD HH:MM:SS UTC"`. Empty string for members who have not yet accepted (e.g. invited members). Note: not ISO-8601; do not parse as a strict date-time. */
	accepted_invitation?: string | null;
	active?: boolean | null;
	sso_provider_user_id?: string | null;
	flattened_profile_fields?: Record<string, CirclesoJsonValue> | null;
	posts_count?: number | null;
	comments_count?: number | null;
	member_tags?: Array<{
		id?: number | null;
		name?: string | null;
	}> | null;
	/** Full definition and value of every profile field. Omitted when include_profile_fields is false */
	profile_fields?: Array<{
		id?: number | null;
		label?: string | null;
		field_type?: string | null;
		key?: string | null;
		placeholder?: string | null;
		description?: string | null;
		required?: boolean | null;
		platform_field?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
		community_member_profile_field?: {
			id?: number | null;
			text?: string | null;
			textarea?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			display_value?: (string | Array<string>) | null;
			community_member_choices?: Array<{
				id?: number | null;
				profile_field_choice?: {
					id?: number | null;
					value?: string | null;
				} | null;
			}> | null;
		} | null;
		number_options?: Record<string, CirclesoJsonValue> | null;
		choices?: Array<{
			id?: number | null;
			value?: string | null;
			sort_key?: number | null;
		}> | null;
		pages?: Array<{
			id?: number | null;
			name?: string | null;
			position?: number | null;
			visible?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	}> | null;
	gamification_stats?: {
		community_member_id?: number | null;
		total_points?: number | null;
		current_level?: number | null;
		current_level_name?: string | null;
		points_to_next_level?: number | null;
		level_progress?: number | null;
	} | null;
	activity_score?: {
		activity_score?: string | null;
		presence?: string | null;
		participation?: string | null;
		contribution?: string | null;
		connection?: string | null;
	} | null;
};

export type CirclesoCommunityMemberAccessGroup = {
	id?: number | null;
	name?: string | null;
	status?: string | null;
	community_id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	description?: string | null;
};

export type CirclesoCommunityMemberAccessGroups = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoCommunityMemberAccessGroup> | null;
};

export type CirclesoCommunityMemberCreated = {
	message?: string | null;
	community_member?: CirclesoCommunityMember | null;
};

export type CirclesoCommunityMemberList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoCommunityMember> | null;
};

export type CirclesoCommunityReview = {
	id?: number | null;
	rating?: number | null;
	description?: string | null;
	created_at?: string | null;
	source?: string | null;
	tags?: Array<{
		key?: string | null;
		label?: string | null;
		rating_bucket?: string | null;
	}> | null;
	reviewer?: {
		name?: string | null;
		avatar_url?: string | null;
		headline?: string | null;
		community_member_id?: number | null;
		is_member?: boolean | null;
	} | null;
};

export type CirclesoCommunityReviewsList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoCommunityReview> | null;
};

export type CirclesoCommunityReviewsSummary = {
	reviews_count?: number | null;
	average_rating?: string | null;
	rating_distribution?: Record<string, CirclesoJsonValue> | null;
	computed_at?: string | null;
};

export type CirclesoCommunitySegment = {
	id?: number | null;
	title?: string | null;
	rules?: CirclesoContactSearchRulesSchema | null;
	visible?: boolean | null;
	/** Number of contacts in the segment. Null for selected_members segments, which aren't counted. */
	audience_count?: number | null;
	/** When the segment was archived. Null for active segments. */
	archived_at?: string | null;
	created_by?: {
		id?: number | null;
		name?: string | null;
		email?: string | null;
		avatar_url?: string | null;
		public_uid?: string | null;
	} | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type CirclesoCommunitySegmentsList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoCommunitySegment> | null;
};

export type CirclesoContactNote = {
	id?: number | null;
	contact_id?: number | null;
	author_id?: number | null;
	community_id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	tiptap_body?: Record<string, CirclesoJsonValue> | null;
	/** The community member who wrote the note. Returned when creating a note; not included in list responses. */
	author?: {
		id?: number | null;
		name?: string | null;
	} | null;
	policies?: {
		can_edit?: boolean | null;
		can_destroy?: boolean | null;
	} | null;
};

export type CirclesoContactNotesList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoContactNote> | null;
};

export type CirclesoContactSearchRulesSchema = {
	/** Audience type of the segment: all_contacts, all_members, custom_filters (filtered by rules), or selected_members (an explicit member list in rules). */
	rule_type?: string | null;
	/** The segment's rules. For filters, each item has a key, a value and an optional filter_type. For selected_members, each item has an email and a community_member_id. */
	rules?:
		| (
				| Array<{
						key?: string | null;
						value?: (string | boolean) | null;
						id?: string | null;
						filter_type?: string | null;
				  }>
				| Array<{
						email?: string | null;
						community_member_id?: number | null;
				  }>
		  )
		| null;
};

export type CirclesoCourseLesson = {
	id?: number | null;
	name?: string | null;
	status?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	section_id?: number | null;
	is_comments_enabled?: boolean | null;
	is_featured_media_enabled?: boolean | null;
	is_featured_media_download_enabled?: boolean | null;
	body_html?: string | null;
	space_id?: number | null;
	thumbnail?: Record<string, CirclesoJsonValue> | null;
	featured_media?: Record<string, CirclesoJsonValue> | null;
};

export type CirclesoCourseLessonsList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoCourseLesson> | null;
};

export type CirclesoCourseSection = {
	id?: number | null;
	name?: string | null;
	space_id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type CirclesoCourseSectionsList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoCourseSection> | null;
};

export type CirclesoEmbed = {
	id?: number | null;
	url?: string | null;
	sgid?: string | null;
	type?: string | null;
	embed_type?: string | null;
	embed_provider?: string | null;
	circle_embed_url?: string | null;
	html?: string | null;
	title?: string | null;
	width?: number | null;
	height?: number | null;
	version?: string | null;
	author_url?: string | null;
	author_name?: string | null;
	description?: string | null;
	provider_url?: string | null;
	provider_name?: string | null;
	thumbnail_url?: string | null;
	thumbnail_width?: number | null;
	thumbnail_height?: number | null;
};

export type CirclesoEvent = {
	id?: number | null;
	name?: string | null;
	/** Persisted publication status. Event lists include published events only; duplicates are drafts. */
	status?: string | null;
	slug?: string | null;
	user_id?: number | null;
	community_member_id?: number | null;
	created_at?: string | null;
	hide_meta_info?: boolean | null;
	confirmation_message_title?: string | null;
	confirmation_message_button_title?: string | null;
	confirmation_message_button_link?: string | null;
	confirmation_message_description?: string | null;
	in_person_location?: string | null;
	host?: string | null;
	comments_count?: number | null;
	duration_in_seconds?: number | null;
	enable_custom_thank_you_message?: boolean | null;
	send_in_app_notification_confirmation?: boolean | null;
	rsvp_disabled?: boolean | null;
	send_email_confirmation?: boolean | null;
	send_email_reminder?: boolean | null;
	send_in_app_notification_reminder?: boolean | null;
	virtual_location_url?: string | null;
	starts_at?: string | null;
	location_type?: string | null;
	hide_attendees?: boolean | null;
	ends_at?: string | null;
	updated_at?: string | null;
	hide_location_from_non_attendees?: boolean | null;
	space?: {
		id?: number | null;
		slug?: string | null;
		name?: string | null;
		community_id?: number | null;
	} | null;
	body?: string | null;
	url?: string | null;
	member_email?: string | null;
	member_name?: string | null;
	member_avatar_url?: string | null;
	zapier_display_title?: string | null;
	likes_count?: number | null;
	cover_image_url?: string | null;
	meta_tag_attributes?: {
		meta_title?: string | null;
		meta_description?: string | null;
		opengraph_title?: string | null;
		opengraph_description?: string | null;
		opengraph_image?: string | null;
	} | null;
	topics?: Array<number> | null;
};

export type CirclesoEventAttendee = {
	id?: number | null;
	event_id?: number | null;
	community_member_id?: number | null;
	contact_id?: number | null;
	contact_type?: string | null;
	rsvp_status?: string | null;
	event_name?: string | null;
	member_name?: string | null;
	member_email?: string | null;
	member_avatar_url?: string | null;
	headline?: string | null;
	rsvp_date?: string | null;
	/** Included when attendance is requested; null when attendance is unavailable. Participation in this event occurrence determines attendance independently of RSVP. */
	live_attendance?: string | null;
};

export type CirclesoEventAttendeesList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	/** Included when attendance is requested. Indicates whether attendance data is available for this event occurrence. Recent attendance updates may take time to appear. */
	live_attendance_available?: boolean | null;
	records?: Array<CirclesoEventAttendee> | null;
};

export type CirclesoEventList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoEvent> | null;
};

export type CirclesoFilterKitControlsList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoFilterKitControl> | null;
};

export type CirclesoFlaggedContent = {
	id?: number | null;
	status?: string | null;
	reported_reason_type?: string | null;
	reported_reason_body?: string | null;
	reported_at?: string | null;
	action_taken_at?: string | null;
	action_reason_body?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	content_id?: number | null;
	content_type?: string | null;
	content_authored_by_id?: number | null;
	content_authored_by_name?: string | null;
	content_authored_by_email?: string | null;
	reported_by_id?: number | null;
	reported_by_name?: string | null;
	reported_by_email?: string | null;
	action_by_id?: number | null;
	action_by_name?: string | null;
	action_by_email?: string | null;
};

export type CirclesoFlaggedContentsList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoFlaggedContent> | null;
};

export type CirclesoForm = {
	id?: number | null;
	uid?: string | null;
	after_submission_action?: string | null;
	embed_display_format?: string | null;
	popup_delay?: number | null;
	popup_frequency?: number | null;
	name?: string | null;
	redirect_url?: string | null;
	status?: string | null;
	thank_you_page_body?: string | null;
	thank_you_page_title?: string | null;
	updated_at?: string | null;
	submissions_count?: number | null;
	/** The form's element tree, in display order. Returned when fetching, creating, updating or duplicating a single form; not included in list responses. */
	elements?: Array<{
		id?: number | null;
		elementable_id?: number | null;
		type?: string | null;
		position?: number | null;
		/** Element-specific attributes, by type. text: text_type and value. field: field_type, label, placeholder, required, hidden, profile_field_id, and options for choice fields. button: label and styles. layout: layout_type and styles. */
		attributes?: Record<string, CirclesoJsonValue> | null;
		parent_element_id?: number | null;
		/** Nested elements, with the same structure. */
		children?: Array<Record<string, CirclesoJsonValue>> | null;
	}> | null;
	embed_styles?: {
		form?: {
			backgroundColor?: string | null;
			color?: string | null;
		} | null;
		button?: {
			backgroundColor?: string | null;
			color?: string | null;
		} | null;
	} | null;
	standalone_page_styles?: {
		form?: {
			backgroundColor?: string | null;
			color?: string | null;
		} | null;
		button?: {
			backgroundColor?: string | null;
			color?: string | null;
		} | null;
	} | null;
};

export type CirclesoFormList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoForm> | null;
};

export type CirclesoFormSubmission = {
	id?: number | null;
	created_at?: string | null;
	fields?: Array<CirclesoFormSubmissionField> | null;
};

export type CirclesoFormSubmissionCreateResponse = {
	success?: boolean | null;
};

export type CirclesoFormSubmissionField = {
	field_id?: number | null;
	label?: string | null;
	value?: (string | Array<string>) | null;
	hidden?: boolean | null;
};

export type CirclesoFormSubmissionList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoFormSubmission> | null;
};

export type CirclesoImagePost = CirclesoBasicPost & {
	gallery?: {
		id?: number | null;
		downloadable_images?: boolean | null;
		images?: Array<{
			id?: number | null;
			signed_id?: string | null;
			original_url?: string | null;
			url?: string | null;
			filename?: string | null;
			width?: number | null;
			height?: number | null;
		}> | null;
	} | null;
};

export type CirclesoImagePostCreatedResponse = {
	message?: string | null;
	post?: CirclesoImagePost | null;
};

export type CirclesoImagePostsList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoImagePost> | null;
};

export type CirclesoLeaderboard = Array<CirclesoLeaderboardMember>;

export type CirclesoLeaderboardMember = {
	community_member_id?: number | null;
	name?: string | null;
	public_uid?: string | null;
	headline?: string | null;
	avatar_url?: string | null;
	total_points?: number | null;
};

export type CirclesoLiveRoom = {
	id?: number | null;
	name?: string | null;
	status?: string | null;
	room_type?: string | null;
	created_at?: string | null;
	live_at?: string | null;
	closed_at?: string | null;
	recording_enabled?: boolean | null;
	/** Whether chat is turned off in the room. */
	chat_disabled?: boolean | null;
	slug?: string | null;
};

export type CirclesoLiveRoomList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoLiveRoom> | null;
};

export type CirclesoLocationResult = {
	/** Short place name. May equal full_address when Mapbox omits the short name. */
	name?: string | null;
	full_address?: string | null;
	/** Mapbox place type (e.g. place, region, country). Needed to build a geo_location contact filter. */
	feature_type?: string | null;
	/** Geocoder that produced this result. */
	source?: string | null;
	/** Opaque Mapbox location id. To set a location profile field, send { source, source_id } as the field's value when updating a community member. To build a geo_location contact filter, map this result to { source, id: source_id, name, feature_type }. */
	source_id?: string | null;
};

export type CirclesoLocationSearchResults = {
	results?: Array<CirclesoLocationResult> | null;
};

export type CirclesoMemberTag = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	name?: string | null;
	is_public?: boolean | null;
	is_background_enabled?: boolean | null;
	tagged_members_count?: number | null;
	color?: string | null;
	display_format?: string | null;
	emoji?: string | null;
	custom_emoji_url?: string | null;
	custom_emoji_dark_url?: string | null;
	display_locations?: {
		post_bio?: boolean | null;
		profile_page?: boolean | null;
		member_directory?: boolean | null;
	} | null;
};

export type CirclesoMemberTagsList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoMemberTag> | null;
};

export type CirclesoPageProfileFields = Array<{
	id?: number | null;
	label?: string | null;
	field_type?: string | null;
	key?: string | null;
	placeholder?: string | null;
	description?: string | null;
	required?: boolean | null;
	allow_null?: boolean | null;
	platform_field?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	number_options?: {
		id?: number | null;
		format?: string | null;
		decimal?: number | null;
		/** Where the custom text sits relative to the number. */
		position?: string | null;
		text?: string | null;
	} | null;
	choices?: Array<{
		id?: number | null;
		value?: string | null;
		/** Display order of the choice. */
		sort_key?: number | null;
	}> | null;
	/** Only the requested page's entry. */
	pages?: Array<{
		id?: number | null;
		name?: string | null;
		/** Order among the page's visible fields, or among its hidden fields. */
		position?: number | null;
		/** Whether members see the field on this page. */
		visible?: boolean | null;
	}> | null;
}>;

export type CirclesoPostsList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoBasicPost> | null;
};

export type CirclesoProfileField = {
	id?: number | null;
	label?: string | null;
	field_type?: string | null;
	key?: string | null;
	placeholder?: string | null;
	description?: string | null;
	required?: boolean | null;
	allow_null?: boolean | null;
	platform_field?: boolean | null;
	archived?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	number_options?: {
		id?: number | null;
		format?: string | null;
		decimal?: number | null;
		/** Where the custom text sits relative to the number. */
		position?: string | null;
		text?: string | null;
	} | null;
	choices?: Array<{
		id?: number | null;
		value?: string | null;
		/** Display order of the choice. */
		sort_key?: number | null;
	}> | null;
	pages?: Array<{
		id?: number | null;
		name?: string | null;
		position?: number | null;
		visible?: boolean | null;
		created_at?: string | null;
		updated_at?: string | null;
	}> | null;
};

export type CirclesoSharedCommunityMember = {
	id?: number | null;
	name?: string | null;
	headline?: string | null;
	avatar_url?: string | null;
	roles?:
		| (
				| {
						admin?: boolean | null;
						moderator?: boolean | null;
				  }
				| Array<string>
		  )
		| null;
	rich_text_field_sgid?: string | null;
	member_tags?: Array<{
		id?: number | null;
		name?: string | null;
		emoji?: string | null;
		color?: string | null;
		is_public?: boolean | null;
		is_background_enabled?: boolean | null;
		display_format?: string | null;
		display_locations?: Array<string> | null;
		custom_emoji_dark_url?: string | null;
		custom_emoji_url?: string | null;
	}> | null;
};

export type CirclesoSpace = {
	id?: number | null;
	name?: string | null;
	slug?: string | null;
	cover_image_url?: string | null;
	cover_image_visible?: boolean | null;
	cover_image_display_style?: string | null;
	thumbnail_image_url?: string | null;
	community_id?: number | null;
	is_private?: boolean | null;
	is_hidden_from_non_members?: boolean | null;
	is_draft?: boolean | null;
	is_hidden?: boolean | null;
	locked_button_url?: string | null;
	locked_button_label?: string | null;
	locked_page_heading?: string | null;
	locked_page_description?: string | null;
	emoji?: string | null;
	custom_emoji_url?: string | null;
	custom_emoji_dark_url?: string | null;
	hide_post_settings?: boolean | null;
	display_view?: string | null;
	is_post_disabled?: boolean | null;
	space_type?: string | null;
	host?: string | null;
	post_ids?: Array<number> | null;
	url?: string | null;
	space_group?: {
		id?: number | null;
		name?: string | null;
	} | null;
	topics?: Array<number> | null;
	/** Members will receive an in-app notification when they are mentioned in this space */
	default_mention_in_app_notification_setting?: string | null;
	/** Members will receive a mobile notification when they are mentioned in this space */
	default_mention_mobile_notification_setting?: string | null;
	/** If true, members will automatically be RSVP'd to events in this space */
	event_auto_rsvp_enabled?: boolean | null;
	/** Members will receive an in-app notification when a post is made in this space */
	default_in_app_notification_setting?: string | null;
	/** Members will receive a mobile notification when a post is made in this space */
	default_mobile_notification_setting?: string | null;
	/** Members will receive an email notification when a post is made in this space */
	default_notification_setting?: string | null;
	default_sort?: string | null;
	hide_sorting?: boolean | null;
	require_topic_selection?: boolean | null;
	prevent_members_from_adding_others?: boolean | null;
	hide_from_featured_areas?: boolean | null;
	disable_member_post_covers?: boolean | null;
	hide_members_count?: boolean | null;
	pinned_posts_label?: string | null;
	show_lock_icon_for_non_members?: boolean | null;
	default_comment_sort?: string | null;
	default_member_sort?: string | null;
	default_tab?: string | null;
	show_tab_bar?: boolean | null;
	show_next_event?: boolean | null;
	hide_from_sidebar?: boolean | null;
	hide_right_sidebar?: boolean | null;
	lock_screen_blocks?: Array<CirclesoJsonValue> | null;
	visible_tabs?: Record<string, CirclesoJsonValue> | null;
	meta_tag_attributes?: {
		meta_title?: string | null;
		meta_description?: string | null;
		opengraph_title?: string | null;
		opengraph_description?: string | null;
		opengraph_image?: string | null;
	} | null;
	chat_room_show_history?: boolean | null;
	chat_room_description?: string | null;
	/** UUID of the space's chat room, used to post messages to it. Only present for chat spaces. */
	chat_room_uuid?: string | null;
	course_setting?: {
		course_type?: string | null;
		new_comment_notification_enabled?: boolean | null;
		enforce_lessons_order?: boolean | null;
		custom_lesson_label?: string | null;
		custom_section_label?: string | null;
		lesson_thumbnails_visible?: boolean | null;
	} | null;
};

export type CirclesoSpaceBasicInfo = {
	id?: number | null;
	name?: string | null;
	slug?: string | null;
	emoji?: string | null;
	custom_emoji_url?: string | null;
	custom_emoji_dark_url?: string | null;
};

export type CirclesoSpaceCreateResponse = {
	success?: boolean | null;
	message?: string | null;
	space?: CirclesoSpace | null;
};

export type CirclesoSpaceGroup = {
	id?: number | null;
	name?: string | null;
	slug?: string | null;
	community_id?: number | null;
	is_hidden_from_non_members?: boolean | null;
	hide_members_count?: boolean | null;
	allow_members_to_create_spaces?: boolean | null;
	automatically_add_members_to_new_spaces?: boolean | null;
	add_members_to_space_group_on_space_join?: boolean | null;
	hide_non_member_spaces_from_sidebar?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	space_group_members_count?: number | null;
	spaces_count?: number | null;
	/** IDs of the community members who moderate the space group */
	moderator_community_member_ids?: Array<number> | null;
};

export type CirclesoSpaceGroupMember = {
	id?: number | null;
	space_group_id?: number | null;
	user_id?: number | null;
	moderator?: boolean | null;
	community_member_id?: number | null;
	access_type?: string | null;
	status?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	community_member?: {
		name?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		avatar_url?: string | null;
		headline?: string | null;
		community_id?: number | null;
		profile_url?: string | null;
		public_uid?: string | null;
		email?: string | null;
	} | null;
};

export type CirclesoSpaceGroupMembers = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoSpaceGroupMember> | null;
};

export type CirclesoSpaceGroups = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoSpaceGroup> | null;
};

export type CirclesoSpaceMember = {
	id?: number | null;
	user_id?: number | null;
	space_id?: number | null;
	notification_type?: string | null;
	posts_read_count?: number | null;
	in_app_notification_setting?: string | null;
	community_member_id?: number | null;
	moderator?: boolean | null;
	mobile_notification_setting?: string | null;
	access_type?: string | null;
	status?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	community_member?: {
		name?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		avatar_url?: string | null;
		headline?: string | null;
		community_id?: number | null;
		profile_url?: string | null;
		public_uid?: string | null;
		email?: string | null;
	} | null;
};

export type CirclesoSpaceMembers = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoSpaceMember> | null;
};

export type CirclesoSpaces = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoSpace> | null;
};

export type CirclesoTaggedMember = {
	id?: number | null;
	member_tag_id?: number | null;
	member_tag_name?: string | null;
	member_tag_emoji?: string | null;
	/** Null when the tag is on a lead rather than a member. */
	user_id?: number | null;
	/** Null when the tag is on a lead rather than a member. */
	user_email?: string | null;
	lead_id?: number | null;
	lead_email?: string | null;
	/** Null when the tag is on a lead rather than a member. */
	community_member_id?: number | null;
	contact_id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type CirclesoTaggedMembers = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoTaggedMember> | null;
};

export type CirclesoTopic = {
	id?: number | null;
	name?: string | null;
	/** Only admins and moderators can select this topic */
	admin_only?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	author?: {
		first_name?: string | null;
		last_name?: string | null;
		avatar_url?: string | null;
	} | null;
	space_ids?: Array<number> | null;
};

export type CirclesoTopicsList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoTopic> | null;
};

export type CirclesoWorkflow = {
	id?: string | null;
	name?: string | null;
	status?: string | null;
	/** Null for draft workflows that don't have a type yet. */
	workflow_type?: string | null;
	type_label?: string | null;
	/** Number of bulk action or scheduled executions of the workflow. Always 0 for automations. */
	runs_count?: number | null;
	/** Total number of times the workflow has run for a member. Matches "Total runs" in the workflows dashboard. */
	tasks_count?: number | null;
	community_segment_id?: number | null;
	url?: string | null;
};

export type CirclesoWorkflowDetail = {
	id?: string | null;
	name?: string | null;
	status?: string | null;
	/** Null for draft workflows that don't have a type yet. */
	workflow_type?: string | null;
	type_label?: string | null;
	/** Number of bulk action or scheduled executions of the workflow. Always 0 for automations. */
	runs_count?: number | null;
	/** Total number of times the workflow has run for a member. Matches "Total runs" in the workflows dashboard. */
	tasks_count?: number | null;
	community_segment_id?: number | null;
	trigger?: {
		id?: string | null;
		workflow_id?: string | null;
		trigger_type?: string | null;
		resource_id?: number | null;
		resource_type?: string | null;
		contact_type?: string | null;
		community_segment_id?: number | null;
		ai_filter_prompt?: string | null;
		config?: Record<string, CirclesoJsonValue> | null;
	} | null;
	actions?: Array<{
		id?: string | null;
		workflow_id?: string | null;
		action_type?: string | null;
		position?: number | null;
		list_position?: number | null;
		api_params?: Record<string, CirclesoJsonValue> | null;
		community_segment_id?: number | null;
	}> | null;
	/** How the steps connect. Each edge runs source_id → target_id: the target step runs right after the source. A branching step has a "true" edge for members who match its community_segment_id and a "false" edge for everyone else; other edges are "default". A branch with no steps has no edge, or a… */
	edges?: Array<{
		source_id?: string | null;
		target_id?: string | null;
		branch_key?: string | null;
		evaluation_order?: number | null;
		community_segment_id?: number | null;
	}> | null;
};

export type CirclesoWorkflowSummary = {
	id?: string | null;
	name?: string | null;
	/** Workflow status */
	status?: string | null;
	/** Null for draft workflows that don't have a type yet. */
	workflow_type?: string | null;
	type_label?: string | null;
	/** Number of bulk action or scheduled executions of the workflow. Always 0 for automations. */
	runs_count?: number | null;
	/** Total number of times the workflow has run for a member. Matches "Total runs" in the workflows dashboard. */
	tasks_count?: number | null;
	community_segment_id?: number | null;
};

export type CirclesoWorkflowsList = {
	page?: number | null;
	per_page?: number | null;
	has_next_page?: boolean | null;
	count?: number | null;
	page_count?: number | null;
	records?: Array<CirclesoWorkflowSummary> | null;
};

export type CirclesoOperationInputs = {
	'accessGroupMembers.add': {
		/** ID of the active access group to add the member to */
		access_group_id: number;
		/** Community member ID of an existing community member to add to the access group. Provide exactly one of community_member_id or email. Blank values count as absent. */
		community_member_id?: number;
		/** Email of an existing community member to add to the access group. Provide exactly one of email or community_member_id. Blank values count as absent. */
		email?: string;
	};
	'accessGroupMembers.get': {
		/** Access Group ID */
		access_group_id: number;
		/** Email */
		email: string;
	};
	'accessGroupMembers.list': {
		/** Access Group ID */
		access_group_id: number;
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
	};
	'accessGroupMembers.remove': {
		/** ID of the active access group to remove the member from */
		access_group_id: number;
		/** Community member ID. Provide exactly one of community_member_id or email. Blank values count as absent. */
		community_member_id?: number;
		/** Legacy email. Provide exactly one of email or community_member_id. Blank values count as absent. */
		email?: string;
	};
	'accessGroups.archive': {
		/** Access Group ID */
		id: number;
	};
	'accessGroups.create': {
		access_group: {
			/** Name of the access group */
			name: string;
			/** Description of the access group */
			description?: string;
		};
	};
	'accessGroups.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
		/** Filter by access group status */
		status?: 'active' | 'archived' | 'all';
		/** Filter by access group ids */
		ids?: Array<number>;
		/** Filter by access group name */
		name?: string;
	};
	'accessGroups.unarchive': {
		/** Access Group ID */
		id: number;
	};
	'accessGroups.update': {
		/** Access Group ID */
		id: number;
		access_group: {
			/** Name of the access group */
			name?: string;
			/** Description of the access group */
			description?: string;
		};
	};
	'comments.create': {
		/** Comment content as an HTML string */
		body: string;
		/** ID of the post to comment on */
		post_id: number;
		/** ID of a top-level comment on the same post to reply to. Omit to create a top-level comment. */
		parent_comment_id?: number;
		/** Creation timestamp to set on the comment, as an ISO 8601 datetime */
		created_at?: string;
		/** Last-updated timestamp to set on the comment, as an ISO 8601 datetime */
		updated_at?: string;
		/** When true, no notifications are sent for the new comment. Defaults to true. */
		skip_notifications?: boolean;
		/** Email of the community member to author the comment as. Used instead of user_id when both are sent. */
		user_email?: string;
		/** User ID of the community member to author the comment as. */
		user_id?: number;
	};
	'comments.delete': {
		/** ID of the comment to delete */
		id: string;
	};
	'comments.get': {
		/** ID of the comment */
		id: string;
	};
	'comments.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
		/** Space ID */
		space_id?: number;
		/** Post ID */
		post_id?: number;
	};
	'community.get': Record<string, never>;
	'community.update': {
		community?: {
			/** Name of the community */
			name?: string;
			/** Locale of the community, e.g. en */
			locale?: 'en' | 'pt' | 'pt-PT' | 'es' | 'fr' | 'it' | 'de';
			/** URL identifier of the community */
			slug?: string;
			/** Whether visitors can sign up while the community is public */
			allow_signups_to_public_community?: boolean;
			/** Whether the community switcher is enabled */
			community_switcher_enabled?: boolean;
			/** Whether to show a custom call-to-action on share links */
			custom_cta_for_share_links?: boolean;
			/** Heading of the call-to-action shown on locked posts. Send an empty string to clear it */
			locked_post_cta_heading?: string;
			/** Body text of the call-to-action shown on locked posts. Send an empty string to clear it */
			locked_post_cta_body?: string;
			/** Button text of the call-to-action shown on locked posts. Send an empty string to clear it */
			locked_post_cta_button_text?: string;
			/** Button URL of the call-to-action shown on locked posts. Send an empty string to clear it */
			locked_post_cta_button_url?: string;
			/** Default sort order of search results */
			default_search_sorting?:
				| 'relevance'
				| 'latest'
				| 'oldest'
				| 'alphabetical';
			/** Whether the community is private. A private community on a trial cannot be made public */
			is_private?: boolean;
			/** Label of the signup link button shown on a private community. Send an empty string to clear it */
			private_signup_link_label?: string;
			/** URL of the signup link button shown on a private community. Send an empty string to clear it */
			private_signup_link_url?: string;
			/** signed_id of the logo returned from the direct upload endpoint */
			logo?: string;
			/** Reply-to address for community emails. Send an empty string to use the community owner's email instead */
			reply_to_email?: string;
			/** Whether white labeling is enabled. Only takes effect on plans that support white labeling */
			white_label?: boolean;
			/** ID of the space returning members land on. Send 0 for the feed (the home page), or the first space the member can see when the home page is off */
			default_existing_member_space_id?: number;
			/** ID of the space logged-out visitors land on. Send 0 for the feed (the home page), or the first space a visitor can see when the home page is off. To change where logged-out visitors land, prefer community_setting.default_logged_out_redirect_type (feed, Space or Site::Page), which also clears a… */
			default_logged_out_space_id?: number;
			/** ID of the space new members land on first. Send 0 for the feed (the home page), or the first space the member can see when the home page is off. Falls back to default_existing_member_space_id when unset */
			default_new_member_space_id?: number;
			/** Whether the weekly digest email is enabled */
			weekly_digest_enabled?: boolean;
			/** Subject line of the weekly digest email. Send an empty string to use the default subject */
			digest_subject?: string;
			/** Intro text shown at the top of the weekly digest email. Send an empty string to clear it */
			digest_intro?: string;
			/** Whether to hide the top posts section from the weekly digest */
			digests_hide_posts?: boolean;
			/** Whether to hide the top comments section from the weekly digest */
			digests_hide_comments?: boolean;
			/** Whether to hide the community stats section from the weekly digest */
			digests_hide_stats?: boolean;
			/** Whether to hide the new members section from the weekly digest */
			digests_hide_members?: boolean;
			prefs?: {
				brand_color?: {
					/** Primary brand color in dark mode, as a hex color (e.g. #555555) */
					dark?: string;
					/** Primary brand color in light mode, as a hex color (e.g. #123123) */
					light?: string;
				};
				brand_text_color?: {
					/** Text color shown on the dark mode brand color, as a hex color (e.g. #FFFFFF) */
					dark?: string;
					/** Text color shown on the light mode brand color, as a hex color (e.g. #FFFFFF) */
					light?: string;
				};
			};
		};
		community_setting?: {
			/** Whether the Circle iOS app is enabled for the community */
			ios_app_enabled?: boolean;
			/** Whether to show the iOS app banner to members */
			show_ios_app_banner?: boolean;
			/** Whether members can deactivate their own account */
			deactivate_account_enabled?: boolean;
			/** Whether member profiles can be indexed by search engines */
			allow_profile_search_indexing?: boolean;
			/** Whether to truncate post content in email notifications instead of showing the full body */
			truncate_post_body_in_email_notifications?: boolean;
			/** Whether to hide email addresses on member profiles */
			hide_emails_on_member_profiles?: boolean;
			/** Whether members are allowed to go live */
			allow_members_to_go_live?: boolean;
			/** Whether one-time passcode verification is required during signup */
			enforce_otp_for_signup?: boolean;
			/** Whether to send email notifications for community activity */
			community_activity_notifications_email_enabled?: boolean;
			/** Whether to send in-app notifications for community activity */
			community_activity_notifications_in_app_enabled?: boolean;
			/** Whether the community is visible in the desktop app */
			desktop_app_community_visibility_enabled?: boolean;
			/** Where logged-out visitors are sent: a Space, a published Site::Page, or feed to clear the redirect */
			default_logged_out_redirect_type?: 'Space' | 'Site::Page' | 'feed';
			/** ID of the space or published site page logged-out visitors are sent to, matching default_logged_out_redirect_type */
			default_logged_out_redirect_id?: number;
			/** Whether moderators can download CSV exports */
			allow_moderator_csv_download?: boolean;
			/** Whether members can upload media files */
			member_media_uploads_enabled?: boolean;
			/** IDs of spaces new members are added to when they join the community */
			default_space_ids?: Array<number>;
		};
	};
	'contactNotes.create': {
		/** Contact ID or sqid */
		contact_id: string;
		/** Rich text note in Tiptap JSON format. See https://api.circle.so/get-started/concepts/tiptap-editor */
		tiptap_body: {
			body: Record<string, CirclesoJsonValue>;
		};
	};
	'contactNotes.list': {
		/** Contact ID or sqid */
		contact_id: string;
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
	};
	'courseProgress.update': {
		/** ID of the course lesson */
		lesson_id: number;
		/** Email of a member of the lesson's course space */
		member_email: string;
		/** completed marks the lesson as completed for the member; incomplete removes that completion */
		status: 'incomplete' | 'completed';
	};
	'courseSections.create': {
		/** Section name. Must not be blank */
		name: string;
		/** ID of the course space the section is added to. The section is placed at the end of the course */
		space_id: number;
	};
	'courseSections.delete': {
		/** Course section ID */
		id: number;
	};
	'courseSections.get': {
		/** ID of the course section */
		id: number;
	};
	'courseSections.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
		/** Space ID of the course section */
		space_id?: number;
		/** Sorting parameters (sort by name in ascending order, name in descending order, and by newest. Default is oldest) */
		sort?: 'oldest' | 'newest' | 'alphabetical' | 'alphabetical_desc';
	};
	'courseSections.update': {
		/** ID of the course section */
		id: number;
		/** New section name. Must not be blank */
		name: string;
	};
	'directoryFilterControls.create': {
		/** Filter to control; profile_field requires profile_field_id */
		key:
			| 'contact_search'
			| 'near_me'
			| 'online'
			| 'recently_joined'
			| 'location'
			| 'tags'
			| 'profile_field'
			| 'spaces'
			| 'space_groups'
			| 'global';
		/** Whether to show the filter */
		enabled: boolean;
		/** Member space ID; omit for the member directory */
		space_id?: number;
		/** Profile field ID; allowed only when key is profile_field */
		profile_field_id?: number;
		/** Optional ordering position; lower values sort first */
		sort_key?: number;
	};
	'directoryFilterControls.delete': {
		/** ID of the filter control to delete */
		id: number;
	};
	'directoryFilterControls.get': {
		/** Filter control ID */
		id: number;
	};
	'directoryFilterControls.list': {
		/** Only controls for this member space */
		space_id?: number;
		/** Only member-directory controls that are not scoped to a space */
		member_directory_only?: boolean;
		/** Only enabled or disabled controls */
		enabled?: boolean;
		/** Only controls for this filter key */
		key?:
			| 'contact_search'
			| 'near_me'
			| 'online'
			| 'recently_joined'
			| 'location'
			| 'tags'
			| 'profile_field'
			| 'spaces'
			| 'space_groups'
			| 'global';
		/** Only controls for this profile field */
		profile_field_id?: number;
		/** Page number */
		page?: number;
		/** Number of records per page (max 100) */
		per_page?: number;
	};
	'directoryFilterControls.update': {
		/** Filter control ID. */
		id: number;
		/** Filter to control. */
		key?:
			| 'contact_search'
			| 'near_me'
			| 'online'
			| 'recently_joined'
			| 'location'
			| 'tags'
			| 'profile_field'
			| 'spaces'
			| 'space_groups'
			| 'global';
		/** Whether the filter is shown. Set false to hide it. */
		enabled?: boolean;
		/** Member space ID to move this control to. */
		space_id?: number;
		/** Profile field ID for a profile_field control. */
		profile_field_id?: number;
		/** Ordering position; lower values sort first. */
		sort_key?: number;
	};
	'directoryFilters.get': {
		/** Surface to inspect. Use members for the community directory or member_space for a specific members space. */
		context: 'members' | 'member_space';
		/** Members space ID. Required when context is member_space. */
		space_id?: number;
	};
	'embeds.create': {
		/** The URL to embed (e.g., YouTube, Vimeo, etc.) */
		url: string;
	};
	'embeds.get': {
		/** The sgid of the embed */
		sgid: string;
	};
	'eventAttendees.create': {
		/** Member Email */
		member_email: string;
		/** Event ID */
		event_id: number;
	};
	'eventAttendees.delete': {
		/** Member Email */
		member_email: string;
		/** Event ID */
		event_id: number;
	};
	'eventAttendees.list': {
		/** Event occurrence ID */
		event_id: number;
		/** Page number */
		page?: number;
		/** Number of records per page (max 100) */
		per_page?: number;
		/** Existing Admin sort order (defaults to newest ID first; oldest sorts by ID ascending) */
		sort?: string;
		/** Add attendance fields for all eligible people across RSVP statuses, including people who did not join. Does not filter to attended; use filter[live_attendance]=attended for that. Omitted or false returns confirmed Going RSVPs without attendance fields unless an attendance filter is supplied. */
		include_live_attendance?: boolean;
		/** Select attended for people who joined; no_show for yes/invited RSVPs who did not join; didnt_attend for no RSVPs who did not join. Automatically enables attendance, even if include_live_attendance=false, and filters before pagination. Blank/unsupported values return 400; unavailable attendance… */
		'filter[live_attendance]'?: 'attended' | 'no_show' | 'didnt_attend';
	};
	'events.create': {
		event: {
			/** Required nonblank title, including for drafts. Whitespace-only titles are invalid */
			name: string;
			/** URL slug of the event, used in the event URL within its space */
			slug?: string;
			/** Event description as HTML */
			body?: string;
			/** ID of the user to set as the event author. Defaults to the authenticated user when omitted */
			user_id?: number;
			/** ID of the event space the event belongs to. Use the same value as the top-level space_id */
			space_id: number;
			/** signed_id of the cover image */
			cover_image?: string;
			/** signed_id of the thumbnail image */
			thumbnail_image?: string;
			/** Whether to hide the event from featured areas of the community */
			hide_from_featured_areas?: boolean;
			/** single (default) for a one-off event, or recurring for a series configured with recurring_setting_attributes */
			event_type?: 'single' | 'recurring';
			/** Publication status of the event */
			status: 'draft' | 'published';
			/** IDs of topics to assign to the event */
			topics?: Array<number>;
			event_setting_attributes?: {
				/** Start time as an ISO 8601 datetime. Recurring and paid events must start in the future */
				starts_at?: string;
				/** Display name of the event host */
				host?: string;
				/** Event duration in seconds, 0 or more. The end time is starts_at plus this duration */
				duration_in_seconds?: number;
				/** Where the event takes place. in_person requires in_person_location */
				location_type?:
					| 'virtual'
					| 'in_person'
					| 'tbd'
					| 'live_stream'
					| 'live_room';
				/** Meeting URL for virtual events. https:// is added when the URL has no scheme */
				virtual_location_url?: string;
				/** A stringified Google Places API result. JSON-serialize the Places API response object before sending. Stored as-is in the database. */
				in_person_location?: string;
				/** Whether to hide the event location from members who have not RSVPed. Defaults to false */
				hide_location_from_non_attendees?: boolean;
				/** Whether to send attendees an email reminder before the event starts. Defaults to true */
				send_email_reminder?: boolean;
				/** Whether to send attendees an in-app reminder before the event starts. Defaults to true */
				send_in_app_notification_reminder?: boolean;
				/** Whether RSVPs are disabled for the event. Defaults to false */
				rsvp_disabled?: boolean;
				/** Whether to hide the attendee list from members. Defaults to false */
				hide_attendees?: boolean;
				/** Whether to show the custom confirmation message (confirmation_message_* fields) in the RSVP confirmation modal and email. Defaults to false */
				enable_custom_thank_you_message?: boolean;
				/** Whether to send attendees a confirmation email when they RSVP. Defaults to true */
				send_email_confirmation?: boolean;
				/** Whether to send attendees an in-app notification when they RSVP. Defaults to true */
				send_in_app_notification_confirmation?: boolean;
				/** Title of the custom RSVP confirmation message */
				confirmation_message_title?: string;
				/** Body text of the custom RSVP confirmation message */
				confirmation_message_description?: string;
				/** Button label of the custom RSVP confirmation message */
				confirmation_message_button_title?: string;
				/** Button URL of the custom RSVP confirmation message */
				confirmation_message_button_link?: string;
				/** Whether to cap the number of RSVPs at rsvp_limit. Defaults to false */
				rsvp_limit_enabled?: boolean;
				/** Maximum number of RSVPs, at least 1. Applied when rsvp_limit_enabled is true */
				rsvp_limit?: number;
				/** Whether to email space members about the event when it is published. Defaults to true */
				send_publish_email?: boolean;
				/** Whether the event is free or paid. Defaults to free. Paid events take pricing from paywall_attributes and must start in the future */
				ticket_type?: 'free' | 'paid';
				live_stream_room_setting_attributes?: {
					/** Access type for the live stream room. 'open' all community members will receive notifications to join, 'secret' invited members will receive notifications to join, 'public_stream' makes the event publicly accessible. */
					access_type?: 'open' | 'secret' | 'public_stream';
					/** Whether to record the live session. Only for live_stream and live_room events. */
					recording_enabled?: boolean;
					/** View type for the live stream room. 'speaker_view' shows the speaker view at the top, 'speaker_variant_view' shows the speaker view at the left side, 'grid_view' shows a grid of participants. */
					view_type?: 'speaker_view' | 'speaker_variant_view' | 'grid_view';
					/** Whether to automatically add the session recording to the event page. Only for live_stream and live_room events. */
					auto_post_recording_enabled?: boolean;
					/** Whether participants are muted when they join the live session. Only for live_stream and live_room events. */
					mute_on_join?: boolean;
					/** Whether to hide the participants list from other participants. Only for live_stream and live_room events. */
					hide_participants_list?: boolean;
					/** Whether to stop the live session link from being shared with members outside the event audience. Only for live_stream and live_room events. */
					limit_url_sharing?: boolean;
				};
			};
			meta_tag_attributes?: {
				/** SEO title of the event page */
				meta_title?: string;
				/** SEO description of the event page */
				meta_description?: string;
				/** Open Graph title shown when the event link is shared */
				opengraph_title?: string;
				/** Open Graph description shown when the event link is shared */
				opengraph_description?: string;
				/** signed_id of the Open Graph image shown when the event link is shared */
				opengraph_image?: string;
			};
			recurring_setting_attributes?: {
				/** How often the event repeats. Used when event_type is recurring */
				frequency?:
					| 'daily'
					| 'weekly'
					| 'monthly'
					| 'annually'
					| 'monthly_weekday_based'
					| 'bi_weekly'
					| 'weekday';
				/** End of the recurring series as an ISO 8601 datetime. Provide either ends_at or occurrences, not both */
				ends_at?: string;
				/** Number of events in the recurring series. Provide either occurrences or ends_at, not both. Maximum per frequency: daily 60, weekday 60, weekly 52, bi_weekly 52, monthly 24, monthly_weekday_based 24, annually 10 */
				occurrences?: number;
				/** Ignored when creating an event */
				edit_mode?: 'current' | 'remaining' | 'all';
			};
			paywall_attributes?: {
				/** ID of the currency of the ticket price */
				currency_id?: number;
				/** Description of the event ticket */
				description?: string;
				/** Ticket price as an integer in the smallest currency unit, for example 2500 for 25.00 USD */
				price_amount?: number;
			};
			/** Invites members (by member, space, space group, or member tag) and cohosts after the event is created. Invitations are best-effort: event creation can return 201 even if some or all invitations fail. The response does not report invitation results. Event attendees include only confirmed RSVPs,… */
			attendee_invite_attributes?: {
				invited_entities_ids?: {
					members_ids?: Array<number>;
					spaces_ids?: Array<number>;
					space_groups_ids?: Array<number>;
					member_tags_ids?: Array<number>;
				};
				invited_cohost_ids?: Array<number>;
			};
		};
		/** ID of the event space to create the event in */
		space_id: number;
	};
	'events.delete': {
		/** Event ID */
		id: number;
		/** Space ID */
		space_id: number;
	};
	'events.duplicate': {
		/** Space ID */
		space_id: number;
		/** Event ID */
		id: number;
		event: {
			/** Target Space ID for the duplicate event */
			space_id: number;
		};
	};
	'events.get': {
		/** Event ID */
		id: number;
	};
	'events.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. */
		per_page?: number;
		/** Filter events by event space ID */
		space_id?: number;
		/** Start date for filtering events (format: YYYY-MM-DD) */
		'filter_date[start_date]'?: string;
		/** End date for filtering events (format: YYYY-MM-DD) */
		'filter_date[end_date]'?: string;
		/** Sort events - oldest (by created_at), start_date (by starts_at ascending), start_date_desc (by starts_at descending), default is newest (by published_at) */
		sort?: 'oldest' | 'start_date' | 'start_date_desc';
	};
	'events.update': {
		/** Event ID */
		id: number;
		event: {
			/** Nonblank title, including for drafts. Omit to preserve the existing title; null, empty and whitespace-only titles are invalid */
			name?: string;
			/** URL slug of the event, used in the event URL within its space */
			slug?: string;
			/** Event description as HTML */
			body?: string;
			/** ID of the user to set as the event author. If omitted, the author stays unchanged */
			user_id?: number;
			/** ID of the event space the event belongs to */
			space_id?: number;
			/** signed_id of the cover image */
			cover_image?: string;
			/** signed_id of the thumbnail image */
			thumbnail_image?: string;
			/** Whether to hide the event from featured areas of the community */
			hide_from_featured_areas?: boolean;
			/** Send recurring together with recurring_setting_attributes.edit_mode to update other occurrences of a recurring series */
			event_type?: 'single' | 'recurring';
			/** Publication status of the event: draft or published. Changing a draft to published publishes the event */
			status?: 'draft' | 'published';
			/** IDs of topics to assign to the event */
			topics?: Array<number>;
			event_setting_attributes?: {
				/** Start time as an ISO 8601 datetime. Recurring and paid events must start in the future */
				starts_at?: string;
				/** Display name of the event host */
				host?: string;
				/** Event duration in seconds, 0 or more. The end time is starts_at plus this duration */
				duration_in_seconds?: number;
				/** Where the event takes place. in_person requires in_person_location */
				location_type?:
					| 'virtual'
					| 'in_person'
					| 'tbd'
					| 'live_stream'
					| 'live_room';
				/** Meeting URL for virtual events. https:// is added when the URL has no scheme */
				virtual_location_url?: string;
				/** A stringified Google Places API result. JSON-serialize the Places API response object before sending. Stored as-is in the database. */
				in_person_location?: string;
				/** Whether to hide the event location from members who have not RSVPed */
				hide_location_from_non_attendees?: boolean;
				/** Whether to send attendees an email reminder before the event starts */
				send_email_reminder?: boolean;
				/** Whether to send attendees an in-app reminder before the event starts */
				send_in_app_notification_reminder?: boolean;
				/** Whether RSVPs are disabled for the event */
				rsvp_disabled?: boolean;
				/** Whether to hide the attendee list from members */
				hide_attendees?: boolean;
				/** Whether to show the custom confirmation message (confirmation_message_* fields) in the RSVP confirmation modal and email */
				enable_custom_thank_you_message?: boolean;
				/** Whether to send attendees a confirmation email when they RSVP */
				send_email_confirmation?: boolean;
				/** Whether to send attendees an in-app notification when they RSVP */
				send_in_app_notification_confirmation?: boolean;
				/** Title of the custom RSVP confirmation message */
				confirmation_message_title?: string;
				/** Body text of the custom RSVP confirmation message */
				confirmation_message_description?: string;
				/** Button label of the custom RSVP confirmation message */
				confirmation_message_button_title?: string;
				/** Button URL of the custom RSVP confirmation message */
				confirmation_message_button_link?: string;
				/** Whether to cap the number of RSVPs at rsvp_limit */
				rsvp_limit_enabled?: boolean;
				/** Maximum number of RSVPs, at least 1. Applied when rsvp_limit_enabled is true */
				rsvp_limit?: number;
				/** Whether to email space members about the event when it is published */
				send_publish_email?: boolean;
				/** Whether the event is free or paid. Paid events take pricing from paywall_attributes and must start in the future */
				ticket_type?: 'free' | 'paid';
				live_stream_room_setting_attributes?: {
					/** Access type for the live stream room. 'open' all community members will receive notifications to join, 'secret' invited members will receive notifications to join, 'public_stream' makes the event publicly accessible. */
					access_type?: 'open' | 'secret' | 'public_stream';
					/** Whether to record the live session. Only for live_stream and live_room events. */
					recording_enabled?: boolean;
					/** View type for the live stream room. 'speaker_view' shows the speaker view at the top, 'speaker_variant_view' shows the speaker view at the left side, 'grid_view' shows a grid of participants. */
					view_type?: 'speaker_view' | 'speaker_variant_view' | 'grid_view';
					/** Whether to automatically add the session recording to the event page. Only for live_stream and live_room events. */
					auto_post_recording_enabled?: boolean;
					/** Whether participants are muted when they join the live session. Only for live_stream and live_room events. */
					mute_on_join?: boolean;
					/** Whether to hide the participants list from other participants. Only for live_stream and live_room events. */
					hide_participants_list?: boolean;
					/** Whether to stop the live session link from being shared with members outside the event audience. Only for live_stream and live_room events. */
					limit_url_sharing?: boolean;
				};
			};
			meta_tag_attributes?: {
				/** SEO title of the event page */
				meta_title?: string;
				/** SEO description of the event page */
				meta_description?: string;
				/** Open Graph title shown when the event link is shared */
				opengraph_title?: string;
				/** Open Graph description shown when the event link is shared */
				opengraph_description?: string;
				/** signed_id of the Open Graph image shown when the event link is shared */
				opengraph_image?: string;
			};
			recurring_setting_attributes?: {
				/** Changes the recurrence frequency only when event_type is recurring and edit_mode is remaining. Splits the series at this occurrence and applies the new frequency to this and subsequent occurrences. Ignored when edit_mode is current or all */
				frequency?:
					| 'daily'
					| 'weekly'
					| 'monthly'
					| 'annually'
					| 'monthly_weekday_based'
					| 'bi_weekly'
					| 'weekday';
				/** Which occurrences of a recurring series to update when event_type is recurring: current (only this occurrence, the default), remaining (this and later occurrences) or all */
				edit_mode?: 'current' | 'remaining' | 'all';
			};
			paywall_attributes?: {
				/** ID of the currency of the ticket price */
				currency_id?: number;
				/** Description of the event ticket */
				description?: string;
				/** Ticket price as an integer in the smallest currency unit, for example 2500 for 25.00 USD */
				price_amount?: number;
			};
			attendee_invite_attributes?: {
				invited_entities_ids?: {
					/** IDs of community members to invite to the event */
					members_ids?: Array<number>;
					/** IDs of spaces whose active members are invited to the event */
					spaces_ids?: Array<number>;
					/** IDs of space groups whose active members are invited to the event */
					space_groups_ids?: Array<number>;
					/** IDs of member tags whose tagged members are invited to the event */
					member_tags_ids?: Array<number>;
				};
				/** IDs of community members to add as cohosts of the event */
				invited_cohost_ids?: Array<number>;
			};
		};
		/** ID of the event space the event currently belongs to */
		space_id: number;
	};
	'flaggedContent.approve': {
		/** Flagged content ID */
		id: number;
		/** Optional note explaining the decision, shown in the moderation history */
		action_reason_body?: string;
	};
	'flaggedContent.create': {
		flagged_content: {
			/** ID of the content being reported */
			content_id: number;
			/** Type of the content being reported */
			content_type:
				| 'post'
				| 'comment'
				| 'connect/connection'
				| 'chat_room_message';
			/** Reason category for the report */
			reported_reason_type:
				| 'child_safety'
				| 'harassment'
				| 'spam'
				| 'incorrect_location'
				| 'against_guidelines'
				| 'other';
			/** Free-text explanation of why the content is being reported */
			reported_reason_body: string;
		};
	};
	'flaggedContent.list': {
		/** Page number */
		page?: number;
		/** Number of records per page */
		per_page?: number;
		/** Status. Default: 'all'. */
		status?: 'all' | 'inbox' | 'approved' | 'rejected';
		/** Only return reports for this type of content. Must be sent with content_id; if either is missing, no reports are returned. */
		content_type?:
			| 'post'
			| 'comment'
			| 'connect/connection'
			| 'chat_room_message';
		/** Only return reports for the content with this ID, for example a post ID. Must be sent with content_type; if either is missing, no reports are returned. */
		content_id?: number;
	};
	'flaggedContent.reject': {
		/** Flagged content ID */
		id: number;
		/** Optional note explaining the decision, shown in the moderation history */
		action_reason_body?: string;
	};
	'forms.create': {
		/** Required form name, up to 255 characters. Must not be blank or whitespace-only. */
		name: string;
	};
	'forms.delete': {
		/** Form ID */
		id: number;
	};
	'forms.duplicate': {
		/** ID of the form to duplicate */
		id: string;
	};
	'forms.get': {
		/** Form ID */
		id: number;
	};
	'forms.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
		/** Filter by form name */
		name?: string;
	};
	'forms.listSubmissions': {
		/** Form ID */
		form_id: number;
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
	};
	'forms.submit': {
		/** Form ID */
		form_id: number;
		elements: Array<{
			/** ID of the field element being answered. Field element IDs are part of the element tree returned when fetching a single form. */
			id: number;
			/** Answer as a string, for every field type except multiple choice, including single choice and dropdown. */
			value?: string | null;
			/** Selected options for a multiple choice field. Each string should be one of the field's options; the API does not check this. */
			value_json?: Array<string>;
		}>;
		/** Email of a community member to record the submission for. If it does not match a member, the form's contact email field is used instead. */
		submission_on_behalf_of?: string | null;
		/** Consent to marketing emails. When the form shows a marketing consent checkbox, false or omission prevents subscription for a new contact; existing subscriptions are unchanged. */
		marketing_consent?: boolean;
	};
	'forms.update': {
		/** Form ID */
		id: number;
		/** Internal name of the form. */
		name?: string;
		/** What happens after a submission: show the thank you page or redirect to redirect_url. */
		after_submission_action?: 'thank_you_page' | 'redirect';
		/** Whether the embedded form renders inline on the page or as a popup. */
		embed_display_format?: 'inline' | 'popup';
		/** URL to redirect to after submission. Required when after_submission_action is redirect. */
		redirect_url?: string | null;
		/** Publication status of the form. Only published forms accept submissions. */
		status?: 'draft' | 'published';
		/** Thank you page title, up to 255 characters. Required when after_submission_action is thank_you_page. */
		thank_you_page_title?: string | null;
		/** Thank you page body text. Required when after_submission_action is thank_you_page. */
		thank_you_page_body?: string | null;
		/** Seconds to wait before showing the popup form. */
		popup_delay?: number;
		/** Days before the popup appears again for a visitor who closed it. */
		popup_frequency?: number;
		/** Colors used when the form is embedded on another site. */
		embed_styles?: {
			form?: {
				/** Form background color, such as "#FFFFFF". */
				backgroundColor?: string;
				/** Form text color, such as "#545861". */
				color?: string;
			};
			button?: {
				/** Button background color, such as "#2B2E33". */
				backgroundColor?: string;
				/** Button text color, such as "#FFFFFF". */
				color?: string;
			};
		} | null;
		/** Colors used on the form's standalone page. */
		standalone_page_styles?: {
			form?: {
				/** Form background color, such as "#FFFFFF". */
				backgroundColor?: string;
				/** Form text color, such as "#545861". */
				color?: string;
			};
			button?: {
				/** Button background color, such as "#2B2E33". */
				backgroundColor?: string;
				/** Button text color, such as "#FFFFFF". */
				color?: string;
			};
		} | null;
		/** Full list of form elements to keep. Applied only when the array is non-empty; an empty array is ignored and leaves the form's elements unchanged. Elements with an existing id are updated, elements without an id are created, and existing elements left out are deleted, except fields that already… */
		elements?: Array<CirclesoFormElementInput>;
	};
	'gamification.getLeaderboard': {
		/** Leaderboard period, default is all time */
		period?: '30_days' | '7_days';
	};
	'imagePosts.create': {
		/** Image space ID */
		space_id: number;
		/** URL slug for the post. Generated automatically when omitted. */
		slug?: string;
		/** Post status. Defaults to published. */
		status?: 'draft' | 'published' | 'scheduled';
		/** Whether likes are shown on the post */
		is_liking_enabled?: boolean;
		/** Whether comments are shown on the post */
		is_comments_enabled?: boolean;
		/** IDs of topics to add to the post */
		topics?: Array<number>;
		/** Caption of the post in Tiptap JSON format. See https://api.circle.so/get-started/concepts/tiptap-editor */
		tiptap_body?: {
			body?: Record<string, CirclesoJsonValue>;
		};
		gallery_attributes: {
			images_attributes?: Array<{
				/** ID of an existing gallery image. Leave empty for images in a new post. */
				id?: number;
				/** signed_id of the uploaded image */
				image?: string;
				/** Width of the image in pixels. Must be greater than 0. */
				width?: number;
				/** Height of the image in pixels. Must be greater than 0. */
				height?: number;
			}>;
			/** Whether members can download the images. Defaults to false. */
			downloadable_images?: boolean;
		};
		/** email of the author (preferred over user_id) */
		user_email?: string;
		/** id of the author */
		user_id?: number;
		/** whether the post should be pinned to the top */
		is_pinned?: boolean;
	};
	'imagePosts.delete': {
		/** Image space ID */
		space_id: number;
		/** Image post ID */
		id: number;
	};
	'imagePosts.duplicate': {
		/** Image space ID */
		space_id: number;
		/** Image post ID */
		id: number;
		post?: {
			/** Whether to send new post notifications for the copy. Defaults to false. */
			send_notifications?: boolean;
		};
	};
	'imagePosts.get': {
		/** Image space ID */
		space_id: number;
		/** Image post ID */
		id: number;
	};
	'imagePosts.list': {
		/** Image space ID */
		space_id: number;
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 60, max 100 */
		per_page?: number;
	};
	'leads.create': {
		/** Email address of the contact. Must not already belong to a member or an existing non-member contact in this community. */
		email: string;
		/** Display name of the contact. */
		name?: string;
		/** IDs of existing member tags to apply to the new contact. */
		member_tag_ids?: Array<number>;
	};
	'leads.delete': {
		/** Numeric id of the non-member contact to delete */
		id: number;
	};
	'lessons.create': {
		/** ID of the course section the lesson is added to. The lesson is placed at the end of the section */
		section_id: number;
		/** Lesson name. Must not be blank */
		name: string;
		/** Publication status of the lesson. Defaults to draft */
		status?: 'draft' | 'published';
		/** Lesson body as HTML, converted to the rich text format. Ignored when rich_text_body is also sent */
		body_html?: string;
		/** Whether comments are enabled on the lesson. Defaults to true */
		is_comments_enabled?: boolean;
		/** Whether the lesson's featured media is enabled. Defaults to true */
		is_featured_media_enabled?: boolean;
		/** Whether members can download the lesson's featured media file. Defaults to false */
		is_featured_media_download_enabled?: boolean;
		/** signed_id of the lesson thumbnail image returned from the direct upload endpoint */
		thumbnail?: string;
		/** signed_id of the lesson featured media file returned from the direct upload endpoint */
		featured_media?: string;
		/** Lesson body as a TipTap JSON document under the body key, replacing the whole lesson body. See https://api.circle.so/get-started/concepts/tiptap-editor for the format */
		rich_text_body?: {
			body?: {
				type: string;
				content: Array<{
					type?: string;
					text?: string | null;
					marks?: Array<Record<string, CirclesoJsonValue>>;
					attrs?: Record<string, CirclesoJsonValue>;
				}>;
			};
		};
	};
	'lessons.delete': {
		/** Course lesson ID */
		id: number;
	};
	'lessons.get': {
		/** ID of the course lesson */
		id: number;
	};
	'lessons.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
		/** Section ID */
		section_id?: number;
		/** Space ID */
		space_id?: number;
		/** Status */
		status?: 'draft' | 'published';
		/** Sorting parameters (sort by name in ascending order, name in descending order, and by newest. Default is oldest) */
		sort?: 'oldest' | 'newest' | 'alphabetical' | 'alphabetical_desc';
	};
	'lessons.reorder': {
		/** ID of the course space */
		space_id: number;
		/** All course sections and lessons in their final order */
		new_order: Array<{
			/** ID of a section in the course */
			section_id: number;
			/** IDs of the lessons that belong in this section, in their final order */
			lesson_ids: Array<number>;
		}>;
	};
	'lessons.update': {
		/** ID of the course lesson */
		id: number;
		/** Lesson name. Must not be blank */
		name?: string;
		/** Publication status of the lesson */
		status?: 'draft' | 'published';
		/** Lesson body as HTML. It is converted to the rich text format and replaces the whole lesson body. Ignored when rich_text_body is also sent */
		body_html?: string;
		/** Whether comments are enabled on the lesson */
		is_comments_enabled?: boolean;
		/** Whether the lesson's featured media is enabled */
		is_featured_media_enabled?: boolean;
		/** Whether members can download the lesson's featured media file */
		is_featured_media_download_enabled?: boolean;
		/** signed_id of the lesson thumbnail image returned from the direct upload endpoint */
		thumbnail?: string;
		/** signed_id of the lesson featured media file returned from the direct upload endpoint. Replaces any embedded featured media (such as a video link added in the lesson editor). Send null to remove the uploaded file */
		featured_media?: string | null;
		/** Lesson body as a TipTap JSON document under the body key, replacing the whole lesson body. See https://api.circle.so/get-started/concepts/tiptap-editor for the format */
		rich_text_body?: {
			body?: {
				type: string;
				content: Array<{
					type?: string;
					text?: string | null;
					marks?: Array<Record<string, CirclesoJsonValue>>;
					attrs?: Record<string, CirclesoJsonValue>;
				}>;
			};
		};
	};
	'live.listRooms': {
		/** Page number */
		page?: number;
		/** Number of records per page. */
		per_page?: number;
	};
	'locations.search': {
		/** Free-text location query (e.g. 'San Francisco, CA' or 'Berlin'). */
		query: string;
	};
	'memberAccessGroups.list': {
		/** Community Member ID */
		community_member_id: number;
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
	};
	'memberSpaces.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 30 */
		per_page?: number;
		/** ID of the community member whose spaces are listed. Takes precedence over user_email */
		community_member_id?: number;
		/** Email of the community member whose spaces are listed */
		user_email?: string;
	};
	'memberTags.create': {
		/** Tag color as a hex code, e.g. #0ce806 or #fff. Defaults to #506cf0 */
		color?: string;
		/** How the tag is displayed: label (text label) or icon (icon with tooltip). icon requires an emoji or custom_emoji */
		display_format: 'label' | 'icon';
		/** Emoji shown as the tag's icon */
		emoji?: string;
		/** Whether the tag color is applied as the tag's background. Defaults to false */
		is_background_enabled?: boolean;
		/** Whether the tag is shown on member profiles in the selected display locations. Defaults to true */
		is_public?: boolean;
		/** Tag name, unique within the community (case-insensitive) */
		name: string;
		/** Where the tag is displayed */
		display_locations?: {
			/** Show the tag in the member directory list view */
			member_directory?: boolean;
			/** Show the tag in the author bio on posts and comments */
			post_bio?: boolean;
			/** Show the tag on the member's profile page */
			profile_page?: boolean;
		};
		/** Custom icon for the tag. Set the field that matches emoji_type */
		custom_emoji?: {
			/** Kind of icon: emoji, custom (uploaded image), shapes (built-in shape) or icons (built-in icon) */
			emoji_type?: 'emoji' | 'custom' | 'shapes' | 'icons';
			/** Emoji character, used when emoji_type is emoji */
			emoji?: string;
			/** Built-in shape or icon identifier, used when emoji_type is shapes or icons */
			identifier?: string;
			/** Signed blob ID of an uploaded image (from a direct upload), used when emoji_type is custom */
			signed_id?: string;
		};
	};
	'memberTags.delete': {
		/** Member tag ID */
		id: number;
	};
	'memberTags.get': {
		/** Member tag ID */
		id: number;
	};
	'memberTags.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
		/** Name of the member tag */
		name?: string;
		/** Whether the member tag is public */
		is_public?: boolean;
		/** Sorting parameters (sort by name in ascending order, name in descending order, and by newest. Default is oldest) */
		sort?: 'oldest' | 'newest' | 'alphabetical' | 'alphabetical_desc';
	};
	'memberTags.update': {
		/** Member tag ID */
		id: number;
		/** Tag color as a hex code, e.g. #0ce806 or #fff */
		color?: string;
		/** How the tag is displayed: label (text label) or icon (icon with tooltip). icon requires an emoji or custom_emoji */
		display_format?: 'label' | 'icon';
		/** Emoji shown as the tag's icon */
		emoji?: string;
		/** Whether the tag color is applied as the tag's background */
		is_background_enabled?: boolean;
		/** Whether the tag is shown on member profiles in the selected display locations */
		is_public?: boolean;
		/** Tag name, unique within the community (case-insensitive) */
		name?: string;
		/** Where the tag is displayed */
		display_locations?: {
			/** Show the tag in the member directory list view */
			member_directory?: boolean;
			/** Show the tag in the author bio on posts and comments */
			post_bio?: boolean;
			/** Show the tag on the member's profile page */
			profile_page?: boolean;
		};
		/** Custom icon for the tag. Set the field that matches emoji_type */
		custom_emoji?: {
			/** Kind of icon: emoji, custom (uploaded image), shapes (built-in shape) or icons (built-in icon) */
			emoji_type?: 'emoji' | 'custom' | 'shapes' | 'icons';
			/** Emoji character, used when emoji_type is emoji */
			emoji?: string;
			/** Built-in shape or icon identifier, used when emoji_type is shapes or icons */
			identifier?: string;
			/** Signed blob ID of an uploaded image (from a direct upload), used when emoji_type is custom */
			signed_id?: string;
		};
	};
	'members.ban': {
		/** Community member ID to ban */
		id: number;
	};
	'members.create': {
		/** When false, profile_fields (the full definition of every profile field, repeated for each member) is omitted. flattened_profile_fields still holds each value by key, and list_profile_fields returns the definitions. Defaults to true, or false when called through the Circle MCP server. */
		include_profile_fields?: boolean;
		/** Email of the person to add. A Circle account is created if none exists for this email */
		email: string;
		/** Password for a new Circle account. Must be at least 6 characters and include 1 uppercase letter, 1 number, and 1 symbol such as !, $, @, or *. An underscore (_) does not count as a symbol, and spaces are not allowed. If the email already belongs to a Circle account, this value does not change… */
		password?: string;
		/** When true, no invitation or welcome email is sent. Emails are also skipped when password is provided */
		skip_invitation?: boolean;
		/** signed_id of the avatar returned from the direct upload endpoint */
		avatar?: string;
		/** Display name of the member */
		name?: string;
		/** Headline shown on the member's profile */
		headline?: string;
		/** When true, the member's new posts and comments require admin approval before they are published */
		is_flagged?: boolean;
		preferences?: {
			/** Whether an admin allows this member to use direct messaging. When false, the member cannot use direct messaging regardless of the member's own messaging preference */
			messaging_enabled_by_admin?: boolean;
		};
		/** IDs of spaces to add the member to. IDs outside this community are ignored */
		space_ids?: Array<number>;
		/** IDs of space groups to add the member to. IDs outside this community are ignored */
		space_group_ids?: Array<number>;
		/** IDs of member tags to apply to the member. IDs outside this community are ignored */
		member_tag_ids?: Array<number>;
		/** Profile fields key value pairs */
		community_member_profile_fields?: Record<string, string>;
	};
	'members.deactivate': {
		/** ID of the community member */
		id: string;
	};
	'members.delete': {
		/** Community member ID to delete */
		id: number;
	};
	'members.get': {
		/** ID of the community member */
		id: string;
		/** When false, profile_fields (the full definition of every profile field, repeated for each member) is omitted. flattened_profile_fields still holds each value by key, and list_profile_fields returns the definitions. Defaults to true, or false when called through the Circle MCP server. */
		include_profile_fields?: boolean;
	};
	'members.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
		/** Filter by member status. Defaults to `active`. - `active`: members who have completed profile setup (`profile_confirmed_at` is set). - `inactive`: invited members who have not yet completed profile setup. This is the same set shown in the admin UI under Audience → Manage → Invited. - `all`: both… */
		status?: 'active' | 'all' | 'inactive';
		/** When false, profile_fields (the full definition of every profile field, repeated for each member) is omitted. flattened_profile_fields still holds each value by key, and list_profile_fields returns the definitions. Defaults to true, or false when called through the Circle MCP server. */
		include_profile_fields?: boolean;
		/** Filter by Member Tag IDs (OR logic, comma-separated) */
		member_tag_ids?: Array<number>;
	};
	'members.search': {
		/** Email of the community member */
		email: string;
		/** When false, profile_fields (the full definition of every profile field, repeated for each member) is omitted. flattened_profile_fields still holds each value by key, and list_profile_fields returns the definitions. Defaults to true, or false when called through the Circle MCP server. */
		include_profile_fields?: boolean;
	};
	'members.update': {
		/** ID of the community member */
		id: string;
		/** When false, profile_fields (the full definition of every profile field, repeated for each member) is omitted. flattened_profile_fields still holds each value by key, and list_profile_fields returns the definitions. Defaults to true, or false when called through the Circle MCP server. */
		include_profile_fields?: boolean;
		/** signed_id of the avatar returned from the direct upload endpoint */
		avatar?: string;
		/** Display name of the member */
		name?: string;
		/** Headline shown on the member's profile */
		headline?: string;
		/** When true, the member's new posts and comments require admin approval before they are published */
		is_flagged?: boolean;
		/** Effective "member since" / joined date. Cannot be in the future. [PREVIEW - Only available to communities with the member-since override beta. Other communities get a 422.] */
		member_since?: string;
		preferences?: {
			/** Whether an admin allows this member to use direct messaging. When false, the member cannot use direct messaging regardless of the member's own messaging preference */
			messaging_enabled_by_admin?: boolean;
			/** Whether the member is shown in the member directory */
			visible_in_member_directory?: boolean;
			/** Whether the member's email is visible to other members, unless the community hides emails on member profiles */
			make_my_email_public?: boolean;
			/** The member's own direct messaging preference */
			messaging_enabled?: boolean;
		};
		/** IDs of spaces to add the member to. Existing space memberships are kept; IDs outside this community are ignored */
		space_ids?: Array<number>;
		/** IDs of space groups to add the member to. Existing space group memberships are kept; IDs outside this community are ignored */
		space_group_ids?: Array<number>;
		/** IDs of member tags to apply to the member. Existing tags are kept; IDs outside this community are ignored */
		member_tag_ids?: Array<number>;
		/** Profile fields key value pairs. For location fields, send a { source, source_id } object from GET /api/admin/v2/locations/search to set a geocoded location shown on the member map and used by radius search; a plain string sets text only with no map location. */
		community_member_profile_fields?: Record<
			string,
			| string
			| {
					/** The `source` of a GET /api/admin/v2/locations/search result */
					source: 'mapbox_v6';
					/** The `source_id` of a GET /api/admin/v2/locations/search result */
					source_id: string;
			  }
		>;
	};
	'messages.create': {
		rich_text_body: CirclesoRichTextBodyInput;
		/** Email of the community member to send a direct message to. */
		user_email?: string;
		/** Emails of the community members to message together in a group chat. */
		user_emails?: Array<string>;
		/** UUID of an existing chat room in the community to post the message in. */
		chat_room_uuid?: string;
		/** ID of a top-level message in the target chat room to reply to in its thread. */
		parent_message_id?: number;
	};
	'pageProfileFields.list': {
		/** Page name */
		page_name: 'signup' | 'edit_profile' | 'profile_view' | 'community_view';
	};
	'postFollowers.remove': {
		/** ID of the post to unfollow */
		post_id: number;
		/** ID of the community member who stops following the post */
		community_member_id: number;
	};
	'posts.create': {
		/** ID of the basic space to create the post in */
		space_id: number;
		/** Post status. Defaults to published. Use scheduled together with published_at to schedule the post. */
		status?: 'draft' | 'published' | 'scheduled';
		/** Title of the post */
		name: string;
		/** URL slug for the post. Generated from the name when omitted. */
		slug?: string;
		/** Post content in Tiptap JSON format. See https://api.circle.so/get-started/concepts/tiptap-editor */
		tiptap_body?: {
			body?: {
				type: string;
				content: Array<CirclesoTiptapNodeInput>;
			};
		};
		/** signed_id of the cover image */
		cover_image?: string;
		/** Custom HTML shown below the post. Saved only for community admins when the custom HTML feature is enabled for the community. */
		internal_custom_html?: string;
		/** When true, post lists show the full post body instead of a truncated preview */
		is_truncation_disabled?: boolean;
		/** When true, the post is closed to new comments */
		is_comments_closed?: boolean;
		/** Whether comments are shown on the post. Set to false to hide comments. */
		is_comments_enabled?: boolean | null;
		/** Whether likes are shown on the post. Set to false to hide likes. */
		is_liking_enabled?: boolean | null;
		/** When true, hides the author name and information on the post */
		hide_meta_info?: boolean;
		/** When true, the post does not appear in featured areas such as the homepage or weekly digest */
		hide_from_featured_areas?: boolean;
		/** SEO meta title for the post page */
		meta_title?: string;
		/** SEO meta description for the post page */
		meta_description?: string;
		/** Open Graph title used in link previews */
		opengraph_title?: string;
		/** Open Graph description used in link previews */
		opengraph_description?: string;
		/** Publish time as an ISO 8601 datetime. For scheduled posts, when the post goes live; for published posts, defaults to the creation time. Ignored for drafts. */
		published_at?: string;
		/** Creation timestamp to set on the post, as an ISO 8601 datetime */
		created_at?: string;
		/** IDs of topics to tag the post with */
		topics?: Array<number>;
		/** When true, suppresses notifications during this request. Defaults to false. Does not suppress notifications when a scheduled post is published later. */
		skip_notifications?: boolean;
		/** When true and the post is published, pins it to the top of its space */
		is_pinned?: boolean;
		/** email of the author (preferred over user_id) */
		user_email?: string;
		/** id of the author */
		user_id?: number;
	};
	'posts.delete': {
		/** ID of the basic post to delete */
		id: string;
	};
	'posts.get': {
		/** Post ID */
		id: number;
	};
	'posts.getSummary': {
		/** Post ID */
		post_id: number;
	};
	'posts.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 60, max 100 */
		per_page?: number;
		/** Basic type space ID */
		space_id?: number;
		/** Space Group ID */
		space_group_id?: number;
		/** Post status */
		status?: 'draft' | 'published' | 'scheduled' | 'all';
		/** Search text */
		search_text?: string;
		/** Only return posts tagged with any of these topic IDs. To send several, repeat the key with brackets: topics[]=1&topics[]=2. Without brackets, only the last ID is used. */
		topics?: Array<number>;
		/** Sort by */
		sort?:
			| 'oldest'
			| 'latest'
			| 'alphabetical'
			| 'likes'
			| 'latest_updated'
			| 'oldest_updated';
	};
	'posts.update': {
		/** ID of the basic post to update */
		id: string;
		/** Post content in Tiptap JSON format. See https://api.circle.so/get-started/concepts/tiptap-editor. The Tiptap body will be updated only for posts that already contain a Tiptap body. If the post does not have a Tiptap body, the tiptap_body will be ignored. */
		tiptap_body?: {
			body?: {
				type: string;
				content: Array<CirclesoTiptapNodeInput>;
			};
		};
		/** Title of the post. Omit to keep the current title. An existing title cannot be cleared. A body-only post can keep its empty title. */
		name?: string;
		/** signed_id of the cover image */
		cover_image?: string;
		/** Custom HTML shown below the post. Saved only for community admins when the custom HTML feature is enabled for the community. */
		internal_custom_html?: string;
		/** When true, post lists show the full post body instead of a truncated preview */
		is_truncation_disabled?: boolean;
		/** When true, the post is closed to new comments */
		is_comments_closed?: boolean;
		/** Whether comments are shown on the post. Set to false to hide comments. */
		is_comments_enabled?: boolean;
		/** Whether likes are shown on the post. Set to false to hide likes. */
		is_liking_enabled?: boolean;
		/** When true, hides the author name and information on the post */
		hide_meta_info?: boolean;
		/** When true, the post does not appear in featured areas such as the homepage or weekly digest */
		hide_from_featured_areas?: boolean;
		/** SEO meta title for the post page */
		meta_title?: string;
		/** SEO meta description for the post page */
		meta_description?: string;
		/** Open Graph title used in link previews */
		opengraph_title?: string;
		/** Open Graph description used in link previews */
		opengraph_description?: string;
		/** Publish time as an ISO 8601 datetime. For scheduled posts, when the post goes live; for published posts, the publish time shown. Ignored for drafts. */
		published_at?: string;
		/** IDs of topics for the post. Replaces the post's current topics. */
		topics?: Array<number>;
		/** Not used when updating a post */
		skip_notifications?: boolean;
		/** Pins (true) or unpins (false) the post at the top of its space. Applies only to published posts and when the API token's user can manage the space. */
		is_pinned?: boolean;
	};
	'profileFields.archive': {
		/** Profile field ID */
		id: number;
	};
	'profileFields.create': {
		profile_field: {
			/** Field label shown to members */
			label: string;
			/** Type of field to create */
			field_type:
				| 'text'
				| 'select'
				| 'checkbox'
				| 'textarea'
				| 'link'
				| 'number';
			/** Unique identifier for the field within the community. Lowercase letters, numbers and underscores only */
			key: string;
			/** Help text shown to members */
			description?: string;
			/** Placeholder text. Only meaningful for text, textarea and link fields */
			placeholder?: string;
			/** Whether members must fill the field in. Defaults to false */
			required?: boolean;
			/** Whether the field may be left empty. Defaults to false */
			allow_null?: boolean;
			/** The pages the field appears on. Send all four to state visibility explicitly */
			pages_attributes: Array<{
				/** Page the field appears on */
				name: 'signup' | 'edit_profile' | 'profile_view' | 'community_view';
				/** Whether the field is visible on this page */
				visible: boolean;
			}>;
			/** Options for a select or checkbox field. Required for those types, must be absent otherwise */
			choices_attributes?: Array<{
				/** Option label */
				value: string;
				/** Position of the option, ascending */
				sort_key?: number;
			}>;
			/** Formatting for a number field. Required for that type, must be absent otherwise */
			number_options_attributes?: {
				/** How the number is formatted */
				format: 'number' | 'percentage' | 'custom' | 'unformatted';
				/** Number of decimal places */
				decimal?: number;
				/** Custom text shown alongside the number. Required when format is custom */
				text?: string;
				/** Which side of the number the custom text sits on */
				position?: 'left' | 'right';
			};
		};
	};
	'profileFields.delete': {
		/** Archived profile field ID */
		id: number;
	};
	'profileFields.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
		/** Filter by label (case-insensitive partial match) */
		label?: string;
		/** Set to 'true' to search archived profile fields, omit or set to 'false' for active fields */
		archived?: string;
	};
	'profileFields.unarchive': {
		/** Profile field ID */
		id: number;
	};
	'profileFields.update': {
		/** Profile field ID */
		id: number;
		profile_field: {
			/** Field label shown to members */
			label?: string;
			/** Unique identifier for the field within the community. Cannot be changed on a platform field */
			key?: string;
			/** Help text shown to members */
			description?: string;
			/** Placeholder text. Only meaningful for text, textarea and link fields */
			placeholder?: string;
			/** Whether members must fill the field in */
			required?: boolean;
			/** Whether the field may be left empty */
			allow_null?: boolean;
			/** Visibility changes, addressed by page id */
			pages_attributes?: Array<{
				/** Id of a page belonging to this profile field */
				id: number;
				/** Whether the field is visible on this page */
				visible: boolean;
			}>;
			/** Option changes for a select or checkbox field. Omit id to add an option, send _destroy to remove one. Rejected for other field types */
			choices_attributes?: Array<{
				/** Id of an existing choice. Omit to add a new one */
				id?: number;
				/** Option label */
				value?: string;
				/** Position of the option, ascending */
				sort_key?: number;
				/** Set to true to delete this choice and every member's selection of it */
				_destroy?: boolean;
			}>;
			/** Formatting changes for a number field. Rejected for other field types */
			number_options_attributes?: {
				/** Id of the number options belonging to this profile field */
				id?: number;
				/** How the number is formatted */
				format?: 'number' | 'percentage' | 'custom' | 'unformatted';
				/** Number of decimal places */
				decimal?: number;
				/** Custom text shown alongside the number. Required when format is custom */
				text?: string;
				/** Which side of the number the custom text sits on */
				position?: 'left' | 'right';
			};
		};
	};
	'reviews.get': {
		/** Community review ID */
		id: number;
	};
	'reviews.getSummary': Record<string, never>;
	'reviews.list': {
		/** Page number */
		page?: number;
		/** Records per page (max 50) */
		per_page?: number;
		/** Free-text search across the review description, reviewer name, and tags */
		query?: string;
		/** Filter to reviews with this star rating */
		rating?: 1 | 2 | 3 | 4 | 5;
		/** Sort order. Defaults to newest */
		sort?: 'newest' | 'oldest' | 'highest' | 'lowest';
	};
	'search.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 15 */
		per_page?: number;
		/** Search query. Leave empty to match everything. */
		query?: string;
		/** Search type */
		type?:
			| 'general'
			| 'members'
			| 'posts'
			| 'comments'
			| 'spaces'
			| 'lessons'
			| 'events'
			| 'entity_list'
			| 'mentions';
		/** Mention scope */
		mention_scope?: 'space' | 'group_chat' | 'thread' | 'direct';
		/** Filters */
		filters?: {
			/** IDs of spaces to restrict results to */
			space_ids?: Array<string>;
			/** IDs of post topics to restrict results to */
			topic_ids?: Array<string>;
			/** IDs of member tags to restrict results to */
			member_tag_ids?: Array<string>;
			/** Matches results whose author name contains this text */
			author_name?: string;
			/** Event timing, applied only when type is events: upcoming for events starting now or later, past for events that already started */
			status?: 'upcoming' | 'past';
		};
	};
	'segments.create': {
		/** Segment title, up to 140 characters. Required for segments saved to the Segments page. */
		title: string;
		/** Set to true for a segment saved to the Segments page; false is used for audiences that belong to a broadcast or workflow. Only applied when creating a segment. */
		visible: boolean;
		rules: CirclesoCommunitySegmentRulesParamsInput;
		/** Links the segment to the resource that uses it as its audience. Only applied when creating a segment. */
		community_segment_consumer_attributes?: {
			/** ID of the resource that uses the segment, such as a broadcast or workflow ID. */
			consumer_id?: string;
			/** Type of the resource that uses the segment, such as "Broadcast" or "Workflows::Workflow". */
			consumer_type?: string;
		};
	};
	'segments.delete': {
		/** ID of the community segment to delete */
		id: string;
	};
	'segments.duplicate': {
		/** ID of the community segment to duplicate */
		id: string;
		/** Title for the duplicated community segment */
		title: string;
	};
	'segments.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
		/** Filter by title */
		title?: string;
	};
	'segments.update': {
		/** ID of the community segment to update */
		id: string;
		/** Segment title, up to 140 characters. */
		title?: string;
		rules?: CirclesoCommunitySegmentRulesParamsInput;
	};
	'spaceGroupMembers.add': {
		/** ID of the space group to add the member to */
		space_group_id: number;
		/** Email of the community member to add. The user must already be a member of the community. */
		email: string;
	};
	'spaceGroupMembers.get': {
		/** Email of the user */
		email: string;
		/** ID of the space group */
		space_group_id: number;
	};
	'spaceGroupMembers.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 60, max 100 */
		per_page?: number;
		/** Space Group ID */
		space_group_id: number;
		/** Space group member status. By default, it returns all members. */
		status?: 'active' | 'inactive' | 'all';
	};
	'spaceGroupMembers.remove': {
		/** Email of the user */
		email: string;
		/** ID of the space group */
		space_group_id: number;
	};
	'spaceGroups.create': {
		/** Name of the space group. Must be unique within the community. */
		name: string;
		/** URL slug for the space group. Defaults to a slug made from the name. A random suffix is added if the slug is already taken. */
		slug?: string;
		/** When true, only members of spaces in this group see the group in their sidebar, and non-members do not see posts from its spaces on the homepage and profile pages */
		is_hidden_from_non_members?: boolean;
		/** When true, the number of members in the space group is hidden */
		hide_members_count?: boolean;
		/** When true, community members can create their own spaces in this group */
		allow_members_to_create_spaces?: boolean;
		/** When true, members of the space group are added to new spaces created in it */
		automatically_add_members_to_new_spaces?: boolean;
		/** When true, members who join a space in this group are also added to the space group */
		add_members_to_space_group_on_space_join?: boolean;
		/** When true, the sidebar shows only the spaces in this group that the member has joined */
		hide_non_member_spaces_from_sidebar?: boolean;
	};
	'spaceGroups.delete': {
		/** Space Group ID */
		id: number;
	};
	'spaceGroups.get': {
		/** Space Group ID */
		id: number;
	};
	'spaceGroups.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 60, max 100 */
		per_page?: number;
		/** Filter by name */
		name?: string;
	};
	'spaceGroups.update': {
		/** Space Group ID */
		id: number;
		/** Name of the space group. Must be unique within the community. */
		name?: string;
		/** URL slug for the space group. A random suffix is added if the slug is already taken. */
		slug?: string;
		/** When true, only members of spaces in this group see the group in their sidebar, and non-members do not see posts from its spaces on the homepage and profile pages */
		is_hidden_from_non_members?: boolean;
		/** When true, the number of members in the space group is hidden */
		hide_members_count?: boolean;
		/** When true, community members can create their own spaces in this group */
		allow_members_to_create_spaces?: boolean;
		/** When true, members of the space group are added to new spaces created in it */
		automatically_add_members_to_new_spaces?: boolean;
		/** When true, members who join a space in this group are also added to the space group */
		add_members_to_space_group_on_space_join?: boolean;
		/** When true, the sidebar shows only the spaces in this group that the member has joined */
		hide_non_member_spaces_from_sidebar?: boolean;
		/** IDs of the community members who should be the group's moderators. A non-empty list replaces the current moderators, so members left out stop being moderators; omitted or empty leaves moderators unchanged. */
		moderator_community_member_ids?: Array<number>;
	};
	'spaceMembers.add': {
		/** Email of the user to add to the space */
		email: string;
		/** ID of the space to add the user to */
		space_id: number;
	};
	'spaceMembers.get': {
		/** Email */
		email: string;
		/** Space ID */
		space_id: number;
	};
	'spaceMembers.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 60, max 100 */
		per_page?: number;
		/** Space ID */
		space_id: number;
		/** Space member status. By default, it returns all members. */
		status?: 'active' | 'inactive' | 'all';
	};
	'spaceMembers.remove': {
		/** Email */
		email: string;
		/** Space ID */
		space_id: number;
	};
	'spaces.create': {
		/** Name of the space */
		name: string;
		/** URL slug for the space. Defaults to a slug made from the name. A random suffix is added if the slug is already taken. */
		slug?: string;
		/** signed_id of the cover image */
		cover_image?: string;
		/** Whether the cover image is shown on the space */
		cover_image_visible?: boolean;
		/** Display style of the cover image */
		cover_image_display_style?: 'normal' | 'wide';
		/** When true, the space is private: members who have not joined it see a lock screen instead of its content. Combine with is_hidden_from_non_members to make the space secret. */
		is_private?: boolean;
		/** When true together with is_private, the space is secret and hidden from community members who have not joined it */
		is_hidden_from_non_members?: boolean;
		/** When true, the space is hidden from logged-out visitors */
		is_hidden?: boolean;
		/** URL of the button on the lock screen that non-members see on a private space */
		locked_button_url?: string;
		/** Label of the button on the lock screen that non-members see on a private space */
		locked_button_label?: string;
		/** Heading of the lock screen that non-members see on a private space */
		locked_page_heading?: string;
		/** Description text of the lock screen that non-members see on a private space */
		locked_page_description?: string;
		/** When true, regular space members cannot create posts in the space; community admins and space moderators still can */
		is_post_disabled?: boolean;
		/** Default sort order for posts in the space: oldest, latest, popular, likes, new_activity, or alphabetical */
		default_sort?: string;
		/** When true, hides the post sort filter from members */
		hide_sorting?: boolean;
		/** ID of the space group to create the space in. Defaults to the community's first space group. */
		space_group_id?: number;
		/** IDs of topics to assign to the space, in display order. IDs that do not belong to the community are ignored. */
		topics?: Array<number>;
		custom_emoji?: {
			/** Emoji character used as the space icon */
			emoji?: string;
		};
		/** Type of space. Defaults to basic and cannot be changed after creation. */
		space_type?: 'basic' | 'event' | 'members' | 'image' | 'course' | 'chat';
		/** Only for event spaces */
		event_auto_rsvp_enabled?: boolean;
		/** Members will see an in-app notification when new events are posted */
		default_in_app_notification_setting?: 'never' | 'all';
		/** Members will see a mobile notification when new events are posted */
		default_mobile_notification_setting?: 'never' | 'all';
		/** Members will receive an email notification when new events are posted */
		default_notification_setting?: 'never' | 'all';
		/** Course space configuration */
		course_setting?: {
			/** Course type. Defaults to self_paced. */
			course_type?: 'self_paced' | 'scheduled' | 'structured';
			/** Whether course admins are notified about new comments in the course. Defaults to true. */
			new_comment_notification_enabled?: boolean;
			/** When true, members must complete lessons in order before later lessons unlock. Defaults to false. */
			enforce_lessons_order?: boolean;
			/** Word used to name lessons in the course */
			custom_lesson_label?:
				| 'activity'
				| 'assignment'
				| 'challenge'
				| 'class'
				| 'day'
				| 'exercise'
				| 'lecture'
				| 'lesson'
				| 'practice'
				| 'session'
				| 'topic'
				| 'tutorial'
				| 'workshop';
			/** Word used to name sections in the course */
			custom_section_label?:
				| 'chapter'
				| 'level'
				| 'module'
				| 'part'
				| 'path'
				| 'phase'
				| 'section'
				| 'stage'
				| 'track'
				| 'unit'
				| 'week';
			/** Whether lesson thumbnails are shown in the course. Can only be false when display_view is list. Defaults to true. */
			lesson_thumbnails_visible?: boolean;
		};
		/** signed_id of the thumbnail image for event spaces */
		thumbnail_image?: string;
		/** Members will see an in-app notification when mentioned */
		default_mention_in_app_notification_setting?: 'never' | 'all';
		/** Members will see a mobile notification when mentioned */
		default_mention_mobile_notification_setting?: 'never' | 'all';
		/** Hide space from sidebar navigation */
		hide_from_sidebar?: boolean;
		/** Hide right sidebar in space */
		hide_right_sidebar?: boolean;
		/** Require topic selection when posting */
		require_topic_selection?: boolean;
		/** Default display view for the space */
		display_view?:
			| 'posts'
			| 'cards'
			| 'list'
			| 'thumbnail'
			| 'feed'
			| 'masonry'
			| 'grid'
			| 'calendar';
		/** Prevent members from adding other members to the space */
		prevent_members_from_adding_others?: boolean;
		/** Hide space from featured areas */
		hide_from_featured_areas?: boolean;
		/** Disable cover images on member posts */
		disable_member_post_covers?: boolean;
		/** Hide the member count display */
		hide_members_count?: boolean;
		/** Custom label for pinned posts */
		pinned_posts_label?: string;
		/** Show lock icon for non-members */
		show_lock_icon_for_non_members?: boolean;
		/** Hide post settings */
		hide_post_settings?: boolean;
		/** Default sort order for comments */
		default_comment_sort?: 'oldest' | 'latest';
		/** Default sort order for members */
		default_member_sort?: 'oldest' | 'latest' | 'alphabetical';
		/** Simple emoji string for the space */
		emoji?: string;
		/** Default tab to show when entering the space */
		default_tab?: string;
		/** Show the tab bar navigation */
		show_tab_bar?: boolean;
		/** Show next event information for event spaces */
		show_next_event?: boolean;
		/** Visible tabs configuration for the space */
		visible_tabs?: {
			/** Show posts tab */
			posts?: boolean;
			/** Show members tab */
			members?: boolean;
			/** Show upcoming events tab */
			upcoming?: boolean;
			/** Show past events tab */
			past?: boolean;
		};
		/** SEO meta tag attributes */
		meta_tag_attributes?: {
			/** SEO meta description for the space page */
			meta_description?: string;
			/** SEO meta title for the space page */
			meta_title?: string;
			/** Open Graph description used when the space link is shared */
			opengraph_description?: string;
			/** Open Graph title used when the space link is shared */
			opengraph_title?: string;
			/** signed_id of the Open Graph image used when the space link is shared */
			opengraph_image?: string;
		};
	};
	'spaces.delete': {
		/** Space ID */
		id: number;
	};
	'spaces.get': {
		/** Space ID */
		id: number;
	};
	'spaces.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 60 */
		per_page?: number;
		/** Sort by */
		sort?:
			| 'active'
			| 'oldest'
			| 'alphabetical'
			| 'likes'
			| 'latest_updated'
			| 'oldest_updated'
			| 'latest_profile_confirmed';
		/** Only return spaces in this space group */
		space_group_id?: number;
		/** Only return spaces of this type */
		space_type?: 'basic' | 'event' | 'members' | 'image' | 'course' | 'chat';
	};
	'spaces.update': {
		/** Space ID */
		id: number;
		/** Name of the space */
		name?: string;
		/** signed_id of the cover image */
		cover_image?: string;
		/** Whether the cover image is shown on the space */
		cover_image_visible?: boolean;
		/** Display style of the cover image */
		cover_image_display_style?: 'normal' | 'wide';
		/** When true, the space is private: members who have not joined it see a lock screen instead of its content. Combine with is_hidden_from_non_members to make the space secret. */
		is_private?: boolean;
		/** When true together with is_private, the space is secret and hidden from community members who have not joined it */
		is_hidden_from_non_members?: boolean;
		/** Only valid for course spaces; set to false to publish a course */
		is_draft?: boolean;
		/** When true, the space is hidden from logged-out visitors */
		is_hidden?: boolean;
		/** URL of the button on the lock screen that non-members see on a private space */
		locked_button_url?: string;
		/** Label of the button on the lock screen that non-members see on a private space */
		locked_button_label?: string;
		/** Heading of the lock screen that non-members see on a private space */
		locked_page_heading?: string;
		/** Description text of the lock screen that non-members see on a private space */
		locked_page_description?: string;
		/** When true, regular space members cannot create posts in the space; community admins and space moderators still can */
		is_post_disabled?: boolean;
		/** Default sort order for posts in the space: oldest, latest, popular, likes, new_activity, or alphabetical */
		default_sort?: string;
		/** When true, hides the post sort filter from members */
		hide_sorting?: boolean;
		/** ID of the space group to move the space to */
		space_group_id?: number;
		/** IDs of topics to assign to the space, in display order. Replaces the current topics; omit to leave them unchanged. IDs that do not belong to the community are ignored. */
		topics?: Array<number>;
		custom_emoji?: {
			/** Emoji character used as the space icon */
			emoji?: string;
		};
		/** Only for event spaces */
		event_auto_rsvp_enabled?: boolean;
		/** Members will see an in-app notification when new events are posted */
		default_in_app_notification_setting?: 'never' | 'all';
		/** Members will see a mobile notification when new events are posted */
		default_mobile_notification_setting?: 'never' | 'all';
		/** Members will receive an email notification when new events are posted */
		default_notification_setting?: 'never' | 'all';
		/** Course space configuration */
		course_setting_attributes?: {
			/** Course type. Defaults to self_paced. */
			course_type?: 'self_paced' | 'scheduled' | 'structured';
			/** Whether course admins are notified about new comments in the course. Defaults to true. */
			new_comment_notification_enabled?: boolean;
			/** When true, members must complete lessons in order before later lessons unlock. Defaults to false. */
			enforce_lessons_order?: boolean;
			/** Word used to name lessons in the course */
			custom_lesson_label?:
				| 'activity'
				| 'assignment'
				| 'challenge'
				| 'class'
				| 'day'
				| 'exercise'
				| 'lecture'
				| 'lesson'
				| 'practice'
				| 'session'
				| 'topic'
				| 'tutorial'
				| 'workshop';
			/** Word used to name sections in the course */
			custom_section_label?:
				| 'chapter'
				| 'level'
				| 'module'
				| 'part'
				| 'path'
				| 'phase'
				| 'section'
				| 'stage'
				| 'track'
				| 'unit'
				| 'week';
			/** Whether lesson thumbnails are shown in the course. Can only be false when display_view is list. Defaults to true. */
			lesson_thumbnails_visible?: boolean;
		};
		/** signed_id of the thumbnail image for event spaces */
		thumbnail_image?: string;
		/** Members will see an in-app notification when mentioned */
		default_mention_in_app_notification_setting?: 'never' | 'all';
		/** Members will see a mobile notification when mentioned */
		default_mention_mobile_notification_setting?: 'never' | 'all';
		/** Hide space from sidebar navigation */
		hide_from_sidebar?: boolean;
		/** Hide right sidebar in space */
		hide_right_sidebar?: boolean;
		/** Require topic selection when posting */
		require_topic_selection?: boolean;
		/** Default display view for the space */
		display_view?:
			| 'posts'
			| 'cards'
			| 'list'
			| 'thumbnail'
			| 'feed'
			| 'masonry'
			| 'grid'
			| 'calendar';
		/** Prevent members from adding other members to the space */
		prevent_members_from_adding_others?: boolean;
		/** Hide space from featured areas */
		hide_from_featured_areas?: boolean;
		/** Disable cover images on member posts */
		disable_member_post_covers?: boolean;
		/** Hide the member count display */
		hide_members_count?: boolean;
		/** Custom label for pinned posts */
		pinned_posts_label?: string;
		/** Show lock icon for non-members */
		show_lock_icon_for_non_members?: boolean;
		/** Hide post settings */
		hide_post_settings?: boolean;
		/** Default sort order for comments */
		default_comment_sort?: 'oldest' | 'latest';
		/** Default sort order for members */
		default_member_sort?: 'oldest' | 'latest' | 'alphabetical';
		/** Simple emoji string for the space */
		emoji?: string;
		/** Default tab to show when entering the space */
		default_tab?: string;
		/** Show the tab bar navigation */
		show_tab_bar?: boolean;
		/** Show next event information for event spaces */
		show_next_event?: boolean;
		/** Visible tabs configuration for the space */
		visible_tabs?: {
			/** Show posts tab */
			posts?: boolean;
			/** Show members tab */
			members?: boolean;
			/** Show upcoming events tab */
			upcoming?: boolean;
			/** Show past events tab */
			past?: boolean;
		};
		/** SEO meta tag attributes */
		meta_tag_attributes?: {
			/** SEO meta description for the space page */
			meta_description?: string;
			/** SEO meta title for the space page */
			meta_title?: string;
			/** Open Graph description used when the space link is shared */
			opengraph_description?: string;
			/** Open Graph title used when the space link is shared */
			opengraph_title?: string;
			/** signed_id of the Open Graph image used when the space link is shared */
			opengraph_image?: string;
		};
		/** Show chat history to new members in chat spaces */
		chat_room_show_history?: boolean;
		/** Description for the chat room in chat spaces */
		chat_room_description?: string;
	};
	'taggedMembers.create': {
		/** ID of the member tag to apply */
		member_tag_id: number;
		/** Email of the community member to tag */
		user_email: string;
	};
	'taggedMembers.delete': {
		/** User Email */
		user_email: string;
		/** Member Tag ID */
		member_tag_id: number;
	};
	'taggedMembers.get': {
		/** Tagged Member ID */
		id: string;
	};
	'taggedMembers.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
		/** Filter by Member Tag IDs (OR logic, comma-separated) */
		member_tag_ids?: Array<number>;
	};
	'topics.create': {
		/** Name of the topic. Must be unique within the community, ignoring case. */
		name: string;
		/** Toggles if only admins and moderators can select this topic */
		admin_only?: boolean;
		/** Array of space IDs to be assigned to the topic */
		space_ids?: Array<number>;
	};
	'topics.delete': {
		/** Topic ID */
		id: number;
	};
	'topics.get': {
		/** Topic ID */
		id: number;
	};
	'topics.list': {
		/** Page number */
		page?: number;
		/** Number of records per page. Defaults to 10, max 100 */
		per_page?: number;
		/** query by name */
		name?: string;
		/** Sorting parameters (sort by name in ascending order, name in descending order, and by newest. Default is oldest) */
		sort?: 'oldest' | 'newest' | 'alphabetical' | 'alphabetical_desc';
	};
	'topics.update': {
		/** Topic ID */
		id: number;
		/** Name of the topic. Must be unique within the community, ignoring case. */
		name?: string;
		/** Toggles if only admins and moderators can select this topic */
		admin_only?: boolean;
		/** Array of space IDs to be assigned to the topic */
		space_ids?: Array<number> | null;
	};
	'workflows.activate': {
		/** UUID of the workflow to activate */
		id: string;
	};
	'workflows.deactivate': {
		/** UUID of the workflow to deactivate */
		id: string;
	};
	'workflows.duplicate': {
		/** UUID of the workflow to duplicate */
		id: string;
	};
	'workflows.get': {
		/** UUID of the workflow */
		id: string;
	};
	'workflows.list': {
		/** Filter by workflow name (substring match). */
		query?: string;
		/** Filter by status. Omit to include archived; use `all` to exclude archived; use `archived` for only archived. */
		status?: 'draft' | 'active' | 'inactive' | 'archived' | 'all';
		/** Filter by type: dynamic (Automation), bulk_action (Bulk action), scheduled (Scheduled). Use `all`, or omit, for every type. */
		workflow_type?: 'dynamic' | 'bulk_action' | 'scheduled' | 'all';
		/** Page number (min 1) */
		page?: number;
		/** Records per page. Defaults to 10, max 100 */
		per_page?: number;
	};
};

type CirclesoDocumentedOutputs = {
	'accessGroupMembers.add': {
		message?: string | null;
	};
	'accessGroupMembers.get': CirclesoAccessGroupCommunityMember;
	'accessGroupMembers.list': CirclesoAccessGroupCommunityMembers;
	'accessGroupMembers.remove': {
		message?: string | null;
	};
	'accessGroups.archive': {
		success?: boolean | null;
		message?: string | null;
	};
	'accessGroups.create': CirclesoAccessGroup;
	'accessGroups.list': CirclesoAccessGroups;
	'accessGroups.unarchive': CirclesoAccessGroup;
	'accessGroups.update': CirclesoAccessGroup;
	'comments.create': CirclesoComment;
	'comments.delete': {
		message?: string | null;
	};
	'comments.get': CirclesoComment;
	'comments.list': CirclesoCommentsList;
	'community.get': CirclesoCommunity;
	'community.update': CirclesoCommunity;
	'contactNotes.create': CirclesoContactNote;
	'contactNotes.list': CirclesoContactNotesList;
	'courseProgress.update': {
		success?: boolean | null;
		message?: string | null;
	};
	'courseSections.create': CirclesoCourseSection;
	'courseSections.delete': {
		/** Circleso accepted the call; it answered with no body. */
		success: true;
	};
	'courseSections.get': CirclesoCourseSection;
	'courseSections.list': CirclesoCourseSectionsList;
	'courseSections.update': CirclesoCourseSection;
	'directoryFilterControls.create': CirclesoFilterKitControl;
	'directoryFilterControls.delete': {
		success?: boolean | null;
		message?: string | null;
	};
	'directoryFilterControls.get': CirclesoFilterKitControl;
	'directoryFilterControls.list': CirclesoFilterKitControlsList;
	'directoryFilterControls.update': CirclesoFilterKitControl;
	'directoryFilters.get': CirclesoFilterResponse;
	'embeds.create': CirclesoEmbed;
	'embeds.get': CirclesoEmbed;
	'eventAttendees.create': {
		/** Message describing the resulting attendee state */
		message?: string | null;
		/** Resulting RSVP state; omitted when the attendee is unconfirmed */
		rsvp_status?: string | null;
	};
	'eventAttendees.delete': {
		/** Message */
		message?: string | null;
	};
	'eventAttendees.list': CirclesoEventAttendeesList;
	'events.create': CirclesoEvent;
	'events.delete': {
		message?: string | null;
	};
	'events.duplicate': CirclesoEvent;
	'events.get': CirclesoEvent;
	'events.list': CirclesoEventList;
	'events.update': CirclesoEvent;
	'flaggedContent.approve': CirclesoFlaggedContent;
	'flaggedContent.create': CirclesoFlaggedContent;
	'flaggedContent.list': CirclesoFlaggedContentsList;
	'flaggedContent.reject': CirclesoFlaggedContent;
	'forms.create': CirclesoForm;
	'forms.delete': {
		success?: boolean | null;
		message?: string | null;
	};
	'forms.duplicate': CirclesoForm;
	'forms.get': CirclesoForm;
	'forms.list': CirclesoFormList;
	'forms.listSubmissions': CirclesoFormSubmissionList;
	'forms.submit': CirclesoFormSubmissionCreateResponse;
	'forms.update': CirclesoForm;
	'gamification.getLeaderboard': CirclesoLeaderboard;
	'imagePosts.create': CirclesoImagePostCreatedResponse;
	'imagePosts.delete': CirclesoBasicPostDeletedResponse;
	'imagePosts.duplicate': CirclesoImagePostCreatedResponse;
	'imagePosts.get': CirclesoImagePost;
	'imagePosts.list': CirclesoImagePostsList;
	'leads.create': CirclesoCommunityLead;
	'leads.delete': {
		message?: string | null;
	};
	'lessons.create': CirclesoCourseLesson;
	'lessons.delete': {
		success?: boolean | null;
		message?: string | null;
	};
	'lessons.get': CirclesoCourseLesson;
	'lessons.list': CirclesoCourseLessonsList;
	'lessons.reorder': {
		success?: boolean | null;
		message?: string | null;
	};
	'lessons.update': CirclesoCourseLesson;
	'live.listRooms': CirclesoLiveRoomList;
	'locations.search': CirclesoLocationSearchResults;
	'memberAccessGroups.list': CirclesoCommunityMemberAccessGroups;
	'memberSpaces.list': CirclesoSpaces;
	'memberTags.create': CirclesoMemberTag;
	'memberTags.delete': {
		success?: boolean | null;
		message?: string | null;
	};
	'memberTags.get': CirclesoMemberTag;
	'memberTags.list': CirclesoMemberTagsList;
	'memberTags.update': CirclesoMemberTag;
	'members.ban': {
		message?: string | null;
	};
	'members.create': CirclesoCommunityMemberCreated;
	'members.deactivate': {
		message?: string | null;
	};
	'members.delete': {
		message?: string | null;
	};
	'members.get': CirclesoCommunityMember;
	'members.list': CirclesoCommunityMemberList;
	'members.search': CirclesoCommunityMember;
	'members.update': CirclesoCommunityMember;
	'messages.create': CirclesoJsonValue;
	'pageProfileFields.list': CirclesoPageProfileFields;
	'postFollowers.remove': CirclesoJsonValue;
	'posts.create': CirclesoBasicPostCreatedResponse;
	'posts.delete': CirclesoBasicPostDeletedResponse;
	'posts.get': CirclesoBasicPost;
	'posts.getSummary': CirclesoAiSummary;
	'posts.list': CirclesoPostsList;
	'posts.update': CirclesoBasicPostUpdatedResponse;
	'profileFields.archive': {
		success?: boolean | null;
		message?: string | null;
	};
	'profileFields.create': CirclesoProfileField;
	'profileFields.delete': {
		success?: boolean | null;
		message?: string | null;
	};
	'profileFields.list': {
		page?: number | null;
		per_page?: number | null;
		has_next_page?: boolean | null;
		count?: number | null;
		page_count?: number | null;
		records?: Array<CirclesoProfileField> | null;
	};
	'profileFields.unarchive': {
		success?: boolean | null;
		message?: string | null;
	};
	'profileFields.update': CirclesoProfileField;
	'reviews.get': CirclesoCommunityReview;
	'reviews.getSummary': CirclesoCommunityReviewsSummary;
	'reviews.list': CirclesoCommunityReviewsList;
	'search.list': CirclesoAdvancedSearchResults;
	'segments.create': CirclesoCommunitySegment;
	'segments.delete': CirclesoJsonValue;
	'segments.duplicate': CirclesoCommunitySegment;
	'segments.list': CirclesoCommunitySegmentsList;
	'segments.update': CirclesoCommunitySegment;
	'spaceGroupMembers.add': {
		success?: boolean | null;
		message?: string | null;
	};
	'spaceGroupMembers.get': CirclesoSpaceGroupMember;
	'spaceGroupMembers.list': CirclesoSpaceGroupMembers;
	'spaceGroupMembers.remove': {
		success?: boolean | null;
		message?: string | null;
	};
	'spaceGroups.create': CirclesoSpaceGroup;
	'spaceGroups.delete': {
		success?: boolean | null;
		message?: string | null;
	};
	'spaceGroups.get': CirclesoSpaceGroup;
	'spaceGroups.list': CirclesoSpaceGroups;
	'spaceGroups.update': CirclesoSpaceGroup;
	'spaceMembers.add': {
		success?: boolean | null;
		message?: string | null;
	};
	'spaceMembers.get': CirclesoSpaceMember;
	'spaceMembers.list': CirclesoSpaceMembers;
	'spaceMembers.remove': {
		message?: string | null;
	};
	'spaces.create': CirclesoSpaceCreateResponse;
	'spaces.delete': {
		success?: boolean | null;
		message?: string | null;
	};
	'spaces.get': CirclesoSpace;
	'spaces.list': CirclesoSpaces;
	'spaces.update': CirclesoSpace;
	'taggedMembers.create': {
		message?: string | null;
	};
	'taggedMembers.delete': CirclesoJsonValue;
	'taggedMembers.get': CirclesoTaggedMember;
	'taggedMembers.list': CirclesoTaggedMembers;
	'topics.create': CirclesoTopic;
	'topics.delete': {
		success?: boolean | null;
		message?: string | null;
	};
	'topics.get': CirclesoTopic;
	'topics.list': CirclesoTopicsList;
	'topics.update': CirclesoTopic;
	'workflows.activate': CirclesoWorkflow;
	'workflows.deactivate': CirclesoWorkflow;
	'workflows.duplicate': CirclesoWorkflow;
	'workflows.get': CirclesoWorkflowDetail;
	'workflows.list': CirclesoWorkflowsList;
};

type CirclesoWriteOperation =
	| 'accessGroupMembers.add'
	| 'accessGroupMembers.remove'
	| 'accessGroups.archive'
	| 'accessGroups.create'
	| 'accessGroups.unarchive'
	| 'accessGroups.update'
	| 'comments.create'
	| 'comments.delete'
	| 'community.update'
	| 'contactNotes.create'
	| 'courseProgress.update'
	| 'courseSections.create'
	| 'courseSections.delete'
	| 'courseSections.update'
	| 'directoryFilterControls.create'
	| 'directoryFilterControls.delete'
	| 'directoryFilterControls.update'
	| 'embeds.create'
	| 'eventAttendees.create'
	| 'eventAttendees.delete'
	| 'events.create'
	| 'events.delete'
	| 'events.duplicate'
	| 'events.update'
	| 'flaggedContent.approve'
	| 'flaggedContent.create'
	| 'flaggedContent.reject'
	| 'forms.create'
	| 'forms.delete'
	| 'forms.duplicate'
	| 'forms.submit'
	| 'forms.update'
	| 'imagePosts.create'
	| 'imagePosts.delete'
	| 'imagePosts.duplicate'
	| 'leads.create'
	| 'leads.delete'
	| 'lessons.create'
	| 'lessons.delete'
	| 'lessons.reorder'
	| 'lessons.update'
	| 'memberTags.create'
	| 'memberTags.delete'
	| 'memberTags.update'
	| 'members.ban'
	| 'members.create'
	| 'members.deactivate'
	| 'members.delete'
	| 'members.update'
	| 'messages.create'
	| 'postFollowers.remove'
	| 'posts.create'
	| 'posts.delete'
	| 'posts.update'
	| 'profileFields.archive'
	| 'profileFields.create'
	| 'profileFields.delete'
	| 'profileFields.unarchive'
	| 'profileFields.update'
	| 'segments.create'
	| 'segments.delete'
	| 'segments.duplicate'
	| 'segments.update'
	| 'spaceGroupMembers.add'
	| 'spaceGroupMembers.remove'
	| 'spaceGroups.create'
	| 'spaceGroups.delete'
	| 'spaceGroups.update'
	| 'spaceMembers.add'
	| 'spaceMembers.remove'
	| 'spaces.create'
	| 'spaces.delete'
	| 'spaces.update'
	| 'taggedMembers.create'
	| 'taggedMembers.delete'
	| 'topics.create'
	| 'topics.delete'
	| 'topics.update'
	| 'workflows.activate'
	| 'workflows.deactivate'
	| 'workflows.duplicate';

type CirclesoWriteAcknowledgment = {
	success: true;
	status: number;
	responseVerified: false;
	response?: unknown;
};

export type CirclesoOperationOutputs = {
	[Id in keyof CirclesoDocumentedOutputs]:
		| CirclesoDocumentedOutputs[Id]
		| (Id extends CirclesoWriteOperation ? CirclesoWriteAcknowledgment : never);
};
