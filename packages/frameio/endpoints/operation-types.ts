// Generated from Frameio's OpenAPI spec (https://api.frame.io/v4/openapi.json,
// fetched 2026-12-11); frameio-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type FrameioJsonValue =
	| null
	| boolean
	| number
	| string
	| FrameioJsonValue[]
	| { [key: string]: FrameioJsonValue | undefined };

export const FRAMEIO_OPERATION_IDS = [
	'accountProjects.list',
	'accountUserRoles.list',
	'accountUserRoles.update',
	'accounts.list',
	'actions.delete',
	'actions.get',
	'actions.list',
	'actions.update',
	'assets.search',
	'auditLogs.list',
	'collections.get',
	'collections.list',
	'comments.create',
	'comments.delete',
	'comments.deleteAttachment',
	'comments.get',
	'comments.list',
	'comments.update',
	'files.bulkCopy',
	'files.bulkMove',
	'files.copy',
	'files.createRemoteUpload',
	'files.delete',
	'files.get',
	'files.getUploadStatus',
	'files.importFromCloud',
	'files.list',
	'files.move',
	'files.update',
	'folderUserRoles.delete',
	'folderUserRoles.list',
	'folderUserRoles.update',
	'folders.bulkCopy',
	'folders.bulkMove',
	'folders.copy',
	'folders.create',
	'folders.delete',
	'folders.get',
	'folders.list',
	'folders.listChildren',
	'folders.move',
	'folders.update',
	'groups.addAdobeGroupToAccount',
	'groups.addUsers',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.removeMember',
	'groups.update',
	'invitedProjects.list',
	'metadata.bulkUpdate',
	'metadata.fieldDefinitions.create',
	'metadata.fieldDefinitions.delete',
	'metadata.fieldDefinitions.list',
	'metadata.fieldDefinitions.update',
	'metadata.get',
	'projectGroupRoles.delete',
	'projectGroupRoles.list',
	'projectGroupRoles.update',
	'projectUserRoles.delete',
	'projectUserRoles.list',
	'projectUserRoles.update',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.recentlyDeleted',
	'projects.update',
	'shares.addAsset',
	'shares.addReviewers',
	'shares.create',
	'shares.delete',
	'shares.get',
	'shares.list',
	'shares.listActivities',
	'shares.listAssets',
	'shares.listReviewers',
	'shares.removeAsset',
	'shares.removeReviewers',
	'shares.update',
	'users.me',
	'versionStacks.copy',
	'versionStacks.create',
	'versionStacks.get',
	'versionStacks.list',
	'versionStacks.listChildren',
	'versionStacks.move',
	'versionStacks.reorder',
	'webhookSubscriptions.delete',
	'webhookSubscriptions.get',
	'webhookSubscriptions.list',
	'webhookSubscriptions.update',
	'workspaceGroupRoles.delete',
	'workspaceGroupRoles.update',
	'workspaceUserRoles.delete',
	'workspaceUserRoles.list',
	'workspaceUserRoles.update',
	'workspaces.create',
	'workspaces.delete',
	'workspaces.get',
	'workspaces.list',
	'workspaces.update',
] as const;

export type FrameioOperationId = (typeof FRAMEIO_OPERATION_IDS)[number];

export type FrameioAccountRoleDataInput = {
	role: 'member' | 'admin';
};

export type FrameioAnchorInput = {
	/** Horizontal comment anchor location. */
	x: number;
	/** Vertical comment anchor location. */
	y: number;
};

/** Page size query param for asset list requests */
export type FrameioAssetRequestPageSizeInput = number;

export type FrameioAssetShareParamsInput = {
	/** Whether to show card info (metadata) on cards when layout is grid */
	card_info_enabled?: boolean;
	/** Whether the share link is active */
	enabled?: boolean;
	/** Whether visible-field icons are shown alongside text when layout is list */
	icons_visible_on_list?: boolean;
	access: 'public' | 'secure';
	/** Color theme */
	theme?: 'dark' | 'light' | 'neutral';
	/** When true, all visible non-system fields can be edited by share recipients. When false, only the featured field is editable. */
	editable_fields_enabled?: boolean;
	/** Asset IDs (File, folder, and/or version stack IDs). */
	asset_ids?: Array<FrameioFrameOrAdobeIdInput>;
	/** Aspect ratio of cards. Applies to layouts: grid, reel. */
	card_aspect_ratio?: 'horizontal' | 'square' | 'vertical';
	/** Whether commenting is enabled on the share */
	commenting_enabled?: boolean;
	/** Passphrase to access share, if passphrase is required and not given it will be generated */
	passphrase?: string | null;
	/** Share description - NOTE: Requires feature custom_branded_shares */
	description?: string | null;
	/** Field ID and direction by which share assets will be sorted */
	sort_by?: {
		direction: 'asc' | 'desc';
		field_definition_id: FrameioUUIDInput;
	};
	/** Whether forensic watermarking is enabled on the share */
	forensic_watermark_enabled?: boolean;
	/** Row size when layout is list */
	list_row_size?: 'small' | 'medium' | 'large';
	/** Share Name (must include at least one non-whitespace character and no line breaks) */
	name: string;
	/** Relative size of cards when layout is grid */
	card_size?: 'small' | 'medium' | 'large';
	/** Aspect ratio of cards when layout is reel */
	reel_card_aspect_ratio?: 'horizontal' | 'square' | 'vertical';
	/** Entity type */
	type: 'asset';
	/** Whether digital rights management is enabled on the share */
	drm_enabled?: boolean;
	/** Whether the asset name is displayed when layout is reel */
	show_asset_name_in_reel_layout?: boolean;
	/** Whether reviewers can view captions on shared assets */
	captions_enabled?: boolean | null;
	/** Whether reviewers can view transcripts on shared assets */
	transcripts_enabled?: boolean | null;
	/** Whether watermarking is enabled on the share */
	watermark_enabled?: boolean | null;
	/** Thumbnail scale when layout is reel. `true` fills the card (may crop); `false` fits the thumbnail inside the card. */
	reel_card_fit_image?: boolean;
	/** ID of the field definition to set as the featured (always-editable) field for share recipients */
	featured_field_definition_id?: string | null;
	/** Whether shares with a single asset will open in a larger view. Applies to layouts: grid, list. */
	open_in_viewer_enabled?: boolean;
	/** Whether downloading is enabled on the share */
	downloading_enabled?: boolean;
	/** Hex code for accent color */
	accent_color?: string | null;
	/** Share layout. Required when updating appearance fields */
	layout?: 'grid' | 'list' | 'reel';
	/** Whether reviewers can see every version in a shared version stack (rather than only the head version) */
	show_all_asset_versions?: boolean | null;
	/** Width of the name column in pixels when layout is list */
	name_column_width?: number | null;
	/** Thumbnail scale. `fill` may crop; `fit` letterboxes inside the card. */
	thumbnail_scale?: 'fit' | 'fill';
	/** Number of lines for the card title (1 or 2) when layout is grid */
	title_line_count?: number;
	/** Expiration timestamp */
	expiration?: string | null;
	/** IDs of field definitions to show in the share. Applies to the share's active layout. When omitted, inherits from the project's default field visibility. */
	visible_field_definition_ids?: Array<FrameioUUIDInput>;
};

/** Input for creating a comment attachment */
export type FrameioAttachmentInputInput = {
	/** Attachment file size in bytes (up to 5TB) */
	file_size: number;
	/** File media type */
	media_type: string;
	/** Filename */
	name: string;
};

/** Type filter for folder children */
export type FrameioChildrenTypeInput = string;

/** Include query parameter for collections */
export type FrameioCollectionIncludeInput = string;

export type FrameioDateDefinitionParamsInput = {
	field_configuration: {
		display_format: 'local' | 'friendly' | 'usa' | 'euro' | 'iso';
		display_timezone?: boolean;
		include_time?: boolean;
		time_format?: 'twelve_hour' | 'twenty_four_hour';
	};
	/** Field type */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name: string;
};

/** A valid email address. */
export type FrameioEmailInput = string;

/** Audit logs search filter parameters */
export type FrameioFiltersInput = {
	/** Filter by event type */
	event_type?:
		| 'access_request_approved'
		| 'access_request_denied'
		| 'access_request_submitted'
		| 'account_delinquent'
		| 'account_field_created'
		| 'account_field_deleted'
		| 'account_field_updated'
		| 'account_locked'
		| 'account_mfa_enforced'
		| 'account_ownership_transferred'
		| 'account_permissions_granted_to_user'
		| 'account_unlocked'
		| 'account_updated'
		| 'account_user_deleted'
		| 'account_user_group_created'
		| 'account_user_group_deleted'
		| 'account_user_group_members_added'
		| 'account_user_group_members_removed'
		| 'account_user_group_updated'
		| 'account_user_updated'
		| 'action_created'
		| 'action_deleted'
		| 'action_updated'
		| 'allowed_domain_created'
		| 'allowed_domain_deleted'
		| 'asset_assignee_changed'
		| 'asset_copied'
		| 'asset_created'
		| 'asset_deleted'
		| 'asset_metadata_created'
		| 'asset_moved'
		| 'asset_restored'
		| 'asset_status_changed'
		| 'asset_updated'
		| 'asset_versioned'
		| 'assets_unversioned'
		| 'bulk_assets_deleted'
		| 'bulk_assets_restored'
		| 'bulk_assets_retranscoded'
		| 'bulk_projects_activated'
		| 'bulk_projects_deactivated'
		| 'bulk_projects_mounted_storage_status_updated'
		| 'bulk_users_removed'
		| 'collection_updated'
		| 'comment_completed'
		| 'comment_created'
		| 'comment_deleted'
		| 'comment_liked'
		| 'comment_uncompleted'
		| 'comment_updated'
		| 'file_uploaded'
		| 'labs_experiment_enrolled'
		| 'labs_experiment_unenrolled'
		| 'labs_terms_accepted'
		| 'media_created'
		| 'media_deleted'
		| 'metadata_value_updated'
		| 'project_activated'
		| 'project_created'
		| 'project_deactivated'
		| 'project_deleted'
		| 'project_field_created'
		| 'project_field_deleted'
		| 'project_field_updated'
		| 'project_moved'
		| 'project_permissions_granted_to_account_user_group'
		| 'project_permissions_granted_to_user'
		| 'project_restored'
		| 'project_updated'
		| 'resource_control_policies_updated'
		| 'resource_invite_sent'
		| 'sbwm_template_created'
		| 'sbwm_template_deleted'
		| 'sbwm_template_updated'
		| 'share_branding_preset_updated'
		| 'share_created'
		| 'share_deleted'
		| 'share_invites_sent'
		| 'share_list_created'
		| 'share_list_deleted'
		| 'share_list_updated'
		| 'share_reviewers_added'
		| 'share_reviewers_removed'
		| 'share_updated'
		| 'share_viewed'
		| 'subscription_cancelled'
		| 'subscription_created'
		| 'subscription_line_item_created'
		| 'subscription_line_item_deleted'
		| 'subscription_restored'
		| 'subscription_updated'
		| 'team_created'
		| 'team_deleted'
		| 'team_updated'
		| 'transcript_completed_self'
		| 'transfer_batch_completed'
		| 'webhook_created'
		| 'webhook_deleted'
		| 'webhook_updated'
		| 'workspace_permissions_granted_to_account_user_group'
		| 'workspace_permissions_granted_to_user';
	/** Start date for search, Format: ISO8601 extended [YYYY-MM-DD] */
	from_date?: string;
	/** Filter by IP address. This supports both IPv4 (1.1.1.1) and IPv6 (2001:db8:3333:4444:5555:6666:7777:8888) */
	ip_address?: string;
	/** Filter by Project ID (UUID) */
	project_id?: string;
	/** Filter by Resource ID (UUID) */
	resource_id?: string;
	/** Filter by resource type */
	resource_type?:
		| 'account'
		| 'account_field_definition'
		| 'account_user_group'
		| 'action'
		| 'asset'
		| 'asset_metadata'
		| 'collection'
		| 'comment'
		| 'folder'
		| 'labs_experiment'
		| 'media'
		| 'project'
		| 'project_field_definition'
		| 'sbwm_template'
		| 'share'
		| 'share_list'
		| 'subscription'
		| 'subscription_line_item'
		| 'team'
		| 'transfer_batch'
		| 'webhook';
	/** End date for search, Format: ISO8601 extended [YYYY-MM-DD] */
	to_date?: string;
	/** Filter by User ID (UUID) */
	user_id?: string;
	/** Filter by Workspace ID (UUID) */
	workspace_id?: string;
};

/** A Frame.io or Adobe entity identifier. Typically a Frame.io UUID. But for accounts, projects, folders, files, and version stacks that reside in Adobe cloud storage, which is the case for Workfront-connected accounts and projects, an Adobe-assigned id may also be used interchangeably. These ids… */
export type FrameioFrameOrAdobeIdInput = string;

/** Page query param to include the count of all entities */
export type FrameioIncludeTotalCountInput = boolean;

export type FrameioLinkParamsInput = {
	/** End index of link text */
	end_index: number;
	/** Start index of link text */
	start_index: number;
	/** Link URL */
	url: string;
};

export type FrameioLongTextDefinitionParamsInput = {
	/** Field type */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name: string;
};

export type FrameioNumberDefinitionParamsInput = {
	field_configuration: {
		/** Number format */
		number_format?:
			| 'bitrate'
			| 'bits'
			| 'duration'
			| 'framerate'
			| 'frequency'
			| 'storage'
			| 'timecode';
		/** Number scale. Indicates the number of decimal places of precision for the number value */
		scale: number;
	};
	/** Field type */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name: string;
};

/** A project group role. */
export type FrameioProjectGroupRoleInput =
	| 'full_access'
	| 'editor'
	| 'edit_only'
	| 'commenter'
	| 'viewer';

export type FrameioRatingDefinitionParamsInput = {
	field_configuration: {
		/** Color value hex code for the `style` icon symbols. ex: #fbd400 */
		color?: string;
		max_value: number;
		/** Field type */
		style?: 'star' | 'heart' | 'thumbs_up';
	};
	/** Field type */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name: string;
};

/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
export type FrameioRequestAfterOpaqueCursorInput = string | null;

/** Page size query param for requests */
export type FrameioRequestPageSizeInput = number;

