// Generated from KoboToolbox's OpenAPI spec (https://kf.kobotoolbox.org/api/v2/schema/?format=json,
// fetched 2026-12-11); kobotoolbox-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type KoboToolboxJsonValue =
	| null
	| boolean
	| number
	| string
	| KoboToolboxJsonValue[]
	| { [key: string]: KoboToolboxJsonValue | undefined };

export const KOBOTOOLBOX_OPERATION_IDS = [
	'assets.create',
	'assets.delete',
	'assets.get',
	'assets.getContent',
	'assets.getCounts',
	'assets.list',
	'assets.listMinimal',
	'assets.update',
	'deployments.create',
	'deployments.get',
	'deployments.update',
	'exportSettings.delete',
	'exportSettings.get',
	'exportSettings.list',
	'exports.delete',
	'exports.get',
	'exports.list',
	'organizations.get',
	'organizations.list',
	'organizations.listAssets',
	'restServices.delete',
	'restServices.get',
	'restServices.list',
	'restServices.setActive',
	'submissions.delete',
	'submissions.duplicate',
	'submissions.get',
	'submissions.list',
	'validation.clear',
	'validation.get',
	'validation.update',
	'versions.get',
	'versions.list',
] as const;

export type KoboToolboxOperationId = (typeof KOBOTOOLBOX_OPERATION_IDS)[number];