export type FrameioSelectDefinitionParamsInput = {
	field_configuration: {
		/** Allow or disallow adding in new option(s) from the grid/list view */
		enable_add_new?: boolean;
		options: Array<{
			/** Color value hex code for the `display_name`. ex: #fbd400 */
			color?: string;
			/** Option display name */
			display_name: string;
		}>;
	};
	/** Field type */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name: string;
};

export type FrameioSelectMultiDefinitionParamsInput = {
	field_configuration: {
		/** Allow or disallow adding in new option(s) from the grid/list view */
		enable_add_new?: boolean;
		options: Array<{
			/** Color value hex code for the `display_name`. ex: #fbd400 */
			color?: string;
			/** Option display name */
			display_name: string;
		}>;
	};
	/** Field type */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name: string;
};

/** Include query parameter for share activities */
export type FrameioShareActivityIncludeInput = 'user';

export type FrameioTextDefinitionParamsInput = {
	/** Field type */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name: string;
};

export type FrameioTextReviewAnnotationInput = {
	/** An array of bounds representing a multiline selection origin at the lower-left corner. */
	bounds: Array<FrameioTextReviewAnnotationBoundsInput>;
	/** Selected text from the document. */
	selection_text: string | null;
	/** Suggested replacement or insertion text. */
	suggested_text: string | null;
	/** The type of text review annotation. */
	text_review_annotation_type: 'highlight' | 'insert' | 'remove' | 'replace';
};

export type FrameioTextReviewAnnotationBoundsInput = {
	/** Height of the rectangle */
	height: number;
	/** Width of the rectangle */
	width: number;
	/** Left corner position. */
	x: number;
	/** Bottom corner position. */
	y: number;
};

/** Payload for updating an existing text review annotation. */
export type FrameioTextReviewAnnotationUpdateInput = {
	/** Optional bounds array. When omitted, previously stored bounds are preserved. */
	bounds?: Array<FrameioTextReviewAnnotationBoundsInput>;
	/** Optional selection text override. */
	selection_text?: string | null;
	/** Optional suggestion override. */
	suggested_text?: string | null;
	/** Optional annotation type override. */
	text_review_annotation_type?: 'highlight' | 'insert' | 'remove' | 'replace';
};

export type FrameioTimeStampInput = string | null | number | null;

export type FrameioToggleDefinitionParamsInput = {
	field_configuration?: {
		/** Color value hex code. ex: #fbd400 */
		color?: string;
	};
	/** Field type */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name: string;
};

/** A UUID string that uniquely identifies a Frame.io entity. */
export type FrameioUUIDInput = string;

export type FrameioUpdateDateDefinitionParamsInput = {
	field_configuration?: {
		display_format?: 'local' | 'friendly' | 'usa' | 'euro' | 'iso';
		display_timezone?: boolean;
		include_time?: boolean;
		time_format?: 'twelve_hour' | 'twenty_four_hour';
	};
	/** Field type of the field definition to be updated */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name?: string;
};

export type FrameioUpdateLongTextDefinitionParamsInput = {
	/** Field type of the field definition to be updated */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name?: string;
};

export type FrameioUpdateNumberDefinitionParamsInput = {
	field_configuration?: {
		/** Number format */
		number_format?:
			| 'bitrate'
			| 'bits'
			| 'duration'
			| 'framerate'
			| 'frequency'
			| 'storage'
			| 'timecode';
		/** Number scale. Indicates the number of decimal places of precision for the number value */
		scale?: number;
	};
	/** Field type of the field definition to be updated */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name?: string;
};

export type FrameioUpdateRatingDefinitionParamsInput = {
	field_configuration?: {
		/** Color value hex code for the `style` icon symbols. ex: #fbd400 */
		color?: string;
		max_value?: number;
		/** Field type */
		style?: 'star' | 'heart' | 'thumbs_up';
	};
	/** Field type of the field definition to be updated */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name?: string;
};

export type FrameioUpdateSelectDefinitionParamsInput = {
	field_configuration?: {
		/** Allow or disallow adding in new option(s) from the grid/list view */
		enable_add_new?: boolean;
		options?: Array<{
			/** Color value hex code for the `display_name`. ex: #fbd400 */
			color?: string;
			/** Option display name */
			display_name: string;
		}>;
	};
	/** Field type of the field definition to be updated */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name?: string;
};

export type FrameioUpdateSelectMultiDefinitionParamsInput = {
	field_configuration?: {
		/** Allow or disallow adding in new option(s) from the grid/list view */
		enable_add_new?: boolean;
		options?: Array<{
			/** Color value hex code for the `display_name`. ex: #fbd400 */
			color?: string;
			/** Option display name */
			display_name: string;
		}>;
	};
	/** Field type of the field definition to be updated */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name?: string;
};

export type FrameioUpdateTextDefinitionParamsInput = {
	/** Field type of the field definition to be updated */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name?: string;
};

export type FrameioUpdateToggleDefinitionParamsInput = {
	field_configuration?: {
		/** Color value hex code. ex: #fbd400 */
		color?: string;
	};
	/** Field type of the field definition to be updated */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name?: string;
};

export type FrameioUpdateUserMultiDefinitionParamsInput = {
	field_configuration?: {
		custom_members?: Array<{
			/** User Id */
			id: string;
			type: 'user' | 'account_user_group';
		}>;
		member_options_type: 'all_project_members' | 'custom';
		notify_members: boolean;
	};
	/** Field type of the field definition to be updated */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name?: string;
};

export type FrameioUpdateUserSingleDefinitionParamsInput = {
	field_configuration?: {
		custom_members?: Array<{
			/** User Id */
			id: string;
			type: 'user' | 'account_user_group';
		}>;
		member_options_type: 'all_project_members' | 'custom';
		notify_members: boolean;
	};
	/** Field type of the field definition to be updated */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name?: string;
};

export type FrameioUserMultiDefinitionParamsInput = {
	field_configuration: {
		custom_members?: Array<{
			/** User Id */
			id: string;
			type: 'user' | 'account_user_group';
		}>;
		member_options_type: 'all_project_members' | 'custom';
		notify_members: boolean;
	};
	/** Field type */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name: string;
};

export type FrameioUserSingleDefinitionParamsInput = {
	field_configuration: {
		custom_members?: Array<{
			/** User Id */
			id: string;
			type: 'user' | 'account_user_group';
		}>;
		member_options_type: 'all_project_members' | 'custom';
		notify_members: boolean;
	};
	/** Field type */
	field_type:
		| 'text'
		| 'long_text'
		| 'select'
		| 'select_multi'
		| 'rating'
		| 'number'
		| 'toggle'
		| 'date'
		| 'user_multi'
		| 'user_single';
	/** Field definition name */
	name: string;
};

export type FrameioWebhookEventsInput = Array<string>;

/** A workspace role. */
export type FrameioWorkspaceRoleInput =
	| 'workspace_admin'
	| 'full_access'
	| 'editor'
	| 'edit_only'
	| 'commenter'
	| 'viewer';

/** Account details */
export type FrameioAccount = {
	/** Adobe IMS Organization ID associated with the account, when available. */
	adobe_id?: string | null;
	/** Created Timestamp */
	created_at?: string | null;
	/** Account Name */
	display_name?: string | null;
	/** Account ID */
	id?: string | null;
	/** The account image url */
	image?: string | null;
	/** Account User Roles */
	roles?: Array<string> | null;
	/** The number of bytes of non-archived storage in the account. Value is nil when there is no limit */
	storage_limit?: number | null;
	/** The number of bytes of non-archived storage the account is using */
	storage_usage?: number | null;
	/** Update timestamp */
	updated_at?: string | null;
	/** Migration timestamp */
	v4_migrated_at?: string | null;
};

export type FrameioAccountRoleData = {
	role?: string | null;
};

/** Frame.io Account User Role */
export type FrameioAccountUserRole = {
	/** Account User Role */
	role?: string | null;
	user?: FrameioUser | null;
};