export type KoboToolboxAsset = {
	url?: string | null;
	owner?: string | null;
	/** Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only. */
	owner__username?: string | null;
	parent?: string | null;
	settings?: {
		sector?: {
			label?: string | null;
			value?: string | null;
		} | null;
		country?: Array<{
			label?: string | null;
			value?: string | null;
		}> | null;
		description?: string | null;
		collects_pii?: {
			label?: string | null;
			value?: string | null;
		} | null;
		organization?: string | null;
		country_codes?: Array<string> | null;
		operational_purpose?: {
			label?: string | null;
			value?: string | null;
		} | null;
	} | null;
	asset_type?: KoboToolboxAssetTypeEnum | null;
	files?: Array<{
		uid?: string | null;
		url?: string | null;
		asset?: string | null;
		user?: string | null;
		user__username?: string | null;
		file_type?: string | null;
		description?: string | null;
		date_created?: string | null;
		content?: string | null;
		metadata?: Record<string, KoboToolboxJsonValue> | null;
	}> | null;
	summary?: {
		geo?: boolean | null;
		labels?: Array<string> | null;
		columns?: Array<string> | null;
		lock_all?: boolean | null;
		lock_any?: boolean | null;
		languages?: Array<string | null> | null;
		row_count?: number | null;
		name_quality?: {
			ok?: number | null;
			bad?: number | null;
			good?: number | null;
			total?: number | null;
			firsts?: {
				ok?: {
					name?: string | null;
					index?: number | null;
					label?: Array<string> | null;
				} | null;
				bad?: {
					name?: string | null;
					index?: number | null;
					label?: Array<string> | null;
				} | null;
			} | null;
		} | null;
		default_translation?: string | null;
		naming_conflicts?: Array<string> | null;
	} | null;
	date_created?: string | null;
	date_modified?: string | null;
	date_deployed?: string | null;
	version_id?: string | null;
	version__content_hash?: string | null;
	version_count?: number | null;
	has_deployment?: boolean | null;
	deployed_version_id?: string | null;
	deployed_versions?: {
		count?: number | null;
		next?: string | null;
		previous?: string | null;
		results?: Array<{
			uid?: string | null;
			url?: string | null;
			content_hash?: string | null;
			date_deployed?: string | null;
			date_modified?: string | null;
		}> | null;
	} | null;
	deployment__links?: Record<string, KoboToolboxJsonValue> | null;
	deployment__active?: boolean | null;
	deployment__data_download_links?: {
		csv_legacy?: string | null;
		csv?: string | null;
		geojson?: string | null;
		spss_labels?: string | null;
		xls_legacy?: string | null;
		xls?: string | null;
		zip_legacy?: string | null;
	} | null;
	deployment__submission_count?: number | null;
	deployment__last_submission_time?: string | null;
	deployment__encrypted?: boolean | null;
	deployment__uuid?: string | null;
	deployment_status?: KoboToolboxAssetDeploymentStatusEnum | null;
	report_styles?: {
		default?: {
			groupDataBy?: string | null;
			report_type?: string | null;
			report_colors?: Array<string> | null;
			translationIndex?: number | null;
			graphWidth?: number | null;
		} | null;
		specified?: Record<string, KoboToolboxJsonValue> | null;
		kuid_names?: Record<string, KoboToolboxJsonValue> | null;
	} | null;
	report_custom?: Record<string, KoboToolboxJsonValue> | null;
	advanced_features?: {
		transcript?: {
			values?: Array<string> | null;
			languages?: Array<string> | null;
		} | null;
		translation?: {
			values?: Array<string> | null;
			languages?: Array<string> | null;
		} | null;
		qual?: {
			qual_survey?: Array<{
				type?: string | null;
				labels?: {
					_default?: string | null;
				} | null;
				uuid?: string | null;
				options?: {
					deleted?: boolean | null;
				} | null;
				xpath?: string | null;
				scope?: string | null;
				choices?: Array<{
					labels?: {
						_default?: string | null;
					} | null;
					uuid?: string | null;
					options?: {
						deleted?: boolean | null;
					} | null;
				}> | null;
			}> | null;
		} | null;
		_version?: string | null;
	} | null;
	map_styles?: {
		colorSet?: string | null;
		querylimit?: string | null;
		selectedQuestion?: string | null;
	} | null;
	map_custom?: Record<string, KoboToolboxJsonValue> | null;
	content?: {
		schema?: string | null;
		survey?: Array<{
			$kuid?: string | null;
			type?: string | null;
			$xpath?: string | null;
			$autoname?: string | null;
			calculation?: string | null;
			label?: Array<string | null> | null;
			hint?: Array<string | null> | null;
			name?: string | null;
			required?: boolean | null;
			appearance?: string | null;
			parameters?: string | null;
			'kobo--matrix_list'?: string | null;
			'kobo--rank-constraint-message'?: string | null;
			'kobo--rank-items'?: string | null;
			'kobo--score-choices'?: string | null;
			'kobo--locking-profile'?: string | null;
			tags?: Array<string> | null;
			select_from_list_name?: string | null;
			'body::accept'?: string | null;
		}> | null;
		choices?: Array<{
			$autovalue?: string | null;
			$kuid?: string | null;
			label?: Array<string | null> | null;
			list_name?: string | null;
			name?: string | null;
			'media::image'?: Array<string> | null;
			$autoname?: string | null;
		}> | null;
		settings?: {
			name?: string | null;
			version?: string | null;
			id_string?: string | null;
			style?: string | null;
			form_id?: string | null;
			title?: string | null;
			'kobo--lock_all'?: boolean | null;
			'kobo--locking-profile'?: string | null;
			default_language?: string | null;
		} | null;
		translated?: Array<string> | null;
		translations?: Array<string | null> | null;
		translations_0?: string | null;
		'kobo--locking-profiles'?: Array<
			Record<string, KoboToolboxJsonValue>
		> | null;
	} | null;
	downloads?: Array<{
		format?: string | null;
		url?: string | null;
	}> | null;
	embeds?: Array<{
		format?: string | null;
		url?: string | null;
	}> | null;
	analysis_form_json?: {
		additional_fields?: Array<{
			language?: string | null;
			source?: string | null;
			type?: string | null;
			name?: string | null;
			dtpath?: string | null;
			label?: string | null;
			choices?: Array<{
				uuid?: string | null;
				labels?: {
					_default?: string | null;
				} | null;
			}> | null;
		}> | null;
	} | null;
	xform_link?: string | null;
	hooks_link?: string | null;
	tag_string?: string | null;
	uid?: string | null;
	kind?: string | null;
	xls_link?: string | null;
	name?: string | null;
	assignable_permissions?: Array<{
		url?: string | null;
		label?:
			| (
					| string
					| {
							default?: string | null;
							view_submissions?: string | null;
							change_submissions?: string | null;
							delete_submissions?: string | null;
							validate_submissions?: string | null;
					  }
			  )
			| null;
	}> | null;
	permissions?: Array<{
		url?: string | null;
		user?: string | null;
		permission?: string | null;
		partial_permissions?: Array<{
			url?: string | null;
			filters?: Array<Record<string, KoboToolboxJsonValue>> | null;
		}> | null;
		label?:
			| (
					| string
					| {
							default?: string | null;
							view_submissions?: string | null;
							change_submissions?: string | null;
							delete_submissions?: string | null;
							validate_submissions?: string | null;
					  }
			  )
			| null;
	}> | null;
	effective_permissions?: Array<{
		codename?: string | null;
	}> | null;
	exports?: string | null;
	export_settings?: Array<KoboToolboxAssetExportSettings> | null;
	data?: string | null;
	children?: {
		count?: number | null;
	} | null;
	subscribers_count?: number | null;
	status?: string | null;
	access_types?: Array<string> | null;
	data_sharing?: {
		enabled?: boolean | null;
		fields?: Array<string> | null;
	} | null;
	paired_data?: string | null;
	project_ownership?: Record<string, KoboToolboxJsonValue> | null;
	owner_label?: string | null;
	last_modified_by?: string | null;
	created_by?: string | null;
};