/** Frame.io Account user role details */
export type FrameioAccountUserRolesResponse = {
	/** Account User Roles */
	data?: Array<FrameioAccountUserRole> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioAccountsResponse = {
	/** Accounts */
	data?: Array<FrameioAccount> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioAction = {
	/** Active Status */
	active?: boolean | null;
	created_at?: string | null;
	/** Creator ID */
	creator_id?: string | null;
	deleted_at?: string | null;
	/** Action Description */
	description?: string | null;
	/** Event Name */
	event?: string | null;
	/** Action ID */
	id?: string | null;
	/** Manages action trigger on multiple assets */
	multi_asset?: boolean | null;
	/** Action Name */
	name?: string | null;
	/** Timeout for the action requests in seconds */
	timeout?: number | null;
	updated_at?: string | null;
	/** Action URL */
	url?: string | null;
	/** Workspace ID */
	workspace_id?: string | null;
};

/** Action details */
export type FrameioActionResponse = {
	data?: FrameioAction | null;
};

export type FrameioActionWithIncludes = FrameioAction & {
	creator?: FrameioUser | null;
};

/** Frame.io action details */
export type FrameioActionWithIncludesResponse = {
	data?: FrameioActionWithIncludes | null;
};

/** Frame.io actions */
export type FrameioActionsWithIncludesResponse = {
	/** Actions */
	data?: Array<FrameioActionWithIncludes> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioAddAssetResponse = {
	data?:
		| (FrameioShare & {
				/** ID for asset added */
				asset_added?: string | null;
		  })
		| null;
};

/** Response schema for an Adobe Group resource. */
export type FrameioAdobeGroupResponse = {
	data?: FrameioSyncGroup | null;
	/** Present when the group is already associated with the account instead of newly created. */
	message?: string | null;
};

export type FrameioAnchor = {
	/** Horizontal comment anchor location. */
	x?: number | null;
	/** Vertical comment anchor location. */
	y?: number | null;
};

export type FrameioAsset = FrameioFile | FrameioFolder | FrameioVersionStack;

export type FrameioAssetCommon = {
	/** Adobe cloud storage asset identifier, when available. */
	adobe_id?: string | null;
	/** Creation timestamp */
	created_at?: string | null;
	/** File, Folder, or Version Stack ID */
	id?: string | null;
	/** File or folder Name */
	name?: string | null;
	/** Parent Folder or Version Stack ID */
	parent_id?: string | null;
	/** Project ID */
	project_id?: string | null;
	type?: string | null;
	/** Update timestamp */
	updated_at?: string | null;
	/** URL to view the asset in the Frame.io web application */
	view_url?: string | null;
};

export type FrameioAssetCommonWithIncludes = {
	/** Adobe cloud storage asset identifier, when available. */
	adobe_id?: string | null;
	/** Creation timestamp */
	created_at?: string | null;
	creator?: FrameioUser | null;
	/** File, Folder, or Version Stack ID */
	id?: string | null;
	/** File attributes */
	metadata?: Array<FrameioMetadataField> | null;
	/** File or Folder Name */
	name?: string | null;
	/** Parent Folder or Version Stack ID */
	parent_id?: string | null;
	project?: FrameioProjectWithIncludes | null;
	/** Project ID */
	project_id?: string | null;
	type?: string | null;
	/** Update timestamp */
	updated_at?: string | null;
	/** URL to view the asset in the Frame.io web application */
	view_url?: string | null;
};

/** A search result containing an asset (file, folder, or version stack) */
export type FrameioAssetSearchResult = {
	/** Matches explaining why this result was returned */
	matches?: Array<FrameioSearchMatch> | null;
	/** The file, folder, or version stack matching the search query */
	result?: (FrameioFile | FrameioFolder | FrameioVersionStack) | null;
	type?: string | null;
};

export type FrameioAssetWithIncludes =
	| FrameioFileWithIncludes
	| FrameioFolderWithIncludes
	| FrameioVersionStackWithIncludes;

/** The result's assignee is a match for the search query */
export type FrameioAssigneeMatch = {
	/** The ID of the user who the result is assigned to */
	assignee_id?: string | null;
	type?: string | null;
};

/** The result's audio sample rate is a match for the search query */
export type FrameioAudioSampleRateMatch = {
	/** The audio sample rate of the result in Hz */
	audio_sample_rate?: number | null;
	type?: string | null;
};

/** Frame.io Audit log events */
export type FrameioAuditLogsWithIncludesResponse = {
	/** Audit logs */
	data?: Array<FrameioAuditLogwithIncludes> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

/** Frame.io Audit Event */
export type FrameioAuditLogwithIncludes = {
	account_id?: string | null;
	event_type?: string | null;
	inserted_at?: string | null;
	ip_address?: string | null;
	project_id?: string | null;
	resource_id?: string | null;
	resource_type?: string | null;
	user?: FrameioUser | null;
	user_id?: string | null;
	workspace_id?: string | null;
};

/** The result's bit depth is a match for the search query */
export type FrameioBitDepthMatch = {
	/** The bit depth of the result */
	bit_depth?: number | null;
	type?: string | null;
};

/** The result's bit rate is a match for the search query */
export type FrameioBitRateMatch = {
	/** The bit rate of the result in bps */
	bit_rate?: number | null;
	type?: string | null;
};

export type FrameioBooleanValue = FrameioFieldValueCommon & {
	value?: boolean | null;
};

export type FrameioBulkFileCopyResponse = {
	data?: Array<FrameioBulkFileCopyResult> | null;
};

export type FrameioBulkFileCopyResult = {
	file?: FrameioFile | null;
	/** ID of the file that was copied */
	source_file_id?: string | null;
};

export type FrameioBulkFileMoveResponse = {
	data?: Array<FrameioFile> | null;
};

export type FrameioBulkFolderCopyResponse = {
	data?: Array<FrameioBulkFolderCopyResult> | null;
};

export type FrameioBulkFolderCopyResult = {
	folder?: FrameioFolder | null;
	/** ID of the folder that was copied */
	source_folder_id?: string | null;
};

export type FrameioBulkFolderMoveResponse = {
	data?: Array<FrameioFolder> | null;
};

/** The result's channels is a match for the search query */
export type FrameioChannelsMatch = {
	/** The number of audio channels of the result */
	channels?: number | null;
	type?: string | null;
};

/** The result's codec is a match for the search query */
export type FrameioCodecMatch = {
	/** The codec of the result */
	codec?: string | null;
	type?: string | null;
};

export type FrameioCollection = {
	aggregation_mode?: string | null;
	auto_generated?: boolean | null;
	/** Creation timestamp */
	created_at?: string | null;
	creator?: FrameioUser | null;
	/** Collection description */
	description?: string | null;
	/** Collection ID */
	id?: string | null;
	/** Collection name */
	name?: string | null;
	private?: boolean | null;
	project?: FrameioProjectWithDescription | null;
	/** Project ID */
	project_id?: string | null;
	/** Root folder ID */
	root_folder_id?: string | null;
	/** Shares */
	shares?: Array<FrameioShare> | null;
	/** Update timestamp */
	updated_at?: string | null;
};

export type FrameioCollectionResponse = {
	data?: FrameioCollection | null;
};

export type FrameioCollectionsResponse = {
	/** Collections */
	data?: Array<FrameioCollection> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

/** The result's color space is a match for the search query */
export type FrameioColorSpaceMatch = {
	/** The color space of the result */
	color_space?: string | null;
	type?: string | null;
};

export type FrameioComment = {
	/** Comment anchor location. {(x, y) | 0 <= x <= 1, 0 <= y <= 1}. */
	anchor?: FrameioAnchor | null;
	annotation?: string | null;
	/** Attachments associated with this comment (0-6 attachments allowed) */
	attachments?: Array<FrameioCommentAttachment> | null;
	/** Completion timestamp */
	completed_at?: string | null;
	/** ID of user who marked the comment as completed */
	completer_id?: string | null;
	/** Creation timestamp */
	created_at?: string | null;
	/** Duration of comment in frames. Requires presence of timestamp parameter */
	duration?: number | null;
	/** File ID */
	file_id?: string | null;
	/** Comment ID */
	id?: string | null;
	/** Links */
	links?: Array<FrameioLink> | null;
	/** Mentions */
	mentions?: Array<FrameioMention> | null;
	/** Document page */
	page?: number | null;
	/** Comment text */
	text?: string | null;
	/** Text edited timestamp */
	text_edited_at?: string | null;
	/** Text review annotation details for comments left on text documents. */
	text_review_annotation?: FrameioTextReviewAnnotation | null;
	timestamp?: FrameioTimeStamp | null;
	/** Update timestamp */
	updated_at?: string | null;
};

export type FrameioCommentAttachment = {
	/** Creation timestamp */
	created_at?: string | null;
	/** Attachment file size in bytes (up to 5TB) */
	file_size?: number | null;
	/** Comment attachment ID */
	id?: string | null;
	/** File media type */
	media_type?: string | null;
	/** File name for the attachment */
	name?: string | null;
	/** Upload URLs for the attachment. Only returned by Create comment and Create comment attachment. The number of URLs depends on the file size. */
	upload_urls?: Array<string> | null;
};

/** The result's comment count is a match for the search query */
export type FrameioCommentCountMatch = {
	/** The comment count of the result */
	comment_count?: number | null;
	type?: string | null;
};

/** The result's comment is a match for the search query */
export type FrameioCommentMatch = {
	/** The ID of the comment that matched the query */
	comment_id?: string | null;
	/** The small portion of the comment that matched the search query */
	snippet?: string | null;
	/** The terms in the search query that matched the result's comment */
	terms?: Array<string> | null;
	type?: string | null;
};

export type FrameioCommentResponse = {
	data?: FrameioComment | null;
};

export type FrameioCommentWithIncludes = FrameioComment & {
	owner?: FrameioUser | null;
	/** Replies */
	replies?: Array<FrameioComment> | null;
};

export type FrameioCommentWithIncludesResponse = {
	data?: FrameioCommentWithIncludes | null;
};

export type FrameioCommentsWithIncludesResponse = {
	/** Comments */
	data?: Array<FrameioCommentWithIncludes> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioCreateCommentResponse = {
	data?: FrameioComment | null;
};

/** The result's creator is a match for the search query */
export type FrameioCreatorMatch = {
	/** The ID of the user who created the result */
	creator_id?: string | null;
	type?: string | null;
};

export type FrameioDateDefinition = {
	/** Created Timestamp */
	created_at?: string | null;
	/** Field definition creator ID */
	creator_id?: string | null;
	field_configuration?: {
		display_format?: string | null;
		display_timezone?: boolean | null;
		include_time?: boolean | null;
		time_format?: string | null;
	} | null;
	/** Field type */
	field_type?: string | null;
	/** Field definition ID */
	id?: string | null;
	/** Field definition mutability. System fields cannot be updated. */
	mutable?: boolean | null;
	/** FieldDefinition Name */
	name?: string | null;
	/** Updated Timestamp */
	updated_at?: string | null;
};

export type FrameioDateDefinitionWithIncludes = FrameioDateDefinition & {
	creator?: FrameioUser | null;
};

export type FrameioDateValue = FrameioFieldValueCommon & {
	value?: string | null;
};

/** A recently deleted asset (file, folder, or version stack). view_url is omitted as deleted assets cannot be viewed without restoring. */
export type FrameioDeletedAsset =
	| FrameioDeletedFile
	| FrameioDeletedFolder
	| FrameioDeletedVersionStack;

/** The result's deleted at timestamp is a match for the search query */
export type FrameioDeletedAtMatch = {
	/** The deleted at timestamp of the result */
	deleted_at?: string | null;
	type?: string | null;
};

/** A deleted file asset. view_url is omitted as deleted assets cannot be viewed without restoring. */
export type FrameioDeletedFile = {
	/** Adobe cloud storage asset identifier, when available. */
	adobe_id?: string | null;
	/** Version identifier of the Adobe cloud storage asset associated with this file, when available. A version identifier is a string that often resembles an integer but should be treated as an opaque string. */
	adobe_version_id?: string | null;
	/** Creation timestamp */
	created_at?: string | null;
	/** Deletion timestamp */
	deleted_at?: string | null;
	/** File size in bytes */
	file_size?: number | null;
	/** File ID */
	id?: string | null;
	/** File media type */
	media_type?: string | null;
	/** File name */
	name?: string | null;
	/** Parent folder or version stack ID */
	parent_id?: string | null;
	/** Project ID */
	project_id?: string | null;
	/** File transcoding status */
	status?: string | null;
	type?: string | null;
	/** Update timestamp */
	updated_at?: string | null;
};

/** A deleted folder asset. view_url is omitted as deleted assets cannot be viewed without restoring. */
export type FrameioDeletedFolder = {
	/** Adobe cloud storage asset identifier, when available. */
	adobe_id?: string | null;
	/** Cover asset ID */
	cover_file_id?: string | null;
	/** Creation timestamp */
	created_at?: string | null;
	/** Deletion timestamp */
	deleted_at?: string | null;
	/** Folder ID */
	id?: string | null;
	/** Folder name */
	name?: string | null;
	/** Parent folder ID */
	parent_id?: string | null;
	/** Project ID */
	project_id?: string | null;
	/** Whether the folder is restricted */
	restricted?: boolean | null;
	type?: string | null;
	/** Update timestamp */
	updated_at?: string | null;
};

/** A deleted version stack asset. view_url is omitted as deleted assets cannot be viewed without restoring. */
export type FrameioDeletedVersionStack = {
	/** Adobe cloud storage asset identifier, when available. */
	adobe_id?: string | null;
	/** Creation timestamp */
	created_at?: string | null;
	/** Deletion timestamp */
	deleted_at?: string | null;
	/** The most recent version in the stack */
	head_version?: Record<string, FrameioJsonValue> | null;
	/** Version stack ID */
	id?: string | null;
	/** Version stack name */
	name?: string | null;
	/** Parent folder ID */
	parent_id?: string | null;
	/** Project ID */
	project_id?: string | null;
	type?: string | null;
	/** Update timestamp */
	updated_at?: string | null;
};

/** The result's duration is a match for the search query */
export type FrameioDurationMatch = {
	/** The duration of the result in seconds */
	duration?: number | null;
	type?: string | null;
};

/** The result's dynamic range is a match for the search query */
export type FrameioDynamicRangeMatch = {
	/** The dynamic range of the result */
	dynamic_range?: string | null;
	type?: string | null;
};

/** Response schema for generic no empty json response. */
export type FrameioEmptyJson = Record<string, FrameioJsonValue>;

export type FrameioFieldDefinition =
	| FrameioTextDefinition
	| FrameioLongTextDefinition
	| FrameioRatingDefinition
	| FrameioNumberDefinition
	| FrameioToggleDefinition
	| FrameioDateDefinition
	| FrameioSelectDefinition
	| FrameioSelectMultiDefinition
	| FrameioUserSingleDefinition
	| FrameioUserMultiDefinition;

export type FrameioFieldDefinitionResponse = {
	data?: FrameioFieldDefinition | null;
};

export type FrameioFieldDefinitionWithIncludes =
	| FrameioTextDefinitionWithIncludes
	| FrameioLongTextDefinitionWithIncludes
	| FrameioRatingDefinitionWithIncludes
	| FrameioNumberDefinitionWithIncludes
	| FrameioToggleDefinitionWithIncludes
	| FrameioDateDefinitionWithIncludes
	| FrameioSelectDefinitionWithIncludes
	| FrameioSelectMultiDefinitionWithIncludes
	| FrameioUserSingleDefinitionWithIncludes
	| FrameioUserMultiDefinitionWithIncludes;

/** Account field definitions */
export type FrameioFieldDefinitionsWithIncludesResponse = {
	/** Field definitions */
	data?: Array<FrameioFieldDefinitionWithIncludes> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

/** Metadata field value */
export type FrameioFieldValueCommon = {
	/** Field definition ID */
	field_definition_id?: string | null;
	/** Field definition name */
	field_definition_name?: string | null;
	/** Field type */
	field_type?: string | null;
	/** Metadata mutability. System field values cannot be updated. */
	mutable?: boolean | null;
};

export type FrameioFile = {
	/** File ID */
	id?: string | null;
	/** File Name */
	name?: string | null;
} & FrameioAssetCommon & {
		/** Version identifier of the Adobe cloud storage asset associated with this file, when available. A version identifier is a string that often resembles an integer but should be treated as an opaque string. */
		adobe_version_id?: string | null;
		/** File size in bytes */
		file_size?: number | null;
		/** File media type. Null until the file has finished uploading and its type is determined. */
		media_type?: string | null;
		status?: string | null;
	};

export type FrameioFileAssetsWithIncludesResponse = {
	/** Assets */
	data?: Array<FrameioAssetWithIncludes> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioFileCopyResponse = {
	data?: FrameioFile | null;
};

export type FrameioFileRemoteUploadResponse = {
	data?: FrameioFile | null;
	/** Link to asset operation status */
	links?: Record<string, FrameioJsonValue> | null;
};

export type FrameioFileResponse = {
	data?: FrameioFile | null;
};

/** The result's file type is a match for the search query */
export type FrameioFileTypeMatch = {
	/** The file type of the result */
	file_type?: string | null;
	type?: string | null;
};

export type FrameioFileUploadStatus = {
	/** File type */
	filetype?: string | null;
	/** File ID */
	id?: string | null;
	/** Indicates if upload is complete */
	upload_complete?: boolean | null;
	/** Timestamp when the asset was successfully uploaded */
	upload_completed_at?: string | null;
	/** Indicates if upload failed */
	upload_failed?: boolean | null;
	/** Timestamp when the operation started */
	uploaded_at?: string | null;
};

export type FrameioFileUploadStatusResponse = {
	data?: FrameioFileUploadStatus | null;
};

export type FrameioFileWithIncludes = {
	/** Version identifier of the Adobe cloud storage asset associated with this file, when available. A version identifier is a string that often resembles an integer but should be treated as an opaque string. */
	adobe_version_id?: string | null;
	/** File size in bytes */
	file_size?: number | null;
	/** File ID */
	id?: string | null;
	media_links?: FrameioMediaLinksCollection | null;
	/** File media type. Null until the file has finished uploading and its type is determined. */
	media_type?: string | null;
	/** File Name */
	name?: string | null;
	/** The file's parent: a folder (including a project's root folder) or a version stack. Only present when `include=parent` is requested. */
	parent?: (FrameioFolder | FrameioVersionStack) | null;
	status?: string | null;
} & FrameioAssetCommonWithIncludes;

export type FrameioFileWithIncludesResponse = {
	data?: FrameioFileWithIncludes | null;
};

/** The result's file size is a match for the search query */
export type FrameioFilesizeMatch = {
	/** The file size of the result in bytes */
	filesize?: number | null;
	type?: string | null;
};

export type FrameioFolder = FrameioAssetCommon & {
	/** Cover asset ID */
	cover_file_id?: string | null;
	/** Folder is restricted or not */
	restricted?: boolean | null;
};

export type FrameioFolderAssetsWithIncludesResponse = {
	/** Assets */
	data?: Array<FrameioAssetWithIncludes> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioFolderCopyResponse = {
	data?: FrameioFolder | null;
};

export type FrameioFolderResponse = {
	data?: FrameioFolder | null;
};

export type FrameioFolderWithIncludes = {
	/** Cover asset ID */
	cover_file_id?: string | null;
	/** Folder ID */
	id?: string | null;
	/** Folder Name */
	name?: string | null;
	/** Parent Folder ID */
	parent_id?: string | null;
	/** Folder is restricted or not */
	restricted?: boolean | null;
} & FrameioAssetCommonWithIncludes;

export type FrameioFolderWithIncludesResponse = {
	data?: FrameioFolderWithIncludes | null;
};

export type FrameioFoldersWithIncludesResponse = {
	/** Folders */
	data?: Array<FrameioFolderWithIncludes> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

/** The result's format is a match for the search query */
export type FrameioFormatMatch = {
	/** The format of the result */
	format?: string | null;
	type?: string | null;
};

/** The result's frame rate is a match for the search query */
export type FrameioFrameRateMatch = {
	/** The frame rate of the result in fps */
	frame_rate?: number | null;
	type?: string | null;
};

export type FrameioGroup = FrameioGroupCommon | FrameioSyncGroup;

export type FrameioGroupCommon = {
	/** Creation timestamp */
	created_at?: string | null;
	/** ID of group creator */
	creator_id?: string | null;
	/** Group emoji for UI display */
	emoji?: string | null;
	/** Group ID */
	id?: string | null;
	/** Number of members in group */
	member_count?: number | null;
	/** Group name */
	name?: string | null;
	/** Group source */
	source?: string | null;
	/** Update timestamp */
	updated_at?: string | null;
};

export type FrameioGroupCommonWithIncludes = FrameioGroupCommon & {
	creator?: FrameioUser | null;
};

export type FrameioGroupResponse = {
	data?: FrameioGroupCommon | null;
};

/** A group's role on a resource. The role may be assigned directly on the resource or inherited from a parent resource (for example, `workspace_admin` granted on the parent workspace, or `admin`/`owner` granted at the account level). */
export type FrameioGroupRole = {
	group?: FrameioGroup | null;
	/** The group's effective role on the resource. */
	role?: string | null;
};

/** Group role assignments for a resource (e.g. a project or workspace). */
export type FrameioGroupRolesResponse = {
	/** Group role assignments */
	data?: Array<FrameioGroupRole> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioGroupWithIncludes =
	| FrameioGroupCommonWithIncludes
	| FrameioSyncGroupWithIncludes;

export type FrameioGroupWithIncludesResponse = {
	data?: FrameioGroupWithIncludes | null;
};

export type FrameioGroupsWithIncludesResponse = {
	/** Groups */
	data?: Array<FrameioGroupWithIncludes> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

/** The result's alpha channel presence is a match for the search query */
export type FrameioHasAlphaChannelMatch = {
	/** Whether the result has an alpha channel */
	has_alpha_channel?: boolean | null;
	type?: string | null;
};

export type FrameioHlsManifestMediaLink = {
	/** URL to an HLS manifest for streaming the media file.<br/> Watermarks may be applied as per Account settings and User permissions.<br/> */
	url?: string | null;
};

/** The result's inserted at timestamp is a match for the search query */
export type FrameioInsertedAtMatch = {
	/** The inserted at timestamp of the result */
	inserted_at?: string | null;
	type?: string | null;
};

export type FrameioIntegerValue = FrameioFieldValueCommon & {
	value?: number | null;
};

/** The result's keywords are a match for the search query */
export type FrameioKeywordsMatch = {
	/** The keywords of the result that are relevant to the search */
	keywords?: Array<string> | null;
	type?: string | null;
};

export type FrameioLink = {
	/** End index of link text */
	end_index?: number | null;
	/** Start index of link text */
	start_index?: number | null;
	/** Link text */
	text?: string | null;
	/** Link URL */
	url?: string | null;
};

/** Links to paginated data */
export type FrameioLinks = {
	/** "Link to next page of data. <br/>This link is the request path with the addition of the `after` query parameter to fetch the next page of results. It only carries the `after` cursor. Other query params from the original request (e.g. `include`, `sort`, `page_size`, `include_total_count`,… */
	next?: string | null;
};

export type FrameioLongTextDefinition = {
	/** Created Timestamp */
	created_at?: string | null;
	/** Field definition creator ID */
	creator_id?: string | null;
	field_configuration?: Record<string, FrameioJsonValue> | null;
	/** Field type */
	field_type?: string | null;
	/** Field definition ID */
	id?: string | null;
	/** Field definition mutability. System fields cannot be updated. */
	mutable?: boolean | null;
	/** FieldDefinition Name */
	name?: string | null;
	/** Updated Timestamp */
	updated_at?: string | null;
};

export type FrameioLongTextDefinitionWithIncludes =
	FrameioLongTextDefinition & {
		creator?: FrameioUser | null;
	};

export type FrameioMediaLinkCommon = {
	/** URL to download the media file.<br/> HTTP response headers will include Content-Disposition = 'attachment;filename=<filename>'.<br/> Watermarks may be applied for transcode links as per Account settings and User permissions.<br/> */
	download_url?: string | null;
};

export type FrameioMediaLinksCollection = {
	efficient?: FrameioTranscodeMediaLink | null;
	high_quality?: FrameioTranscodeMediaLink | null;
	hls_manifest?: FrameioHlsManifestMediaLink | null;
	original?: FrameioOriginalMediaLink | null;
	scrub_sheet?: FrameioScrubSheetMediaLink | null;
	thumbnail?: FrameioRenditionMediaLink | null;
	thumbnail_high_quality?: FrameioRenditionMediaLink | null;
	video_h264_180?: FrameioRenditionMediaLink | null;
};

export type FrameioMention = {
	/** End index of mention text */
	end_index?: number | null;
	/** Start index of mention text */
	start_index?: number | null;
	/** Mention text */
	text?: string | null;
	/** Mentioned user ID */
	user_id?: string | null;
};

export type FrameioMetadataField =
	| FrameioTextValue
	| FrameioIntegerValue
	| FrameioNumberValue
	| FrameioBooleanValue
	| FrameioDateValue
	| FrameioMultiSelectValue
	| FrameioSelectValue
	| FrameioSingleUserValue
	| FrameioMultiUserValue;

export type FrameioMetadataResponse = {
	data?: FrameioMetadataWithDefinition | null;
};

export type FrameioMetadataWithDefinition = {
	/** File ID */
	file_id?: string | null;
	/** Metadata fields values */
	metadata?: Array<FrameioMetadataField> | null;
};

export type FrameioMultiSelectValue = FrameioFieldValueCommon & {
	field_options?: Array<FrameioSelectOption> | null;
	value?: Array<FrameioSelectOption> | null;
};

export type FrameioMultiUserValue = FrameioFieldValueCommon & {
	/** Populated with custom member options only if `member_options_type` is set to 'custom'. */
	custom_members?: Array<FrameioUserValue> | null;
	member_options_type?: string | null;
	value?: Array<FrameioUserValue> | null;
};

/** The result's name is a match for the search query */
export type FrameioNameMatch = {
	/** The name of the result */
	name?: string | null;
	/** The terms in the search query that matched the result's name */
	terms?: Array<string> | null;
	type?: string | null;
};

/** The result's notes is a match for the search query */
export type FrameioNotesMatch = {
	/** The notes of the result */
	notes?: string | null;
	type?: string | null;
};

export type FrameioNumberDefinition = {
	/** Created Timestamp */
	created_at?: string | null;
	/** Field definition creator ID */
	creator_id?: string | null;
	field_configuration?: {
		/** Number format */
		number_format?: string | null;
		/** Number scale. Indicates the number of decimal places of precision for the number value */
		scale?: number | null;
	} | null;
	/** Field type */
	field_type?: string | null;
	/** Field definition ID */
	id?: string | null;
	/** Field definition mutability. System fields cannot be updated. */
	mutable?: boolean | null;
	/** FieldDefinition Name */
	name?: string | null;
	/** Updated Timestamp */
	updated_at?: string | null;
};

export type FrameioNumberDefinitionWithIncludes = FrameioNumberDefinition & {
	creator?: FrameioUser | null;
};

export type FrameioNumberValue = FrameioFieldValueCommon & {
	value?: number | null;
};

export type FrameioOriginalMediaLink = FrameioMediaLinkCommon & {
	/** URL to view the media file in a web browser in its original resolution and media type.<br/> HTTP response headers will include Content-Disposition = 'inline;filename=<filename>'.<br/> */
	inline_url?: string | null;
};

/** The result's page count is a match for the search query */
export type FrameioPageCountMatch = {
	/** The page count of the result */
	page_count?: number | null;
	type?: string | null;
};

/** User details */
export type FrameioProfile = {
	/** User avatar image url */
	avatar_url?: string | null;
	/** User email */
	email?: string | null;
	/** User ID */
	id?: string | null;
	/** User name */
	name?: string | null;
};

/** User profile */
export type FrameioProfileResponse = {
	data?: FrameioProfile | null;
};

/** Frame.io Project */
export type FrameioProject = {
	/** Adobe cloud storage directory ID associated with the project, when available. */
	adobe_id?: string | null;
	/** Created Timestamp */
	created_at?: string | null;
	/** Project ID */
	id?: string | null;
	/** URL of the project image (icon). Null when no image has been uploaded. */
	image?: string | null;
	/** Project Name */
	name?: string | null;
	/** Whether the project is restricted or not */
	restricted?: boolean | null;
	/** Root Folder ID */
	root_folder_id?: string | null;
	/** Project Status */
	status?: string | null;
	/** Storage Usage */
	storage?: number | null;
	/** Updated Timestamp */
	updated_at?: string | null;
	/** URL to view the project in the Frame.io web application */
	view_url?: string | null;
	/** Workspace ID */
	workspace_id?: string | null;
};

/** A project group role. */
export type FrameioProjectGroupRole = string;

/** The asset's project name is a match for the search query */
export type FrameioProjectMatch = {
	project?: FrameioProjectMatchInfo | null;
	/** The terms in the search query that matched the project name */
	terms?: Array<string> | null;
	type?: string | null;
};

/** Project information for a project match */
export type FrameioProjectMatchInfo = {
	/** The project ID */
	id?: string | null;
	/** The project name */
	name?: string | null;
};

/** Frame.io project details */
export type FrameioProjectResponse = {
	data?: FrameioProject | null;
};

/** A search result containing a project */
export type FrameioProjectSearchResult = {
	/** Matches explaining why this result was returned */
	matches?: Array<FrameioSearchMatch> | null;
	result?: FrameioProjectWithDescription | null;
	type?: string | null;
};

/** Frame.io user role details */
export type FrameioProjectUserRolesResponse = {
	/** User Roles */
	data?: Array<FrameioUserRole> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioProjectWithDescription = FrameioProject & {
	/** Project Description */
	description?: string | null;
};

export type FrameioProjectWithIncludes = FrameioProject & {
	/** Project Description */
	description?: string | null;
	owner?: FrameioUser | null;
};

/** Frame.io project details */
export type FrameioProjectWithIncludesResponse = {
	data?: FrameioProjectWithIncludes | null;
};

/** Frame.io projects */
export type FrameioProjectsWithIncludesResponse = {
	/** Projects */
	data?: Array<FrameioProjectWithIncludes> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioRatingDefinition = {
	/** Created Timestamp */
	created_at?: string | null;
	/** Field definition creator ID */
	creator_id?: string | null;
	field_configuration?: {
		/** Color value hex code for the `style` icon symbols. ex: #fbd400 */
		color?: string | null;
		max_value?: number | null;
		/** Field type */
		style?: string | null;
	} | null;
	/** Field type */
	field_type?: string | null;
	/** Field definition ID */
	id?: string | null;
	/** Field definition mutability. System fields cannot be updated. */
	mutable?: boolean | null;
	/** FieldDefinition Name */
	name?: string | null;
	/** Updated Timestamp */
	updated_at?: string | null;
};

export type FrameioRatingDefinitionWithIncludes = FrameioRatingDefinition & {
	creator?: FrameioUser | null;
};

/** The result's rating is a match for the search query */
export type FrameioRatingMatch = {
	/** The color of the rating field */
	color?: string | null;
	/** The maximum rating of the rating field for the result */
	max_value?: number | null;
	/** The rating of the result */
	rating?: number | null;
	/** The style of the rating field */
	style?: string | null;
	type?: string | null;
};

export type FrameioRecentlyDeletedResponse = {
	/** Deleted assets */
	data?: Array<FrameioDeletedAsset> | null;
	links?: FrameioLinks | null;
};

export type FrameioRemoveAssetResponse = {
	data?:
		| (FrameioShare & {
				/** ID for asset added */
				asset_removed?: string | null;
		  })
		| null;
};

export type FrameioRenditionMediaLink = FrameioMediaLinkCommon & {
	/** URL to transcoded media that won't include any Content-Disposition header in the response.<br/> Watermarks may be applied as per Account settings and User permissions.<br/> Media content may be streamed (e.g. when watermarks are required). Clients may issue a HEAD request to determine whether… */
	url?: string | null;
};

/** The result's resolution height is a match for the search query */
export type FrameioResolutionHeightMatch = {
	/** The resolution height of the result in pixels */
	resolution_height?: number | null;
	type?: string | null;
};

/** The result's resolution width is a match for the search query */
export type FrameioResolutionWidthMatch = {
	/** The resolution width of the result in pixels */
	resolution_width?: number | null;
	type?: string | null;
};

export type FrameioScrubSheetMediaLink = FrameioRenditionMediaLink & {
	/** Metadata for the scrub sheet.<br>Metadata is only available for video assets. */
	metadata?: {
		/** Number of frames represented in the scrub sheet. */
		frames?: number | null;
		/** Padding in pixels between thumbnails. */
		padding?: number | null;
		/** Thumbnail height in pixels. */
		thumb_height?: number | null;
		/** Thumbnail width in pixels. */
		thumb_width?: number | null;
		/** Horizontal tile index (zero-based). */
		tile_x?: number | null;
		/** Vertical tile index (zero-based). */
		tile_y?: number | null;
	} | null;
};

/** A match explaining why a result was returned */
export type FrameioSearchMatch =
	| FrameioNameMatch
	| FrameioSourceFilenameMatch
	| FrameioProjectMatch
	| FrameioCreatorMatch
	| FrameioAssigneeMatch
	| FrameioFormatMatch
	| FrameioKeywordsMatch
	| FrameioStatusMatch
	| FrameioVisualMatch
	| FrameioTranscriptionMatch
	| FrameioCommentMatch
	| FrameioRatingMatch
	| FrameioCommentCountMatch
	| FrameioPageCountMatch
	| FrameioDurationMatch
	| FrameioFilesizeMatch
	| FrameioAudioSampleRateMatch
	| FrameioNotesMatch
	| FrameioUploadedAtMatch
	| FrameioUpdatedAtMatch
	| FrameioDeletedAtMatch
	| FrameioInsertedAtMatch
	| FrameioFileTypeMatch
	| FrameioBitDepthMatch
	| FrameioBitRateMatch
	| FrameioCodecMatch
	| FrameioChannelsMatch
	| FrameioFrameRateMatch
	| FrameioHasAlphaChannelMatch
	| FrameioColorSpaceMatch
	| FrameioResolutionWidthMatch
	| FrameioResolutionHeightMatch
	| FrameioDynamicRangeMatch;

/** Response containing search results */
export type FrameioSearchResponse = {
	/** List of search results */
	data?: Array<FrameioAssetSearchResult | FrameioProjectSearchResult> | null;
	links?: FrameioLinks | null;
	/** Total number of matching results */
	total_count?: number | null;
};

export type FrameioSelectDefinition = {
	/** Created Timestamp */
	created_at?: string | null;
	/** Field definition creator ID */
	creator_id?: string | null;
	field_configuration?: {
		/** Allow or disallow adding in new option(s) from the grid/list view */
		enable_add_new?: boolean | null;
		options?: Array<{
			/** Color value hex code for the `display_name`. ex: #fbd400 */
			color?: string | null;
			/** Option display name */
			display_name?: string | null;
			id?: string | null;
		}> | null;
	} | null;
	/** Field type */
	field_type?: string | null;
	/** Field definition ID */
	id?: string | null;
	/** Field definition mutability. System fields cannot be updated. */
	mutable?: boolean | null;
	/** FieldDefinition Name */
	name?: string | null;
	/** Updated Timestamp */
	updated_at?: string | null;
};

export type FrameioSelectDefinitionWithIncludes = FrameioSelectDefinition & {
	creator?: FrameioUser | null;
};

export type FrameioSelectMultiDefinition = {
	/** Created Timestamp */
	created_at?: string | null;
	/** Field definition creator ID */
	creator_id?: string | null;
	field_configuration?: {
		/** Allow or disallow adding in new option(s) from the grid/list view */
		enable_add_new?: boolean | null;
		options?: Array<{
			/** Color value hex code for the `display_name`. ex: #fbd400 */
			color?: string | null;
			/** Option display name */
			display_name?: string | null;
			id?: string | null;
		}> | null;
	} | null;
	/** Field type */
	field_type?: string | null;
	/** Field definition ID */
	id?: string | null;
	/** Field definition mutability. System fields cannot be updated. */
	mutable?: boolean | null;
	/** FieldDefinition Name */
	name?: string | null;
	/** Updated Timestamp */
	updated_at?: string | null;
};

export type FrameioSelectMultiDefinitionWithIncludes =
	FrameioSelectMultiDefinition & {
		creator?: FrameioUser | null;
	};

export type FrameioSelectOption = {
	/** Option display name */
	display_name?: string | null;
	/** Option ID */
	id?: string | null;
};

export type FrameioSelectValue = FrameioFieldValueCommon & {
	field_options?: Array<FrameioSelectOption> | null;
	value?: Array<FrameioSelectOption> | null;
};

export type FrameioShare = {
	/** Whether to show card info (metadata) on cards when layout is grid */
	card_info_enabled?: boolean | null;
	/** Whether the share link is active */
	enabled?: boolean | null;
	/** Whether visible-field icons are shown alongside text when layout is list */
	icons_visible_on_list?: boolean | null;
	access?: string | null;
	/** Last viewed timestamp */
	last_viewed_at?: string | null;
	/** Color theme */
	theme?: string | null;
	/** Update timestamp */
	updated_at?: string | null;
	/** When true, all visible non-system fields can be edited by share recipients. When false, only the featured field is editable. */
	editable_fields_enabled?: boolean | null;
	/** Aspect ratio of cards. Applies to layouts: grid, reel. */
	card_aspect_ratio?: string | null;
	/** Whether commenting is enabled on the share */
	commenting_enabled?: boolean | null;
	/** Passphrase to access share, if passphrase is required and not given it will be generated */
	passphrase?: string | null;
	/** Share description */
	description?: string | null;
	/** Field ID and direction by which share assets will be sorted */
	sort_by?: {
		direction?: string | null;
		field_definition_id?: FrameioUUID | null;
	} | null;
	/** Creation timestamp */
	created_at?: string | null;
	/** Whether forensic watermarking is enabled on the share */
	forensic_watermark_enabled?: boolean | null;
	/** Row size when layout is list */
	list_row_size?: string | null;
	/** Share name */
	name?: string | null;
	/** Collection ID */
	collection_id?: string | null;
	/** Share URL */
	short_url?: string | null;
	/** Relative size of cards when layout is grid */
	card_size?: string | null;
	/** Aspect ratio of cards when layout is reel */
	reel_card_aspect_ratio?: string | null;
	/** Whether digital rights management is enabled on the share */
	drm_enabled?: boolean | null;
	/** Whether the asset name is displayed when layout is reel */
	show_asset_name_in_reel_layout?: boolean | null;
	/** Whether reviewers can view captions on shared assets */
	captions_enabled?: boolean | null;
	/** Whether reviewers can view transcripts on shared assets */
	transcripts_enabled?: boolean | null;
	/** Whether watermarking is enabled on the share */
	watermark_enabled?: boolean | null;
	/** Thumbnail scale when layout is reel. `true` fills the card (may crop); `false` fits the thumbnail inside the card. */
	reel_card_fit_image?: boolean | null;
	/** ID of the field definition to set as the featured (always-editable) field for share recipients */
	featured_field_definition_id?: string | null;
	/** Whether shares with a single asset will open in a larger view. Applies to layouts: grid, list. */
	open_in_viewer_enabled?: boolean | null;
	/** Whether downloading is enabled on the share */
	downloading_enabled?: boolean | null;
	/** Hex code for accent color */
	accent_color?: string | null;
	/** Share layout. Required when updating appearance fields */
	layout?: string | null;
	/** Whether reviewers can see every version in a shared version stack (rather than only the head version) */
	show_all_asset_versions?: boolean | null;
	/** Share ID */
	id?: string | null;
	/** Width of the name column in pixels when layout is list */
	name_column_width?: number | null;
	/** Thumbnail scale. `fill` may crop; `fit` letterboxes inside the card. */
	thumbnail_scale?: string | null;
	/** Number of lines for the card title (1 or 2) when layout is grid */
	title_line_count?: number | null;
	/** Expiration timestamp */
	expiration?: string | null;
	/** IDs of field definitions to show in the share. Applies to the share's active layout. When omitted, inherits from the project's default field visibility. */
	visible_field_definition_ids?: Array<FrameioUUID> | null;
};

export type FrameioShareActivityItemWithIncludes = {
	/** ID of the asset for asset-level activity; null for share-level activity */
	asset_id?: string | null;
	/** Activity record ID */
	id?: string | null;
	/** When the activity occurred */
	inserted_at?: string | null;
	/** The type of activity recorded */
	type?: string | null;
	/** Full user details. Present only when `include=user` is requested. */
	user?: FrameioUser | null;
	/** ID of the user or anonymous viewer who performed the activity. Null only for system-generated events with no associated actor. */
	user_id?: string | null;
};

/** Paginated list of activity events for a share */
export type FrameioShareActivityResponse = {
	/** Activity records */
	data?: Array<FrameioShareActivityItemWithIncludes> | null;
	links?: FrameioLinks | null;
};

/** Recursively flat list of files, folders, and version stacks in a share */
export type FrameioShareAssetsResponse = {
	/** Files, folders, and version stacks in the share */
	data?: Array<FrameioAssetWithIncludes> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioShareResponse = {
	data?: FrameioShare | null;
};

/** Share reviewers */
export type FrameioShareReviewersResponse = {
	/** Share reviewer details */
	data?: Array<FrameioUser> | null;
};

/** Shares on a project */
export type FrameioSharesResponse = {
	/** Shares */
	data?: Array<FrameioShare> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioSingleUserValue = FrameioFieldValueCommon & {
	/** Populated with custom member options only if `member_options_type` is set to 'custom'. */
	custom_members?: Array<FrameioUserValue> | null;
	member_options_type?: string | null;
	value?: Array<FrameioUserValue> | null;
};

/** The result's original file name is a match for the search query */
export type FrameioSourceFilenameMatch = {
	/** The original file name of the result */
	source_filename?: string | null;
	/** The terms in the search query that matched the result's original file name */
	terms?: Array<string> | null;
	type?: string | null;
};

/** The result's status is a match for the search query */
export type FrameioStatusMatch = {
	/** The status of the result */
	status?: string | null;
	type?: string | null;
};

export type FrameioSyncGroup = FrameioGroupCommon & {
	/** Imported group sync status */
	sync_status?: string | null;
};

export type FrameioSyncGroupWithIncludes = FrameioGroupCommonWithIncludes & {
	/** Imported group sync status */
	sync_status?: string | null;
};

export type FrameioTextDefinition = {
	/** Created Timestamp */
	created_at?: string | null;
	/** Field definition creator ID */
	creator_id?: string | null;
	field_configuration?: Record<string, FrameioJsonValue> | null;
	/** Field type */
	field_type?: string | null;
	/** Field definition ID */
	id?: string | null;
	/** Field definition mutability. System fields cannot be updated. */
	mutable?: boolean | null;
	/** FieldDefinition Name */
	name?: string | null;
	/** Updated Timestamp */
	updated_at?: string | null;
};

export type FrameioTextDefinitionWithIncludes = FrameioTextDefinition & {
	creator?: FrameioUser | null;
};

export type FrameioTextReviewAnnotation = {
	/** An array of bounds representing a multiline selection origin at the lower-left corner. */
	bounds?: Array<FrameioTextReviewAnnotationBounds> | null;
	/** Selected text from the document. */
	selection_text?: string | null;
	/** Suggested replacement or insertion text. */
	suggested_text?: string | null;
	/** The type of text review annotation. */
	text_review_annotation_type?: string | null;
};

export type FrameioTextReviewAnnotationBounds = {
	/** Height of the rectangle */
	height?: number | null;
	/** Width of the rectangle */
	width?: number | null;
	/** Left corner position. */
	x?: number | null;
	/** Bottom corner position. */
	y?: number | null;
};

export type FrameioTextValue = FrameioFieldValueCommon & {
	value?: string | null;
};

export type FrameioTimeStamp = string | null | number | null;

export type FrameioToggleDefinition = {
	/** Created Timestamp */
	created_at?: string | null;
	/** Field definition creator ID */
	creator_id?: string | null;
	field_configuration?: {
		/** Color value hex code. ex: #fbd400 */
		color?: string | null;
	} | null;
	/** Field type */
	field_type?: string | null;
	/** Field definition ID */
	id?: string | null;
	/** Field definition mutability. System fields cannot be updated. */
	mutable?: boolean | null;
	/** FieldDefinition Name */
	name?: string | null;
	/** Updated Timestamp */
	updated_at?: string | null;
};

export type FrameioToggleDefinitionWithIncludes = FrameioToggleDefinition & {
	creator?: FrameioUser | null;
};

export type FrameioTranscodeMediaLink = FrameioMediaLinkCommon & {
	/** URL to transcoded media that won't include any Content-Disposition header in the response.<br/> Only present for assets whose download links are restricted (e.g. session-watermarked or download-disabled assets), where it is returned as `null`.<br/> */
	url?: string | null;
};

/** The result's transcription is a match for the search query */
export type FrameioTranscriptionMatch = {
	/** The transcriptions that match */
	matches?: Array<FrameioTranscriptionMatchSegment> | null;
	type?: string | null;
};

/** A transcription segment that is a match for the search query */
export type FrameioTranscriptionMatchSegment = {
	/** Transcription segment ID */
	id?: string | null;
	/** The small portion of the transcription that is a match for the search query */
	snippets?: Array<string> | null;
	/** The terms in the search query that are a match for the result's transcription */
	terms?: Array<string> | null;
};

/** A UUID string that uniquely identifies a Frame.io entity. */
export type FrameioUUID = string;

export type FrameioUpdateAccountRolesResponse = {
	data?: FrameioAccountRoleData | null;
};

export type FrameioUpdateGroupRolesResponse = {
	data?: {
		role?: FrameioProjectGroupRole | null;
	} | null;
};

export type FrameioUpdateUserRolesResponse = {
	data?: {
		role?: string | null;
	} | null;
};

export type FrameioUpdateWorkspaceRoleResponse = {
	data?: {
		role?: FrameioWorkspaceRole | null;
	} | null;
};

/** The result's updated at timestamp is a match for the search query */
export type FrameioUpdatedAtMatch = {
	type?: string | null;
	/** The updated at timestamp of the result */
	updated_at?: string | null;
};

/** The result's uploaded at timestamp is a match for the search query */
export type FrameioUploadedAtMatch = {
	type?: string | null;
	/** The uploaded at timestamp of the result */
	uploaded_at?: string | null;
};

/** User details */
export type FrameioUser = {
	/** User active status */
	active?: boolean | null;
	/** Adobe user ID */
	adobe_user_id?: string | null;
	/** User avatar image url */
	avatar_url?: string | null;
	/** User email */
	email?: string | null;
	/** User ID - can be null for invited users with no Frame account */
	id?: string | null;
	/** User name */
	name?: string | null;
};

export type FrameioUserMultiDefinition = {
	/** Created Timestamp */
	created_at?: string | null;
	/** Field definition creator ID */
	creator_id?: string | null;
	field_configuration?: {
		custom_members?: Array<{
			/** User Id */
			id?: string | null;
			type?: string | null;
		}> | null;
		member_options_type?: string | null;
		notify_members?: boolean | null;
	} | null;
	/** Field type */
	field_type?: string | null;
	/** Field definition ID */
	id?: string | null;
	/** Field definition mutability. System fields cannot be updated. */
	mutable?: boolean | null;
	/** FieldDefinition Name */
	name?: string | null;
	/** Updated Timestamp */
	updated_at?: string | null;
};

export type FrameioUserMultiDefinitionWithIncludes =
	FrameioUserMultiDefinition & {
		creator?: FrameioUser | null;
	};

/** Frame.io User Role */
export type FrameioUserRole = {
	role?: string | null;
	user?: FrameioUser | null;
};

/** Frame.io user role details */
export type FrameioUserRolesResponse = {
	/** User Roles */
	data?: Array<FrameioUserRole> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioUserSingleDefinition = {
	/** Created Timestamp */
	created_at?: string | null;
	/** Field definition creator ID */
	creator_id?: string | null;
	field_configuration?: {
		custom_members?: Array<{
			/** User Id */
			id?: string | null;
			type?: string | null;
		}> | null;
		member_options_type?: string | null;
		notify_members?: boolean | null;
	} | null;
	/** Field type */
	field_type?: string | null;
	/** Field definition ID */
	id?: string | null;
	/** Field definition mutability. System fields cannot be updated. */
	mutable?: boolean | null;
	/** FieldDefinition Name */
	name?: string | null;
	/** Updated Timestamp */
	updated_at?: string | null;
};

export type FrameioUserSingleDefinitionWithIncludes =
	FrameioUserSingleDefinition & {
		creator?: FrameioUser | null;
	};

export type FrameioUserValue = {
	/** User Id or Account User Group Id */
	id?: string | null;
	type?: string | null;
};

export type FrameioVersionStack = {
	head_version?: FrameioFile | null;
	/** Version Stack ID */
	id?: string | null;
	/** Version Stack Name */
	name?: string | null;
	/** Parent Folder ID */
	parent_id?: string | null;
} & FrameioAssetCommon;

export type FrameioVersionStackAssetsWithIncludesResponse = {
	/** Assets */
	data?: Array<FrameioAssetWithIncludes> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioVersionStackChildrenResponse = {
	/** Assets */
	data?: Array<FrameioAsset> | null;
};

export type FrameioVersionStackCopyResponse = {
	data?: FrameioVersionStack | null;
};

export type FrameioVersionStackResponse = {
	data?: FrameioVersionStack | null;
};

export type FrameioVersionStackWithIncludes = {
	head_version?: FrameioFileWithIncludes | null;
	/** Version Stack ID */
	id?: string | null;
	/** Version Stack Name */
	name?: string | null;
	/** Parent Folder ID */
	parent_id?: string | null;
} & FrameioAssetCommonWithIncludes;

export type FrameioVersionStackWithIncludesResponse = {
	data?: FrameioVersionStackWithIncludes | null;
};

export type FrameioVersionStacksWithIncludesResponse = {
	data?: Array<FrameioVersionStackWithIncludes> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

/** The result's content vector embedding is a match for the search query */
export type FrameioVisualMatch = {
	/** The list of subclips matching the query */
	clips?: Array<FrameioVisualMatchClip> | null;
	type?: string | null;
};

/** A subclip within a video that is a match for the search query */
export type FrameioVisualMatchClip = {
	/** Best matching frame time in milliseconds */
	best_frame_time?: number | null;
	/** End time in milliseconds */
	end_time?: number | null;
	/** Chronological index of this clip */
	index?: number | null;
	/** Index ordered by relevancy score */
	relevancy_index?: number | null;
	/** Start time in milliseconds */
	start_time?: number | null;
};

export type FrameioWebhook = {
	/** Webhook active status */
	active?: (boolean | string) | null;
	created_at?: string | null;
	events?: FrameioWebhookEvents | null;
	/** Webhook ID */
	id?: string | null;
	/** Webhook Name */
	name?: string | null;
	updated_at?: string | null;
	url?: string | null;
	/** Workspace ID */
	workspace_id?: string | null;
};

export type FrameioWebhookEvents = Array<string>;

export type FrameioWebhookResponse = {
	data?: FrameioWebhook | null;
};

export type FrameioWebhookWithIncludes = FrameioWebhook & {
	creator?: FrameioUser | null;
};

export type FrameioWebhookWithIncludesResponse = {
	data?: FrameioWebhookWithIncludes | null;
};

/** Frame.io webhooks */
export type FrameioWebhooksWithIncludesResponse = {
	data?: Array<FrameioWebhookWithIncludes> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

/** Frame.io workspace */
export type FrameioWorkspace = {
	/** Account ID */
	account_id?: string | null;
	/** Created Timestamp */
	created_at?: string | null;
	/** Workspace ID */
	id?: string | null;
	/** URL of the workspace image (icon). Null when no image has been uploaded. */
	image?: string | null;
	/** Workspace Name */
	name?: string | null;
	/** Updated Timestamp */
	updated_at?: string | null;
};

/** Frame.io workspace details */
export type FrameioWorkspaceResponse = {
	data?: FrameioWorkspace | null;
};

/** A workspace role. */
export type FrameioWorkspaceRole = string;

/** Frame.io Workspace User Role */
export type FrameioWorkspaceUserRole = {
	role?: string | null;
	user?: FrameioUser | null;
};

/** Frame.io workspace user role details */
export type FrameioWorkspaceUserRolesResponse = {
	/** User Roles */
	data?: Array<FrameioWorkspaceUserRole> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioWorkspaceWithIncludes = FrameioWorkspace & {
	creator?: FrameioUser | null;
};

/** Frame.io workspace details with includes */
export type FrameioWorkspaceWithIncludesResponse = {
	data?: FrameioWorkspaceWithIncludes | null;
};

/** Frame.io workspace details */
export type FrameioWorkspacesWithIncludesResponse = {
	/** Workspaces */
	data?: Array<FrameioWorkspaceWithIncludes> | null;
	links?: FrameioLinks | null;
	/** Total count */
	total_count?: number | null;
};

export type FrameioOperationInputs = {
	'accountProjects.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		/** Include query parameter for projects */
		include?: 'owner';
		/** Sort projects by query params */
		sort?: 'name_asc' | 'created_at_asc' | 'name_desc' | 'created_at_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'accountUserRoles.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		/** Supports including deactivated users in the response. Default is false. */
		include_deactivated?: boolean;
		/** Sort account users by query params */
		sort?:
			| 'role_asc'
			| 'role_desc'
			| 'name_asc'
			| 'name_desc'
			| 'email_asc'
			| 'email_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'accountUserRoles.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		user_id: FrameioUUIDInput;
		data: FrameioAccountRoleDataInput;
	};
	'accounts.list': {
		/** Sort accounts by query params */
		sort?:
			| 'display_name_asc'
			| 'created_at_asc'
			| 'display_name_desc'
			| 'created_at_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'actions.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		action_id: FrameioUUIDInput;
	};
	'actions.get': {
		account_id: FrameioFrameOrAdobeIdInput;
		action_id: FrameioUUIDInput;
		/** Include query parameter for custom actions */
		include?: 'creator';
	};
	'actions.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		workspace_id: FrameioUUIDInput;
		/** Include query parameter for custom actions */
		include?: 'creator';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'actions.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		action_id: FrameioUUIDInput;
		data: {
			/** Active Status */
			active?: boolean;
			/** Action description */
			description?: string;
			/** Event name sent to `url` */
			event?: string;
			/** Manages action trigger on multiple assets */
			multi_asset?: boolean;
			/** Action name */
			name?: string;
			/** Timeout for the action requests in seconds */
			timeout?: number;
			/** URL where `event` is sent */
			url?: string;
		};
	};
	'assets.search': {
		account_id: FrameioUUIDInput;
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
		/** Search engine to use. Available engines: lexical, nlp. */
		engine: 'lexical' | 'nlp';
		/** Filters to control which types of results are returned */
		filters?: {
			/** Include files and version stacks in search results */
			files_and_version_stacks?: boolean;
			/** Include folders in search results */
			folders?: boolean;
			/** Include projects in search results */
			projects?: boolean;
		};
		/** The search query text */
		query: string;
	};
	'auditLogs.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		/** Include query parameter for audit logs */
		include?: 'user';
		filters?: FrameioFiltersInput;
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'collections.get': {
		account_id: FrameioFrameOrAdobeIdInput;
		collection_id: FrameioUUIDInput;
		include?: FrameioCollectionIncludeInput;
	};
	'collections.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		project_id: FrameioFrameOrAdobeIdInput;
		include?: FrameioCollectionIncludeInput;
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'comments.create': {
		account_id: FrameioFrameOrAdobeIdInput;
		file_id: FrameioFrameOrAdobeIdInput;
		/** Enables display of timestamp as timecode (HH:MM:SS:FF) when true */
		timestamp_as_timecode?: boolean;
		data: {
			/** Comment anchor location. {(x, y) | 0 <= x <= 1, 0 <= y <= 1}. */
			anchor?: FrameioAnchorInput | null;
			/** JSON geometry for on-screen drawings. Allowed for document, image, video, or stream file types. JSON must be stringified */
			annotation?: string | null;
			/** Optional attachments to create with the comment (max 6 attachments) */
			attachments?: Array<FrameioAttachmentInputInput>;
			/** Comment completion status */
			completed?: boolean | null;
			/** Duration of comment in frames. Requires presence of timestamp parameter */
			duration?: number | null;
			/** Comment text links. */
			links?: Array<FrameioLinkParamsInput>;
			/** Document page. Only allowed when file type is a pdf document */
			page?: number | null;
			/** Comment text (required) */
			text: string;
			/** Text review annotation details for comments left on text documents. */
			text_review_annotation?: FrameioTextReviewAnnotationInput;
			timestamp?: FrameioTimeStampInput;
		};
	};
	'comments.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		comment_id: FrameioUUIDInput;
	};
	'comments.deleteAttachment': {
		account_id: FrameioFrameOrAdobeIdInput;
		comment_id: FrameioUUIDInput;
		attachment_id: FrameioUUIDInput;
	};
	'comments.get': {
		account_id: FrameioFrameOrAdobeIdInput;
		comment_id: FrameioUUIDInput;
		/** Enables display of timestamp as timecode (HH:MM:SS:FF) when true */
		timestamp_as_timecode?: boolean;
		/** Include query parameter for comments */
		include?: 'owner' | 'replies';
	};
	'comments.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		file_id: FrameioFrameOrAdobeIdInput;
		/** Enables display of timestamp as timecode (HH:MM:SS:FF) when true */
		timestamp_as_timecode?: boolean;
		/** Include query parameter for comments */
		include?: 'owner' | 'replies';
		/** Sort comments by query params */
		sort?:
			| 'owner_asc'
			| 'owner_desc'
			| 'completed_at_asc'
			| 'completed_at_desc'
			| 'created_at_asc'
			| 'created_at_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'comments.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		comment_id: FrameioUUIDInput;
		/** Enables display of timestamp as timecode (HH:MM:SS:FF) when true */
		timestamp_as_timecode?: boolean;
		data: {
			/** Comment anchor location. {(x, y) | 0 <= x <= 1, 0 <= y <= 1}. */
			anchor?: FrameioAnchorInput | null;
			/** JSON geometry for on-screen drawings. Allowed for document, image, video, or stream file types. JSON must be stringified. */
			annotation?: string | null;
			/** Comment completion status */
			completed?: boolean | null;
			/** Duration of comment in frames. Requires presence of timestamp parameter */
			duration?: number | null;
			/** Comment text links. */
			links?: Array<FrameioLinkParamsInput>;
			/** Document page. Only allowed when file type is a pdf document */
			page?: number | null;
			/** Comment text */
			text?: string;
			text_review_annotation?: FrameioTextReviewAnnotationUpdateInput;
			timestamp?: FrameioTimeStampInput;
		};
	};
	'files.bulkCopy': {
		account_id: FrameioFrameOrAdobeIdInput;
		/** Whether to copy metadata values along with the files */
		copy_metadata?: boolean;
		/** Which comments to copy along with the files */
		copy_comments?: 'none' | 'internal' | 'public' | 'all';
		data: {
			/** IDs of the files. Between 1 and 100 unique IDs are allowed. */
			file_ids: Array<string>;
			/** Destination folder ID. */
			parent_id: string;
		};
	};
	'files.bulkMove': {
		account_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** IDs of the files. Between 1 and 100 unique IDs are allowed. */
			file_ids: Array<string>;
			/** Destination folder ID. */
			parent_id: string;
		};
	};
	'files.copy': {
		account_id: FrameioFrameOrAdobeIdInput;
		file_id: FrameioFrameOrAdobeIdInput;
		/** Whether to copy metadata values along with the file */
		copy_metadata?: boolean;
		/** Which comments to copy along with the file */
		copy_comments?: 'none' | 'internal' | 'public' | 'all';
		data?: {
			/** Destination folder ID. Defaults to file parent ID. */
			parent_id?: string;
		};
	};
	'files.createRemoteUpload': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** File name */
			name: string;
			/** Source URL - Initiates a remote upload from the provided URL */
			source_url: string;
		};
	};
	'files.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		file_id: FrameioFrameOrAdobeIdInput;
	};
	'files.get': {
		account_id: FrameioFrameOrAdobeIdInput;
		file_id: FrameioFrameOrAdobeIdInput;
		/** Supported include query parameter values for showing a single file */
		include?:
			| 'parent'
			| 'media_links.original'
			| 'media_links.thumbnail'
			| 'media_links.thumbnail_high_quality'
			| 'media_links.video_h264_180'
			| 'media_links.high_quality'
			| 'media_links.efficient'
			| 'media_links.scrub_sheet'
			| 'media_links.hls_manifest'
			| 'creator'
			| 'project'
			| 'metadata';
	};
	'files.getUploadStatus': {
		account_id: FrameioFrameOrAdobeIdInput;
		file_id: FrameioFrameOrAdobeIdInput;
	};
	'files.importFromCloud': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** File key/path within the filespace */
			key: string;
			/** File name */
			name: string;
			/** Storage location with account UUID as the value or prefix. Applies to accounts with Storage Connect */
			storage_location: string;
		};
	};
	'files.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		/** Supported include query parameter values for endpoints that return files with media links */
		include?:
			| 'media_links.original'
			| 'media_links.thumbnail'
			| 'media_links.thumbnail_high_quality'
			| 'media_links.video_h264_180'
			| 'media_links.high_quality'
			| 'media_links.efficient'
			| 'media_links.scrub_sheet'
			| 'media_links.hls_manifest'
			| 'creator'
			| 'project'
			| 'metadata';
		/** Sort files by query params */
		sort?:
			| 'name_asc'
			| 'created_at_asc'
			| 'updated_at_asc'
			| 'file_size_asc'
			| 'name_desc'
			| 'created_at_desc'
			| 'updated_at_desc'
			| 'file_size_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioAssetRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'files.move': {
		account_id: FrameioFrameOrAdobeIdInput;
		file_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** Destination folder or version stack ID */
			parent_id?: string;
		};
	};
	'files.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		file_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** File name */
			name?: string;
		};
	};
	'folderUserRoles.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		user_id: FrameioUUIDInput;
	};
	'folderUserRoles.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		/** Supports including deactivated users in the response. Default is false. */
		include_deactivated?: boolean;
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'folderUserRoles.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		user_id: FrameioUUIDInput;
		data: {
			role: 'full_access' | 'editor' | 'edit_only' | 'commenter' | 'viewer';
		};
	};
	'folders.bulkCopy': {
		account_id: FrameioFrameOrAdobeIdInput;
		/** Whether to copy metadata values along with the folders */
		copy_metadata?: boolean;
		/** Which comments to copy along with the folders */
		copy_comments?: 'none' | 'internal' | 'public' | 'all';
		data: {
			/** IDs of the folders. Between 1 and 100 unique IDs are allowed. */
			folder_ids: Array<string>;
			/** Destination folder ID. */
			parent_id: string;
		};
	};
	'folders.bulkMove': {
		account_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** IDs of the folders. Between 1 and 100 unique IDs are allowed. */
			folder_ids: Array<string>;
			/** Destination folder ID. */
			parent_id: string;
		};
	};
	'folders.copy': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		/** Whether to copy metadata values along with the folder */
		copy_metadata?: boolean;
		data?: {
			/** Destination folder ID. Defaults to folder parent ID. */
			parent_id?: string;
		};
	};
	'folders.create': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** Folder name */
			name?: string;
		};
	};
	'folders.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
	};
	'folders.get': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		/** Include query parameter for assets */
		include?: 'creator' | 'project' | 'metadata';
	};
	'folders.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		/** Include query parameter for assets */
		include?: 'creator' | 'project' | 'metadata';
		/** Sort folders by query params */
		sort?:
			| 'name_asc'
			| 'created_at_asc'
			| 'updated_at_asc'
			| 'name_desc'
			| 'created_at_desc'
			| 'updated_at_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioAssetRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'folders.listChildren': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		/** Supported include query parameter values for endpoints that return files with media links */
		include?:
			| 'media_links.original'
			| 'media_links.thumbnail'
			| 'media_links.thumbnail_high_quality'
			| 'media_links.video_h264_180'
			| 'media_links.high_quality'
			| 'media_links.efficient'
			| 'media_links.scrub_sheet'
			| 'media_links.hls_manifest'
			| 'creator'
			| 'project'
			| 'metadata';
		/** Sort folder children by query params */
		sort?:
			| 'name_asc'
			| 'created_at_asc'
			| 'updated_at_asc'
			| 'name_desc'
			| 'created_at_desc'
			| 'updated_at_desc';
		type?: FrameioChildrenTypeInput;
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioAssetRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'folders.move': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** Destination folder ID */
			parent_id?: string;
		};
	};
	'folders.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** Folder name */
			name?: string;
		};
	};
	'groups.addAdobeGroupToAccount': {
		account_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** The numeric Adobe User Group ID */
			adobe_group_id: string;
		};
	};
	'groups.addUsers': {
		account_id: FrameioFrameOrAdobeIdInput;
		group_id: FrameioUUIDInput;
		data: {
			/** List of user IDs to add to the group */
			user_ids: Array<string>;
		};
	};
	'groups.create': {
		account_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** Group emoji for UI display */
			emoji: string;
			/** Group name */
			name: string;
		};
	};
	'groups.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		group_id: FrameioUUIDInput;
	};
	'groups.get': {
		account_id: FrameioFrameOrAdobeIdInput;
		group_id: FrameioUUIDInput;
		/** Include query parameter for groups */
		include?: 'creator';
	};
	'groups.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		/** Include query parameter for groups */
		include?: 'creator';
		/** Sort groups by query params */
		sort?:
			| 'creator_asc'
			| 'creator_desc'
			| 'name_asc'
			| 'name_desc'
			| 'created_at_asc'
			| 'created_at_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'groups.removeMember': {
		account_id: FrameioFrameOrAdobeIdInput;
		group_id: FrameioUUIDInput;
		user_id: FrameioUUIDInput;
	};
	'groups.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		group_id: FrameioUUIDInput;
		data: {
			/** Group emoji for UI display */
			emoji?: string;
			/** Group name */
			name?: string;
		};
	};
	'invitedProjects.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		/** Include query parameter for projects */
		include?: 'owner';
		/** Sort projects by query params */
		sort?: 'name_asc' | 'created_at_asc' | 'name_desc' | 'created_at_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'metadata.bulkUpdate': {
		account_id: FrameioFrameOrAdobeIdInput;
		project_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** Files for bulk updates */
			file_ids: Array<FrameioFrameOrAdobeIdInput>;
			/** Metadata field and value mapping params. Note: Select and MultiSelect field values should be passed as lists, eg: [<uuid>]. Users and MultiUser values should be passed as lists formatted as follows: [{id: <user_id>, type: "user"}, {id: <user_group_id>, type: "account_user_group"} */
			values: Array<{
				field_definition_id: string;
				value: FrameioJsonValue;
			}>;
		};
	};
	'metadata.fieldDefinitions.create': {
		account_id: FrameioFrameOrAdobeIdInput;
		data?:
			| FrameioTextDefinitionParamsInput
			| FrameioLongTextDefinitionParamsInput
			| FrameioRatingDefinitionParamsInput
			| FrameioNumberDefinitionParamsInput
			| FrameioToggleDefinitionParamsInput
			| FrameioDateDefinitionParamsInput
			| FrameioSelectDefinitionParamsInput
			| FrameioSelectMultiDefinitionParamsInput
			| FrameioUserSingleDefinitionParamsInput
			| FrameioUserMultiDefinitionParamsInput;
	};
	'metadata.fieldDefinitions.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		field_definition_id: FrameioUUIDInput;
	};
	'metadata.fieldDefinitions.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		/** Filter parameters */
		filters?: {
			/** Filters out read-only fields. */
			exclude_immutable?: boolean;
			/** Filters out inactive fields. */
			exclude_inactive?: boolean;
		};
		/** Include query parameter for metadata field definitions */
		include?: 'creator';
		/** Sort field definitions by query params */
		sort?: 'name_asc' | 'created_at_asc' | 'name_desc' | 'created_at_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'metadata.fieldDefinitions.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		field_definition_id: FrameioUUIDInput;
		data?:
			| FrameioUpdateTextDefinitionParamsInput
			| FrameioUpdateLongTextDefinitionParamsInput
			| FrameioUpdateRatingDefinitionParamsInput
			| FrameioUpdateNumberDefinitionParamsInput
			| FrameioUpdateToggleDefinitionParamsInput
			| FrameioUpdateDateDefinitionParamsInput
			| FrameioUpdateSelectDefinitionParamsInput
			| FrameioUpdateSelectMultiDefinitionParamsInput
			| FrameioUpdateUserSingleDefinitionParamsInput
			| FrameioUpdateUserMultiDefinitionParamsInput;
	};
	'metadata.get': {
		account_id: FrameioFrameOrAdobeIdInput;
		file_id: FrameioFrameOrAdobeIdInput;
		/** Enables display of null values and field details when true */
		show_null?: boolean;
	};
	'projectGroupRoles.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		project_id: FrameioFrameOrAdobeIdInput;
		group_id: FrameioUUIDInput;
	};
	'projectGroupRoles.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		project_id: FrameioFrameOrAdobeIdInput;
		/** Sort group role assignments by query params */
		sort?:
			| 'name_asc'
			| 'name_desc'
			| 'created_at_asc'
			| 'created_at_desc'
			| 'role_asc'
			| 'role_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'projectGroupRoles.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		project_id: FrameioFrameOrAdobeIdInput;
		group_id: FrameioUUIDInput;
		data: {
			role: FrameioProjectGroupRoleInput;
		};
	};
	'projectUserRoles.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		project_id: FrameioFrameOrAdobeIdInput;
		user_id: FrameioUUIDInput;
	};
	'projectUserRoles.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		project_id: FrameioFrameOrAdobeIdInput;
		/** Supports including deactivated users in the response. Default is false. */
		include_deactivated?: boolean;
		/** Sort users by query params */
		sort?:
			| 'role_asc'
			| 'role_desc'
			| 'name_asc'
			| 'name_desc'
			| 'email_asc'
			| 'email_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'projectUserRoles.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		project_id: FrameioFrameOrAdobeIdInput;
		user_id: FrameioUUIDInput;
		data: {
			role: 'full_access' | 'editor' | 'edit_only' | 'commenter' | 'viewer';
		};
	};
	'projects.create': {
		account_id: FrameioFrameOrAdobeIdInput;
		workspace_id: FrameioUUIDInput;
		data: {
			/** Project Name */
			name: string;
			/** Whether the project is restricted or not */
			restricted?: boolean;
		};
	};
	'projects.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		project_id: FrameioFrameOrAdobeIdInput;
	};
	'projects.get': {
		account_id: FrameioFrameOrAdobeIdInput;
		project_id: FrameioFrameOrAdobeIdInput;
		/** Include query parameter for projects */
		include?: 'owner';
	};
	'projects.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		workspace_id: FrameioUUIDInput;
		/** Include query parameter for projects */
		include?: 'owner';
		/** Sort projects by query params */
		sort?: 'name_asc' | 'created_at_asc' | 'name_desc' | 'created_at_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'projects.recentlyDeleted': {
		account_id: FrameioFrameOrAdobeIdInput;
		project_id: FrameioFrameOrAdobeIdInput;
		/** Sort recently deleted assets */
		sort?: 'deleted_at_asc' | 'deleted_at_desc' | 'name_asc' | 'name_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'projects.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		project_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** Project Name */
			name?: string;
			/** Whether the project is restricted or not */
			restricted?: boolean;
			/** Project Status */
			status?: 'active' | 'inactive';
		};
	};
	'shares.addAsset': {
		account_id: FrameioFrameOrAdobeIdInput;
		share_id: FrameioUUIDInput;
		data: {
			/** ID for asset to be added. */
			asset_id: string;
		};
	};
	'shares.addReviewers': {
		account_id: FrameioFrameOrAdobeIdInput;
		share_id: FrameioUUIDInput;
		data: {
			/** Message for notification content */
			message: string;
			/** When true (default), email notifications are sent. When false, no email is sent. For secure shares, reviewer access is still granted. */
			notify_by_email?: boolean;
			reviewers: {
				/** Adobe User IDs */
				adobe_user_ids?: Array<string>;
				/** Email Addresses */
				emails?: Array<FrameioEmailInput>;
				/** Share list IDs whose members to add as reviewers */
				share_list_ids?: Array<FrameioUUIDInput>;
				/** User IDs */
				user_ids?: Array<FrameioUUIDInput>;
			};
		};
	};
	'shares.create': {
		account_id: FrameioFrameOrAdobeIdInput;
		project_id: FrameioFrameOrAdobeIdInput;
		data: FrameioAssetShareParamsInput;
	};
	'shares.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		share_id: FrameioUUIDInput;
	};
	'shares.get': {
		account_id: FrameioFrameOrAdobeIdInput;
		share_id: FrameioUUIDInput;
	};
	'shares.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		project_id: FrameioFrameOrAdobeIdInput;
		/** Sort shares by query params */
		sort?: 'name_asc' | 'created_at_asc' | 'name_desc' | 'created_at_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'shares.listActivities': {
		account_id: FrameioFrameOrAdobeIdInput;
		share_id: FrameioUUIDInput;
		include?: FrameioShareActivityIncludeInput;
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'shares.listAssets': {
		account_id: FrameioFrameOrAdobeIdInput;
		share_id: FrameioUUIDInput;
		/** Supported include query parameter values for endpoints that return files with media links */
		include?:
			| 'media_links.original'
			| 'media_links.thumbnail'
			| 'media_links.thumbnail_high_quality'
			| 'media_links.video_h264_180'
			| 'media_links.high_quality'
			| 'media_links.efficient'
			| 'media_links.scrub_sheet'
			| 'media_links.hls_manifest'
			| 'creator'
			| 'project'
			| 'metadata';
		/** Sort assets by query params */
		sort?:
			| 'name_asc'
			| 'created_at_asc'
			| 'updated_at_asc'
			| 'name_desc'
			| 'created_at_desc'
			| 'updated_at_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'shares.listReviewers': {
		account_id: FrameioFrameOrAdobeIdInput;
		share_id: FrameioUUIDInput;
		/** Sort share reviewers by query params */
		sort?: 'name_asc' | 'active' | 'name_desc' | 'inactive';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'shares.removeAsset': {
		account_id: FrameioFrameOrAdobeIdInput;
		share_id: FrameioUUIDInput;
		asset_id: FrameioFrameOrAdobeIdInput;
	};
	'shares.removeReviewers': {
		account_id: FrameioFrameOrAdobeIdInput;
		share_id: FrameioUUIDInput;
		data: {
			reviewers: {
				/** List of Adobe user IDs to be removed */
				adobe_user_ids?: Array<string>;
				/** Email Addresses */
				emails?: Array<FrameioEmailInput>;
				/** User IDs */
				user_ids?: Array<FrameioUUIDInput>;
			};
		};
	};
	'shares.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		share_id: FrameioUUIDInput;
		data: {
			/** Whether to show card info (metadata) on cards when layout is grid */
			card_info_enabled?: boolean;
			/** Whether the share link is active */
			enabled?: boolean;
			/** Whether visible-field icons are shown alongside text when layout is list */
			icons_visible_on_list?: boolean;
			access?: 'public' | 'secure';
			/** Color theme */
			theme?: 'dark' | 'light' | 'neutral';
			/** When true, all visible non-system fields can be edited by share recipients. When false, only the featured field is editable. */
			editable_fields_enabled?: boolean;
			/** Aspect ratio of cards. Applies to layouts: grid, reel. */
			card_aspect_ratio?: 'horizontal' | 'square' | 'vertical';
			/** Whether commenting is enabled on the share */
			commenting_enabled?: boolean;
			/** Passphrase to access share, if passphrase is required and not given it will be generated */
			passphrase?: string | null;
			/** Share description - NOTE: Requires feature custom_branded_shares */
			description?: string | null;
			/** Field ID and direction by which share assets will be sorted */
			sort_by?: {
				direction: 'asc' | 'desc';
				field_definition_id: FrameioUUIDInput;
			};
			/** Whether forensic watermarking is enabled on the share */
			forensic_watermark_enabled?: boolean;
			/** Row size when layout is list */
			list_row_size?: 'small' | 'medium' | 'large';
			/** Share Name (must include at least one non-whitespace character and no line breaks) */
			name?: string | null;
			/** Relative size of cards when layout is grid */
			card_size?: 'small' | 'medium' | 'large';
			/** Aspect ratio of cards when layout is reel */
			reel_card_aspect_ratio?: 'horizontal' | 'square' | 'vertical';
			/** Whether digital rights management is enabled on the share */
			drm_enabled?: boolean;
			/** Whether the asset name is displayed when layout is reel */
			show_asset_name_in_reel_layout?: boolean;
			/** Whether reviewers can view captions on shared assets */
			captions_enabled?: boolean | null;
			/** Whether reviewers can view transcripts on shared assets */
			transcripts_enabled?: boolean | null;
			/** Whether watermarking is enabled on the share */
			watermark_enabled?: boolean | null;
			/** Thumbnail scale when layout is reel. `true` fills the card (may crop); `false` fits the thumbnail inside the card. */
			reel_card_fit_image?: boolean;
			/** ID of the field definition to set as the featured (always-editable) field for share recipients */
			featured_field_definition_id?: string | null;
			/** Whether shares with a single asset will open in a larger view. Applies to layouts: grid, list. */
			open_in_viewer_enabled?: boolean;
			/** Whether downloading is enabled on the share */
			downloading_enabled?: boolean;
			/** Hex code for accent color */
			accent_color?: string | null;
			/** Share layout. Required when updating appearance fields */
			layout?: 'grid' | 'list' | 'reel';
			/** Whether reviewers can see every version in a shared version stack (rather than only the head version) */
			show_all_asset_versions?: boolean | null;
			/** Width of the name column in pixels when layout is list */
			name_column_width?: number | null;
			/** Thumbnail scale. `fill` may crop; `fit` letterboxes inside the card. */
			thumbnail_scale?: 'fit' | 'fill';
			/** Number of lines for the card title (1 or 2) when layout is grid */
			title_line_count?: number;
			/** Expiration timestamp */
			expiration?: string | null;
			/** IDs of field definitions to show in the share. Applies to the share's active layout. When omitted, inherits from the project's default field visibility. */
			visible_field_definition_ids?: Array<FrameioUUIDInput>;
		};
	};
	'users.me': Record<string, never>;
	'versionStacks.copy': {
		account_id: FrameioFrameOrAdobeIdInput;
		version_stack_id: FrameioFrameOrAdobeIdInput;
		/** Whether to copy metadata values along with the version stack */
		copy_metadata?: boolean;
		data?: {
			/** Destination folder ID. Defaults to version stack parent ID. */
			parent_id?: string;
		};
	};
	'versionStacks.create': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** An array of file IDs in the Version Stack. <br/> The Version Stack will be created by "stacking" the `file_ids` argument in order from left (oldest/bottom version in the stack) to right (newest/top version in the stack). <br/> Two file IDs are required and up to a maximum of ten. Files must… */
			file_ids: Array<FrameioFrameOrAdobeIdInput>;
		};
	};
	'versionStacks.get': {
		account_id: FrameioFrameOrAdobeIdInput;
		version_stack_id: FrameioFrameOrAdobeIdInput;
		/** Supported include query parameter values for endpoints that return files with media links */
		include?:
			| 'media_links.original'
			| 'media_links.thumbnail'
			| 'media_links.thumbnail_high_quality'
			| 'media_links.video_h264_180'
			| 'media_links.high_quality'
			| 'media_links.efficient'
			| 'media_links.scrub_sheet'
			| 'media_links.hls_manifest'
			| 'creator'
			| 'project'
			| 'metadata';
	};
	'versionStacks.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		folder_id: FrameioFrameOrAdobeIdInput;
		/** Supported include query parameter values for endpoints that return files with media links */
		include?:
			| 'media_links.original'
			| 'media_links.thumbnail'
			| 'media_links.thumbnail_high_quality'
			| 'media_links.video_h264_180'
			| 'media_links.high_quality'
			| 'media_links.efficient'
			| 'media_links.scrub_sheet'
			| 'media_links.hls_manifest'
			| 'creator'
			| 'project'
			| 'metadata';
		/** Sort version stacks by query params */
		sort?:
			| 'name_asc'
			| 'created_at_asc'
			| 'updated_at_asc'
			| 'name_desc'
			| 'created_at_desc'
			| 'updated_at_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioAssetRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'versionStacks.listChildren': {
		account_id: FrameioFrameOrAdobeIdInput;
		version_stack_id: FrameioFrameOrAdobeIdInput;
		/** Supported include query parameter values for endpoints that return files with media links */
		include?:
			| 'media_links.original'
			| 'media_links.thumbnail'
			| 'media_links.thumbnail_high_quality'
			| 'media_links.video_h264_180'
			| 'media_links.high_quality'
			| 'media_links.efficient'
			| 'media_links.scrub_sheet'
			| 'media_links.hls_manifest'
			| 'creator'
			| 'project'
			| 'metadata';
		/** Sort version stack children by query params */
		sort?:
			| 'name_asc'
			| 'file_size_asc'
			| 'created_at_asc'
			| 'updated_at_asc'
			| 'name_desc'
			| 'file_size_desc'
			| 'created_at_desc'
			| 'updated_at_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'versionStacks.move': {
		account_id: FrameioFrameOrAdobeIdInput;
		version_stack_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** Destination folder ID */
			parent_id?: string;
		};
	};
	'versionStacks.reorder': {
		account_id: FrameioFrameOrAdobeIdInput;
		version_stack_id: FrameioFrameOrAdobeIdInput;
		data?: {
			/** ID of the file to move the target file above */
			move_above_file_id?: string;
			/** ID of the file to move the target file below */
			move_below_file_id?: string;
			/** Move the target file to the top or bottom of the version stack */
			move_to?: 'top' | 'bottom';
			/** ID of the file to move */
			target_file_id: string;
		};
	};
	'webhookSubscriptions.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		webhook_id: FrameioUUIDInput;
	};
	'webhookSubscriptions.get': {
		account_id: FrameioFrameOrAdobeIdInput;
		webhook_id: FrameioUUIDInput;
		/** Include query parameter for webhooks */
		include?: 'creator';
	};
	'webhookSubscriptions.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		workspace_id: FrameioUUIDInput;
		/** Include query parameter for webhooks */
		include?: 'creator';
		/** Sort webhooks by query params */
		sort?: 'name_asc' | 'created_at_asc' | 'name_desc' | 'created_at_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'webhookSubscriptions.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		webhook_id: FrameioUUIDInput;
		data: {
			/** Webhook active status */
			active?: boolean;
			events?: FrameioWebhookEventsInput;
			name?: string;
			/** URL where `event` is sent */
			url?: string;
		};
	};
	'workspaceGroupRoles.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		workspace_id: FrameioUUIDInput;
		group_id: FrameioUUIDInput;
	};
	'workspaceGroupRoles.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		workspace_id: FrameioUUIDInput;
		group_id: FrameioUUIDInput;
		data: {
			role: FrameioWorkspaceRoleInput;
		};
	};
	'workspaceUserRoles.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		workspace_id: FrameioUUIDInput;
		user_id: FrameioUUIDInput;
	};
	'workspaceUserRoles.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		workspace_id: FrameioUUIDInput;
		/** Supports including deactivated users in the response. Default is false. */
		include_deactivated?: boolean;
		/** Sort users by query params */
		sort?:
			| 'role_asc'
			| 'role_desc'
			| 'name_asc'
			| 'name_desc'
			| 'email_asc'
			| 'email_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'workspaceUserRoles.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		workspace_id: FrameioUUIDInput;
		user_id: FrameioUUIDInput;
		data: {
			role: FrameioWorkspaceRoleInput;
		};
	};
	'workspaces.create': {
		account_id: FrameioFrameOrAdobeIdInput;
		data: {
			/** Workspace Name */
			name?: string;
		};
	};
	'workspaces.delete': {
		account_id: FrameioFrameOrAdobeIdInput;
		workspace_id: FrameioUUIDInput;
	};
	'workspaces.get': {
		account_id: FrameioFrameOrAdobeIdInput;
		workspace_id: FrameioUUIDInput;
		/** Include query parameter for workspaces */
		include?: 'creator';
	};
	'workspaces.list': {
		account_id: FrameioFrameOrAdobeIdInput;
		/** Include query parameter for workspaces */
		include?: 'creator';
		/** Sort workspaces by query params */
		sort?: 'name_asc' | 'created_at_asc' | 'name_desc' | 'created_at_desc';
		/** Opaque Cursor query param for requests returning paginated results. <br/> NOTE: this value is auto-generated and included as part of links from a previous response. It is not intended to be human readable. */
		after?: FrameioRequestAfterOpaqueCursorInput;
		page_size?: FrameioRequestPageSizeInput;
		include_total_count?: FrameioIncludeTotalCountInput;
	};
	'workspaces.update': {
		account_id: FrameioFrameOrAdobeIdInput;
		workspace_id: FrameioUUIDInput;
		data: {
			/** Workspace Name */
			name?: string;
		};
	};
};