/** * `archived` - Archived * `deployed` - Deployed * `draft` - Draft * `-` - - */
export type KoboToolboxAssetDeploymentStatusEnum = string;

export type KoboToolboxAssetExportSettings = {
	uid?: string | null;
	url?: string | null;
	name?: string | null;
	date_modified?: string | null;
	export_settings?: Record<string, KoboToolboxJsonValue> | null;
};

export type KoboToolboxAssetListCount = {
	deployed_count?: number | null;
	archived_count?: number | null;
	draft_count?: number | null;
};

/** Lightweight serializer returning only uid, name and deployment_status. Used by the /api/v2/assets/minimal-list/ endpoint and its org/project-view variants. */
export type KoboToolboxAssetMinimalList = {
	uid?: string | null;
	name?: string | null;
	deployment_status?: KoboToolboxAssetDeploymentStatusEnum | null;
};

/** * `text` - text * `empty` - empty * `question` - question * `block` - block * `survey` - survey * `template` - template * `collection` - collection */
export type KoboToolboxAssetTypeEnum = string;

/** * `no_auth` - no_auth * `basic_auth` - basic_auth */
export type KoboToolboxAuthLevelEnum = string;

export type KoboToolboxContentResponse = {
	uid_asset?: string | null;
	kind?: string | null;
	uid?: string | null;
	data?: {
		survey?: Array<Record<string, KoboToolboxJsonValue>> | null;
		/** The spec says an object. The servers send a list with one object in it. */
		settings?:
			| Array<Record<string, KoboToolboxJsonValue>>
			| Record<string, KoboToolboxJsonValue>
			| null;
	} | null;
};

export type KoboToolboxDataResponse = {
	[question: string]: KoboToolboxJsonValue | undefined;
	_id?: number | null;
	'formhub/uuid'?: string | null;
	__version__?: string | null;
	'meta/instanceID'?: string | null;
	'meta/rootUuid'?: string | null;
	'meta/deprecatedID'?: string | null;
	'meta/formVersions'?: string | null;
	_xform_id_string?: string | null;
	_uuid?: string | null;
	_attachments?: Array<{
		mimetype?: string | null;
		media_file_basename?: string | null;
		filename?: string | null;
		uid?: string | null;
		question_xpath?: string | null;
		is_deleted?: boolean | null;
	}> | null;
	_status?: string | null;
	_submission_time?: string | null;
	_validation_status?:
		| (KoboToolboxDataValidationStatus | Record<string, KoboToolboxJsonValue>)
		| null;
};

export type KoboToolboxDataValidationStatus = {
	timestamp?: number | null;
	uid?: KoboToolboxDataValidationStatusUidEnum | null;
	by_whom?: string | null;
	label?: KoboToolboxDataValidationStatusLabelEnum | null;
};

export type KoboToolboxDataValidationStatusLabelEnum = string;

export type KoboToolboxDataValidationStatusUidEnum = string;

export type KoboToolboxDataValidationStatusUpdateResponse = {
	timestamp?: string | number | null;
	uid?: string | null;
	by_whom?: string | null;
	label?: string | null;
};

export type KoboToolboxDeploymentResponse = {
	backend?: string | null;
	active?: boolean | null;
	version_id?: string | null;
	asset?: KoboToolboxAsset | null;
};

export type KoboToolboxExportResponse = {
	url?: string | null;
	status?: string | null;
	message?: Record<string, KoboToolboxJsonValue> | null;
	uid?: string | null;
	date_created?: string | null;
	last_submission_time?: string | null;
	result?: string | null;
	data?: {
		lang?: string | null;
		name?: string | null;
		type?: string | null;
		fields?: Array<string> | null;
		source?: string | null;
		group_sep?: string | null;
		multiple_select?: string | null;
		include_media_url?: boolean | null;
		hierarchy_in_labels?: boolean | null;
		processing_time_seconds?: number | null;
		fields_from_all_versions?: boolean | null;
	} | null;
};

export type KoboToolboxExportSettingResponse = {
	uid?: string | null;
	url?: string | null;
	name?: string | null;
	date_modified?: string | null;
	export_settings?: {
		lang?: string | null;
		type?: string | null;
		fields?: Array<string> | null;
		group_sep?: string | null;
		multiple_select?: string | null;
		include_media_url?: boolean | null;
		xls_types_as_text?: boolean | null;
		hierarchy_in_labels?: boolean | null;
		fields_from_all_versions?: boolean | null;
	} | null;
};

/** * `xml` - xml * `json` - json */
export type KoboToolboxExportTypeEnum = string;

export type KoboToolboxHook = {
	active?: boolean | null;
	asset?: number | null;
	auth_level?: KoboToolboxAuthLevelEnum | null;
	date_modified?: string | null;
	email_notification?: boolean | null;
	export_type?: KoboToolboxExportTypeEnum | null;
	failed_count?: number | null;
	logs_url?: string | null;
	name?: string | null;
	pending_count?: number | null;
	subset_fields?: Array<string> | null;
	success_count?: number | null;
	uid?: string | null;
	url?: string | null;
};

/** * `admin` - admin * `member` - member * `owner` - owner */
export type KoboToolboxMemberRoleEnum = string;

export type KoboToolboxOrganizationResponse = {
	id?: string | null;
	url?: string | null;
	name?: string | null;
	website?: string | null;
	organization_type?: KoboToolboxOrganizationTypeEnum | null;
	created?: string | null;
	modified?: string | null;
	is_owner?: boolean | null;
	is_mmo?: boolean | null;
	request_user_role?: KoboToolboxMemberRoleEnum | null;
	members?: string | null;
	assets?: string | null;
	service_usage?: string | null;
	asset_usage?: string | null;
};

/** * `non-profit` - Non-profit organization * `government` - Government institution * `educational` - Educational organization * `commercial` - A commercial/for-profit company * `none` - I am not associated with any organization */
export type KoboToolboxOrganizationTypeEnum = string;

export type KoboToolboxPaginatedAssetList = {
	count?: number | 'many' | 'unknown' | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<KoboToolboxAsset> | null;
};

export type KoboToolboxPaginatedAssetMinimalListList = {
	next?: string | null;
	previous?: string | null;
	results?: Array<KoboToolboxAssetMinimalList> | null;
};

export type KoboToolboxPaginatedDataResponseList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<KoboToolboxDataResponse> | null;
};

export type KoboToolboxPaginatedExportResponseList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<KoboToolboxExportResponse> | null;
};

export type KoboToolboxPaginatedExportSettingResponseList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<KoboToolboxExportSettingResponse> | null;
};

export type KoboToolboxPaginatedHookList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<KoboToolboxHook> | null;
};

export type KoboToolboxPaginatedOrganizationResponseList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<KoboToolboxOrganizationResponse> | null;
};

export type KoboToolboxPaginatedVersionListResponseList = {
	count?: number | null;
	next?: string | null;
	previous?: string | null;
	results?: Array<KoboToolboxVersionListResponse> | null;
};

export type KoboToolboxVersionListResponse = {
	uid?: string | null;
	url?: string | null;
	content_hash?: string | null;
	date_deployed?: (string | boolean) | null;
	date_modified?: string | null;
	version_number?: string | null;
};

export type KoboToolboxVersionRetrieveResponse = {
	uid?: string | null;
	url?: string | null;
	content_hash?: string | null;
	date_deployed?: (string | boolean) | null;
	date_modified?: string | null;
	version_number?: string | null;
	content?: {
		schema?: string | null;
		survey?: Array<{
			hint?: Array<string> | null;
			type?: string | null;
			$kuid?: string | null;
			label?: Array<string> | null;
			$xpath?: string | null;
			required?: boolean | null;
			$autoname?: string | null;
		}> | null;
		settings?: {
			default_language?: string | null;
		} | null;
		translated?: Array<string> | null;
		translation?: Array<string> | null;
	} | null;
};