export type FrameioOperationOutputs = {
	'accountProjects.list': FrameioProjectsWithIncludesResponse;
	'accountUserRoles.list': FrameioAccountUserRolesResponse;
	'accountUserRoles.update': FrameioUpdateAccountRolesResponse;
	'accounts.list': FrameioAccountsResponse;
	'actions.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'actions.get': FrameioActionWithIncludesResponse;
	'actions.list': FrameioActionsWithIncludesResponse;
	'actions.update': FrameioActionResponse;
	'assets.search': FrameioSearchResponse;
	'auditLogs.list': FrameioAuditLogsWithIncludesResponse;
	'collections.get': FrameioCollectionResponse;
	'collections.list': FrameioCollectionsResponse;
	'comments.create': FrameioCreateCommentResponse;
	'comments.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'comments.deleteAttachment': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'comments.get': FrameioCommentWithIncludesResponse;
	'comments.list': FrameioCommentsWithIncludesResponse;
	'comments.update': FrameioCommentResponse;
	'files.bulkCopy': FrameioBulkFileCopyResponse;
	'files.bulkMove': FrameioBulkFileMoveResponse;
	'files.copy': FrameioFileCopyResponse;
	'files.createRemoteUpload': FrameioFileRemoteUploadResponse;
	'files.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'files.get': FrameioFileWithIncludesResponse;
	'files.getUploadStatus': FrameioFileUploadStatusResponse;
	'files.importFromCloud': FrameioFileResponse;
	'files.list': FrameioFileAssetsWithIncludesResponse;
	'files.move': FrameioFileResponse;
	'files.update': FrameioFileResponse;
	'folderUserRoles.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'folderUserRoles.list': FrameioUserRolesResponse;
	'folderUserRoles.update': FrameioUpdateUserRolesResponse;
	'folders.bulkCopy': FrameioBulkFolderCopyResponse | FrameioEmptyJson;
	'folders.bulkMove': FrameioBulkFolderMoveResponse;
	'folders.copy': FrameioFolderCopyResponse | FrameioEmptyJson;
	'folders.create': FrameioFolderResponse;
	'folders.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'folders.get': FrameioFolderWithIncludesResponse;
	'folders.list': FrameioFoldersWithIncludesResponse;
	'folders.listChildren': FrameioFolderAssetsWithIncludesResponse;
	'folders.move': FrameioFolderResponse;
	'folders.update': FrameioFolderResponse;
	'groups.addAdobeGroupToAccount': FrameioAdobeGroupResponse;
	'groups.addUsers': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'groups.create': FrameioGroupResponse;
	'groups.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get': FrameioGroupWithIncludesResponse;
	'groups.list': FrameioGroupsWithIncludesResponse;
	'groups.removeMember': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'groups.update': FrameioGroupResponse;
	'invitedProjects.list': FrameioProjectsWithIncludesResponse;
	'metadata.bulkUpdate': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'metadata.fieldDefinitions.create': FrameioFieldDefinitionResponse;
	'metadata.fieldDefinitions.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'metadata.fieldDefinitions.list': FrameioFieldDefinitionsWithIncludesResponse;
	'metadata.fieldDefinitions.update': FrameioFieldDefinitionResponse;
	'metadata.get': FrameioMetadataResponse;
	'projectGroupRoles.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'projectGroupRoles.list': FrameioGroupRolesResponse;
	'projectGroupRoles.update': FrameioUpdateGroupRolesResponse;
	'projectUserRoles.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'projectUserRoles.list': FrameioProjectUserRolesResponse;
	'projectUserRoles.update': FrameioUpdateUserRolesResponse;
	'projects.create': FrameioProjectResponse;
	'projects.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': FrameioProjectWithIncludesResponse;
	'projects.list': FrameioProjectsWithIncludesResponse;
	'projects.recentlyDeleted': FrameioRecentlyDeletedResponse;
	'projects.update': FrameioProjectResponse;
	'shares.addAsset': FrameioAddAssetResponse;
	'shares.addReviewers': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'shares.create': FrameioShareResponse;
	'shares.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'shares.get': FrameioShareResponse;
	'shares.list': FrameioSharesResponse;
	'shares.listActivities': FrameioShareActivityResponse;
	'shares.listAssets': FrameioShareAssetsResponse;
	'shares.listReviewers': FrameioShareReviewersResponse;
	'shares.removeAsset': FrameioRemoveAssetResponse;
	'shares.removeReviewers': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'shares.update': FrameioShareResponse;
	'users.me': FrameioProfileResponse;
	'versionStacks.copy': FrameioVersionStackCopyResponse;
	'versionStacks.create': FrameioVersionStackWithIncludesResponse;
	'versionStacks.get': FrameioVersionStackWithIncludesResponse;
	'versionStacks.list': FrameioVersionStacksWithIncludesResponse;
	'versionStacks.listChildren': FrameioVersionStackAssetsWithIncludesResponse;
	'versionStacks.move': FrameioVersionStackResponse;
	'versionStacks.reorder': FrameioVersionStackChildrenResponse;
	'webhookSubscriptions.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'webhookSubscriptions.get': FrameioWebhookWithIncludesResponse;
	'webhookSubscriptions.list': FrameioWebhooksWithIncludesResponse;
	'webhookSubscriptions.update': FrameioWebhookResponse;
	'workspaceGroupRoles.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'workspaceGroupRoles.update': FrameioUpdateWorkspaceRoleResponse;
	'workspaceUserRoles.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'workspaceUserRoles.list': FrameioWorkspaceUserRolesResponse;
	'workspaceUserRoles.update': FrameioUpdateWorkspaceRoleResponse;
	'workspaces.create': FrameioWorkspaceResponse;
	'workspaces.delete': {
		/** Frameio accepted the call; it answered with no body. */
		success: true;
	};
	'workspaces.get': FrameioWorkspaceWithIncludesResponse;
	'workspaces.list': FrameioWorkspacesWithIncludesResponse;
	'workspaces.update': FrameioWorkspaceResponse;
};