export type KoboToolboxOperationInputs = {
	'assets.create': {
		name: string;
		asset_type: string;
		settings?: {
			description?: string;
			sector?: string;
			country?: string;
			'share-metadata'?: boolean;
		};
		clone_from?: string;
	};
	'assets.delete': {
		uid_asset: string;
	};
	'assets.get': {
		uid_asset: string;
	};
	'assets.getContent': {
		uid_asset: string;
	};
	'assets.getCounts': Record<string, never>;
	'assets.list': {
		/** When `true`, only return the requesting user's own permission assignments. When `false` (default), return all visible assignments. */
		current_user_permissions_only?: boolean;
		/** Number of results to return per page. Use with `start`. */
		limit?: number;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** Filter the results with search query */
		q?: string;
		/** The initial index from which to return the results. Use with `limit`. */
		start?: number;
	};
	'assets.listMinimal': {
		/** Number of results to return per page. */
		limit?: number;
		/** Filter the results with search query */
		q?: string;
		/** The initial index from which to return the results. */
		start?: number;
	};
	'assets.update': {
		uid_asset: string;
		name?: string;
		/** A JSON string containing KoboToolbox form content. */
		content?: string;
	};
	'deployments.create': {
		uid_asset: string;
		active: boolean;
	};
	'deployments.get': {
		uid_asset: string;
	};
	'deployments.update': {
		uid_asset: string;
		active?: boolean;
		version_id?: string;
	};
	'exportSettings.delete': {
		/** UID of the parent asset */
		uid_asset: string;
		/** UID of the export-settings */
		uid_export_setting: string;
	};
	'exportSettings.get': {
		/** UID of the parent asset */
		uid_asset: string;
		/** UID of the export-settings */
		uid_export_setting: string;
	};
	'exportSettings.list': {
		/** Number of results to return per page. Use with `start`. */
		limit?: number;
		/** The initial index from which to return the results. Use with `limit`. */
		start?: number;
		/** UID of the parent asset */
		uid_asset: string;
	};
	'exports.delete': {
		/** UID of the parent asset */
		uid_asset: string;
		/** UID of the export task */
		uid_export: string;
	};
	'exports.get': {
		/** UID of the parent asset */
		uid_asset: string;
		/** UID of the export task */
		uid_export: string;
	};
	'exports.list': {
		/** Number of results to return per page. Use with `start`. */
		limit?: number;
		/** Which field to use when ordering the results. */
		ordering?: string;
		/** The initial index from which to return the results. Use with `limit`. */
		start?: number;
		/** UID of the parent asset */
		uid_asset: string;
	};
	'organizations.get': {
		/** A unique value identifying this organization. */
		uid_organization: string;
	};
	'organizations.list': {
		/** Number of results to return per page. Use with `start`. */
		limit?: number;
		/** The initial index from which to return the results. Use with `limit`. */
		start?: number;
	};
	'organizations.listAssets': {
		start?: number;
		limit?: number;
		/** A unique value identifying this organization. */
		uid_organization: string;
	};
	'restServices.delete': {
		/** UID of the parent assets */
		uid_asset: string;
		/** UID of the hook */
		uid_hook: string;
	};
	'restServices.get': {
		/** UID of the parent assets */
		uid_asset: string;
		/** UID of the hook */
		uid_hook: string;
	};
	'restServices.list': {
		/** Number of results to return per page. Use with `start`. */
		limit?: number;
		/** The initial index from which to return the results. Use with `limit`. */
		start?: number;
		/** UID of the parent assets */
		uid_asset: string;
	};
	'restServices.setActive': {
		/** UID of the parent assets */
		uid_asset: string;
		/** UID of the hook */
		uid_hook: string;
		active: boolean;
	};
	'submissions.delete': {
		/** Integer ID (PK) or rootUuid */
		id: string | number;
		/** UID of the parent asset */
		uid_asset: string;
	};
	'submissions.duplicate': {
		/** Integer ID (PK) or rootUuid */
		id: string | number;
		/** UID of the parent asset */
		uid_asset: string;
	};
	'submissions.get': {
		/** Integer ID (PK) or rootUuid */
		id: string | number;
		/** UID of the parent asset */
		uid_asset: string;
	};
	'submissions.list': {
		/** Include only given list of fields in results */
		fields?: string;
		/** Number of results to return per page. Use with `start`. */
		limit?: number;
		/** Filter the results with search query */
		query?: string;
		/** Sort the results by a field, e.g. {"_id":-1} */
		sort?: string;
		/** The initial index from which to return the results. Use with `limit`. */
		start?: number;
		/** UID of the parent asset */
		uid_asset: string;
	};
	'validation.clear': {
		/** Integer ID (PK) or rootUuid */
		id: string | number;
		/** UID of the parent asset */
		uid_asset: string;
	};
	'validation.get': {
		/** Integer ID (PK) or rootUuid */
		id: string | number;
		/** UID of the parent asset */
		uid_asset: string;
	};
	'validation.update': {
		/** Integer ID (PK) or rootUuid */
		id: string | number;
		/** UID of the parent asset */
		uid_asset: string;
		'validation_status.uid':
			| 'validation_status_approved'
			| 'validation_status_not_approved'
			| 'validation_status_on_hold';
	};
	'versions.get': {
		/** UID of the parent asset */
		uid_asset: string;
		uid_version: string;
	};
	'versions.list': {
		/** Number of results to return per page. Use with `start`. */
		limit?: number;
		/** The initial index from which to return the results. Use with `limit`. */
		start?: number;
		/** UID of the parent asset */
		uid_asset: string;
	};
};

type DocumentedOutputs = {
	'assets.create': KoboToolboxAsset;
	'assets.delete': {
		/** KoboToolbox accepted the call; it answered with no body. */
		success: true;
	};
	'assets.get': KoboToolboxAsset;
	'assets.getContent': KoboToolboxContentResponse;
	'assets.getCounts': KoboToolboxAssetListCount;
	'assets.list': KoboToolboxPaginatedAssetList;
	'assets.listMinimal': KoboToolboxPaginatedAssetMinimalListList;
	'assets.update': KoboToolboxAsset;
	'deployments.create': KoboToolboxDeploymentResponse;
	'deployments.get': KoboToolboxDeploymentResponse;
	'deployments.update': KoboToolboxDeploymentResponse;
	'exportSettings.delete': {
		/** KoboToolbox accepted the call; it answered with no body. */
		success: true;
	};
	'exportSettings.get': KoboToolboxExportSettingResponse;
	'exportSettings.list': KoboToolboxPaginatedExportSettingResponseList;
	'exports.delete': {
		/** KoboToolbox accepted the call; it answered with no body. */
		success: true;
	};
	'exports.get': KoboToolboxExportResponse;
	'exports.list': KoboToolboxPaginatedExportResponseList;
	'organizations.get': KoboToolboxOrganizationResponse;
	'organizations.list': KoboToolboxPaginatedOrganizationResponseList;
	'organizations.listAssets': KoboToolboxPaginatedAssetList;
	'restServices.delete': {
		/** KoboToolbox accepted the call; it answered with no body. */
		success: true;
	};
	'restServices.get': KoboToolboxHook;
	'restServices.list': KoboToolboxPaginatedHookList;
	'restServices.setActive': KoboToolboxHook;
	'submissions.delete': {
		/** KoboToolbox accepted the call; it answered with no body. */
		success: true;
	};
	'submissions.duplicate': KoboToolboxDataResponse;
	'submissions.get': KoboToolboxDataResponse;
	'submissions.list': KoboToolboxPaginatedDataResponseList;
	'validation.clear': {
		/** KoboToolbox accepted the call; it answered with no body. */
		success: true;
	};
	'validation.get': KoboToolboxDataValidationStatusUpdateResponse;
	'validation.update': KoboToolboxDataValidationStatusUpdateResponse;
	'versions.get': KoboToolboxVersionRetrieveResponse;
	'versions.list': KoboToolboxPaginatedVersionListResponseList;
};

export type KoboToolboxAcknowledgement = {
	ok: true;
	status: number;
	response?: KoboToolboxJsonValue;
	responseVerified?: false;
};

export type KoboToolboxOperationOutputs = {
	[Id in KoboToolboxOperationId]:
		| DocumentedOutputs[Id]
		| KoboToolboxAcknowledgement;
};
