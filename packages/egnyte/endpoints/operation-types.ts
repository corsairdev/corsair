// Generated from Egnyte's OpenAPI spec (https://developers.egnyte.com/integration/api/openapi/json,
// fetched 2026-12-08); egnyte-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type EgnyteJsonValue =
	| null
	| boolean
	| number
	| string
	| EgnyteJsonValue[]
	| { [key: string]: EgnyteJsonValue | undefined };

export const EGNYTE_OPERATION_IDS = [
	'ai.agentsAsk.create',
	'ai.agentsAsk.getStatus',
	'ai.agentsList.list',
	'ai.assistant.getStatus',
	'ai.assistantAsk.create',
	'ai.documentAsk.create',
	'ai.documentSummary.create',
	'audit.etmf.create',
	'audit.files.create',
	'audit.get',
	'audit.groups.create',
	'audit.jobs.get',
	'audit.logins.create',
	'audit.permissions.create',
	'audit.qualityDocs.create',
	'audit.qualityDocsCategories.create',
	'audit.qualityDocsCourses.create',
	'audit.snapshotRestore.create',
	'audit.stream',
	'audit.streamFiltered',
	'audit.uploadRequests.create',
	'audit.users.create',
	'audit.workflowTemplates.create',
	'audit.workflows.create',
	'audit.workgroupSettings.create',
	'bookmarks.create',
	'bookmarks.delete',
	'bookmarks.get',
	'bookmarks.list',
	'controlledDocs.assignments.import',
	'controlledDocs.documents.import',
	'documentPortal.settings.get',
	'documentPortal.workspaces.create',
	'documentPortal.workspaces.list',
	'egnyteSign.signatureRequests.cancel',
	'egnyteSign.signatureRequests.create',
	'egnyteSign.signatureRequestsMyRequests.list',
	'egnyteSign.signatureRequestsSentRequests.list',
	'egnyteSign.templates.get',
	'egnyteSign.templates.list',
	'etmf.studies.list',
	'etmf.studiesArtifacts.list',
	'etmf.studiesDocuments.create',
	'etmf.studiesDocumentsListing.create',
	'etmf.studiesFilingLevels.list',
	'events.cursor.get',
	'events.list',
	'events.listWithDetails',
	'files.delete',
	'files.deleteById',
	'files.download',
	'files.downloadById',
	'files.get',
	'files.getById',
	'files.getFolderStats',
	'files.perform',
	'files.performById',
	'files.updateOptions',
	'files.upload',
	'files.uploadChunk',
	'files.uploadChunkById',
	'fs.create',
	'fs.get',
	'fs.idsFileProperties.get',
	'fs.idsFileProperties.replace',
	'fs.idsFolderProperties.get',
	'fs.idsFolderProperties.replace',
	'fs.trash.create',
	'fs.trash.list',
	'fs.trashTotalcount.get',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.replace',
	'groups.update',
	'hybridSearch.create',
	'insights.files.list',
	'links.create',
	'links.createWithDetails',
	'links.delete',
	'links.get',
	'links.getDetails',
	'links.list',
	'links.listIds',
	'notes.create',
	'notes.deleteByNoteId',
	'notes.deleteByUUID',
	'notes.getByNoteId',
	'notes.getByUUID',
	'notes.list',
	'perms.create',
	'perms.get',
	'perms.user.get',
	'procore.companyProjects.list',
	'procore.sync.create',
	'procore.sync.delete',
	'procore.sync.get',
	'procore.sync.list',
	'procore.sync.update',
	'projectFolders.create',
	'projectFolders.get',
	'projectFolders.list',
	'properties.namespace.create',
	'properties.namespace.delete',
	'properties.namespace.get',
	'properties.namespace.list',
	'properties.namespace.update',
	'properties.namespaceKeys.create',
	'properties.namespaceKeys.delete',
	'properties.namespaceKeys.update',
	'properties.namespaceKeysData.update',
	'properties.namespaceKeysData.updateMany',
	'properties.projectTagCustomFields.create',
	'properties.projectTagCustomFields.delete',
	'properties.projectTagCustomFields.list',
	'properties.projectTagCustomFields.update',
	'properties.projectTagCustomFieldsData.update',
	'scim.groups.create',
	'scim.groups.get',
	'scim.groups.replace',
	'scim.groups.update',
	'scim.users.create',
	'scim.users.get',
	'scim.users.replace',
	'scim.users.update',
	'search.list',
	'search.query',
	'search.queryBasic',
	'sfdc.foldermap.get',
	'uploadRequests.create',
	'uploadRequests.templates.list',
	'users.create',
	'users.delete',
	'users.get',
	'users.getCurrent',
	'users.list',
	'users.update',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.getStatus',
	'webhooks.list',
	'webhooks.replace',
	'webhooks.setStatus',
	'workflows.cancel',
	'workflows.create',
	'workflows.get',
	'workflows.list',
	'workflows.tasks.list',
	'workflows.tasksCompletionSignal.create',
] as const;

export type EgnyteOperationId = (typeof EGNYTE_OPERATION_IDS)[number];

/** An assignee for the upload request. Provide either `userId` for an internal user or `externalEmail` for an external user. These fields are mutually exclusive — do not provide both in the same object. */
export type EgnyteAssigneeInput =
	| {
			/** User ID of an internal Egnyte user. */
			userId: number;
	  }
	| {
			/** Email address of an external user. */
			externalEmail: string;
	  };

export type EgnyteKeyCreateDefinitionInput = {
	type:
		| 'integer'
		| 'string'
		| 'decimal'
		| 'date'
		| 'enum'
		| 'labels'
		| 'multi_value_enum';
	displayName?: string;
	priority?: number;
	/** Tooltip description for the field. Must be between 20 and 200 characters. */
	helpText: string;
	/** Enumerated values (required for enum and multi_value_enum; optional for labels). */
	data?: Array<string>;
	/** Only applies to `date`-type keys. When `true`, values must be UTC midnight milliseconds (divisible by 86400000) and are displayed without timezone adjustment. Defaults to `false` (timezone-dependent) when omitted. Set to `true` to opt in to timezone-independent behavior. Once set to `true`,… */
	timezoneIndependent?: boolean;
};

/** The permission level assigned to a user or group. */
export type EgnytePermissionLevelInput =
	| 'None'
	| 'Nav'
	| 'Viewer Only'
	| 'Viewer'
	| 'Editor'
	| 'Full'
	| 'Owner';

export type EgnyteQualityDocsCategoryFilterInput = {
	/** Category ID. */
	id?: string;
	/** Optional subcategory IDs to filter by. */
	subcategoryIds?: Array<string>;
};

export type EgnyteTemplateVariableInput = {
	/** Variable name as defined in the permission template */
	name?: string;
	/** Array of user IDs to assign to this variable */
	value?: Array<number>;
};

export type EgnytePortalProdPatchMetadataKeyDataV1RequestInput = Array<string>;

/** Array of predefined values to delete from the custom field. */
export type EgnytePortalProdPatchProjectCustomFieldDataV1RequestInput =
	Array<string>;

export type EgnyteAddDocumentResponse = {
	/** System ID of the newly created document */
	id?: string | null;
	file?: {
		/** File group ID */
		groupId?: string | null;
		/** File entry ID */
		entryId?: string | null;
		/** Full path to the file in the eTMF structure */
		path?: string | null;
	} | null;
};

export type EgnyteAgent = {
	/** Unique identifier for the agent. */
	agentId?: string | null;
	/** Agent name. */
	name?: string | null;
	/** Description of the agent's functionality. */
	description?: string | null;
	/** Current status of the agent. */
	status?: string | null;
	/** Agent sub-type (e.g. TRANSLATION_AGENT, USER_DEFINED). */
	subType?: string | null;
	/** Agent category. */
	category?: string | null;
	/** Core instructions provided to the agent. */
	instruction?: string | null;
	/** Display name of the user who created the agent. */
	createdBy?: string | null;
};

export type EgnyteAgentStatusResponse = {
	/** Execution status. */
	status?: string | null;
	/** The agent's answer. Present only when status is COMPLETED. */
	responseText?: string | null;
	/** References used to generate the answer. Present only when status is COMPLETED. */
	citations?: Array<EgnyteCitation> | null;
	/** ISO 8601 timestamp of the last status update. */
	lastUpdated?: string | null;
};

export type EgnyteAgreement = {
	agreement_id?: string | null;
	agreement_name?: string | null;
	target_location?: string | null;
	status?: string | null;
	participants?: Array<EgnyteAgreementParticipant> | null;
	documents?: Array<EgnyteAgreementDocument> | null;
};

export type EgnyteAgreementDocument = {
	document_id?: string | null;
	entry_id?: string | null;
	document_order?: number | null;
};

export type EgnyteAgreementParticipant = {
	participant_id?: string | null;
	link_id?: string | null;
	role?: string | null;
	status?: string | null;
	order?: number | null;
	color_code?: string | null;
	expires_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	is_internal?: boolean | null;
};

export type EgnyteArtifact = {
	/** Reference model artifact identifier */
	referenceModelArtifactId?: string | null;
	/** Artifact number (e.g. 01.01.01) */
	number?: string | null;
	/** Artifact name */
	name?: string | null;
	/** Whether the artifact is unblinded */
	isUnblinded?: boolean | null;
	/** Associated milestone number */
	milestoneNumber?: number | null;
};

export type EgnyteArtifactsResponse = {
	artifacts?: Array<EgnyteArtifact> | null;
	milestones?: Array<EgnyteMilestone> | null;
};

export type EgnyteAskDocumentResponse = {
	response?: {
		text?: string | null;
	} | null;
	citations?: Array<EgnyteCitationObject> | null;
};

export type EgnyteAskResponse = {
	/** Unique identifier for this execution request. Use to poll status. */
	requestId?: string | null;
	/** Unique identifier for the conversation thread. */
	conversationId?: string | null;
};

/** Async response from POST /v1/ai/assistant/ask. Use executionId to poll for the result. */
export type EgnyteAssistantAskResponse = {
	/** Unique identifier for this conversation */
	conversationId?: string | null;
	/** Use this to poll GET /v1/ai/assistant/{executionId}/status */
	executionId?: string | null;
	/** Initial execution status (e.g. IN_PROGRESS) */
	executionStatus?: string | null;
	truncated?: boolean | null;
	actions?: Array<Record<string, EgnyteJsonValue>> | null;
};

export type EgnyteAssistantCitationChunk = {
	chunkId?: string | null;
	sourceText?: string | null;
};

export type EgnyteAssistantCitationObject = {
	filename?: string | null;
	entryId?: string | null;
	objectId?: string | null;
	previewUrl?: string | null;
	chunks?: Array<EgnyteAssistantCitationChunk> | null;
};

/** Response from GET /v1/ai/assistant/{executionId}/status. Poll until status is no longer IN_PROGRESS. */
export type EgnyteAssistantStatusResponse = {
	/** Possible values: IN_PROGRESS, COMPLETED, FAILED, AWAITING_USER_CONFIRMATION */
	status?: string | null;
	/** The AI-generated answer. Populated when status is COMPLETED */
	responseText?: string | null;
	thoughts?: Array<string> | null;
	citations?: Array<EgnyteAssistantCitationObject> | null;
	actions?: Array<Record<string, EgnyteJsonValue>> | null;
	intent?: string | null;
	/** Unix epoch milliseconds */
	lastUpdated?: number | null;
	numToolCalls?: number | null;
	pendingActions?: Array<EgnytePendingAction> | null;
	toolCalls?: { [key: string]: EgnyteToolCall } | null;
};

export type EgnyteAuditJobResponse = {
	/** Job ID for tracking report generation status. */
	id?: string | null;
};

export type EgnyteAuditJobStatusResponse = {
	/** Current job status. */
	status?: string | null;
};

export type EgnyteAuditReportResponse = {
	/** Array of audit event objects. */
	events?: Array<Record<string, EgnyteJsonValue>> | null;
	/** Total number of events in the report. */
	totalCount?: number | null;
};

export type EgnyteAuditStreamResponse = {
	/** Cursor to use in the next request to retrieve subsequent events. */
	nextCursor?: string | null;
	/** Array of audit event objects. May contain 0 to 5,000 events. */
	events?: Array<Record<string, EgnyteJsonValue>> | null;
	/** true if more events are available; false if all events up to current time have been retrieved. */
	moreEvents?: boolean | null;
};

export type EgnyteBookmarkListResponse = {
	offset?: number | null;
	count?: number | null;
	bookmarks?: Array<EgnyteBookmarkObject> | null;
};

export type EgnyteBookmarkObject = {
	/** Bookmark identifier */
	id?: number | null;
	/** Path to the bookmarked folder */
	path?: string | null;
	/** UUID of the bookmarked folder */
	folder_id?: string | null;
	/** ISO-8601 timestamp of bookmark creation */
	creation_date?: string | null;
};

export type EgnyteChangePermissionEvent = {
	/** Array of permission change objects. */
	changedPermissions?: Array<EgnyteChangedPermission> | null;
};

export type EgnyteChangedPermission = {
	/** Type of change. */
	action?: string | null;
	entry?: EgnytePermissionEntry | null;
};

export type EgnyteCitation = {
	/** URL of the referenced source. */
	previewUrl?: string | null;
	/** Source type (e.g. WEB_SEARCH). */
	type?: string | null;
};

export type EgnyteCitationChunk = {
	chunkId?: string | null;
	text?: string | null;
};

export type EgnyteCitationObject = {
	filename?: string | null;
	entryId?: string | null;
	chunkId?: string | null;
	text?: string | null;
	chunks?: Array<EgnyteCitationChunk> | null;
};

export type EgnyteCountry = {
	/** System ID of the country filing level */
	systemId?: string | null;
	/** ISO country code */
	code?: string | null;
	/** Country status */
	status?: string | null;
	sites?: Array<EgnyteSite> | null;
};

export type EgnyteCreateLinkResponse = {
	links?: Array<{
		id?: string | null;
		url?: string | null;
		recipients?: Array<string> | null;
	}> | null;
	path?: string | null;
	type?: string | null;
	accessibility?: string | null;
	notify?: boolean | null;
	link_to_current?: boolean | null;
	creation_date?: string | null;
	created_by?: string | null;
	expiry_date?: string | null;
	expiry_clicks?: number | null;
};

export type EgnyteCreateUploadRequestResponse = {
	/** Unique identifier for the newly created upload request. */
	id?: string | null;
};

export type EgnyteCreateWorkspaceResponse = {
	/** Unique identifier (UUID) of the newly created workspace */
	id?: string | null;
};

export type EgnyteCursorResponse = {
	/** The most recent event ID available; use this as your starting cursor. */
	latest_event_id?: number | null;
	/** The oldest event ID still available in the stream. */
	oldest_event_id?: number | null;
	/** ISO-8601 formatted timestamp of the latest event. */
	timestamp?: string | null;
};

export type EgnyteCustomFieldDefinition = {
	/** Unique internal identifier for the field (auto-derived from displayName). */
	name?: string | null;
	/** User-friendly display name. */
	displayName?: string | null;
	/** Field data type. `enum` = dropdown with single select; `multi_value_enum` = dropdown with multi select; `labels` = multi-value free-text field. */
	type?: string | null;
	/** Predefined values for `enum`, `labels`, and `multi_value_enum` types. */
	data?: Array<string> | null;
	/** Help text shown alongside the field. */
	helpText?: string | null;
	/** Display order (lower values appear first). */
	priority?: number | null;
	/** Custom field creation timestamp (ISO 8601). */
	createdAt?: string | null;
	/** Custom field last updated timestamp (ISO 8601). */
	updatedAt?: string | null;
	/** Only present on `date`-type fields. When `true`, values must be UTC midnight milliseconds (divisible by 86400000) and are displayed without timezone adjustment. */
	timezoneIndependent?: boolean | null;
};

export type EgnyteCustomFieldsListResponse = {
	/** Dictionary of custom field definitions, keyed by field name. */
	keys?: { [key: string]: EgnyteCustomFieldDefinition } | null;
};

export type EgnyteDeleteResponse = {
	/** Path of the parent folder of the deleted item. */
	parent_folder_path?: string | null;
};

export type EgnyteDocument = {
	studyId?: string | null;
	id?: string | null;
	artifact?: EgnyteDocumentArtifact | null;
	milestone?: EgnyteDocumentMilestone | null;
	filingLevel?: EgnyteDocumentFilingLevel | null;
	file?: EgnyteDocumentFile | null;
	qualityControl?: EgnyteQualityControl | null;
};

export type EgnyteDocumentArtifact = {
	artifactNumber?: string | null;
	artifactName?: string | null;
	sectionNumber?: string | null;
	sectionName?: string | null;
	zoneNumber?: string | null;
	zone?: string | null;
	referenceModelArtifactId?: string | null;
	isUnblinded?: boolean | null;
};

export type EgnyteDocumentFile = {
	name?: string | null;
	entryId?: string | null;
	groupId?: string | null;
};

export type EgnyteDocumentFilingLevel = {
	type?: string | null;
};

export type EgnyteDocumentMilestone = {
	name?: string | null;
	number?: number | null;
	id?: string | null;
};

export type EgnyteDocumentsListResponse = {
	documents?: Array<EgnyteDocument> | null;
	/** Current offset value */
	offset?: number | null;
	/** Whether more results are available */
	hasMore?: boolean | null;
};

export type EgnyteEvent = {
	/** Unique event identifier. */
	id?: number | null;
	/** ISO-8601 formatted timestamp when the event was recorded. */
	timestamp?: string | null;
	/** Source of the event. */
	action_source?: string | null;
	/** Numeric ID of the user who performed the action. */
	actor?: number | null;
	/** Event type. */
	type?: string | null;
	/** Action performed. Rename is represented as `move`. */
	action?: string | null;
	/** Optional URI to the affected resource. Present for `file_system` events (except `delete`) linking to the file metadata endpoint, and for `note` `create` events linking to the annotation endpoint. Null or absent otherwise. */
	object_detail?: string | null;
	/** Additional data specific to the event type and action. */
	data?:
		| (
				| EgnyteFileSystemEventData
				| EgnyteNoteEventData
				| EgnytePermissionChangeData
		  )
		| null;
	/** Additional permission-change metadata. Present only on `permission_change` events (v2 only). */
	eventTypeSpecificAttributes?: EgnytePermissionChangeAttributes | null;
};

export type EgnyteEventListResponse = {
	/** Latest event ID in this response; use as cursor for next poll. */
	latest_id?: number | null;
	/** Oldest event ID in this response. */
	oldest_id?: number | null;
	/** Number of events returned. */
	count?: number | null;
	events?: Array<EgnyteEvent> | null;
};

export type EgnyteFileEntry = {
	name?: string | null;
	path?: string | null;
	size?: number | null;
	entry_id?: string | null;
	group_id?: string | null;
	is_folder?: boolean | null;
	lastModified?: number | null;
	uploaded?: number | null;
	checksum?: string | null;
	num_versions?: number | null;
};

/** Data fields for file_system events. */
export type EgnyteFileSystemEventData = {
	/** Destination path for move/copy operations. */
	target_path?: string | null;
	/** Unique identifier of the file version at the target path. */
	target_id?: string | null;
	/** Unique identifier of the file at the target path. */
	target_group_id?: string | null;
	/** Original path for move/copy operations. */
	source_path?: string | null;
	/** Unique identifier of the file version at the source path. */
	source_id?: string | null;
	/** Unique identifier of the file at the source path. */
	source_group_id?: string | null;
	/** `true` if the object is a folder, `false` if it is a file. */
	is_folder?: boolean | null;
};

export type EgnyteFilingLevelsResponse = {
	trial?: EgnyteTrial | null;
};

export type EgnyteFolderEntry = {
	name?: string | null;
	path?: string | null;
	folder_id?: string | null;
	parent_id?: string | null;
	is_folder?: boolean | null;
	lastModified?: number | null;
	uploaded?: number | null;
};

export type EgnyteFolderStatsResponse = {
	/** Total size of all file versions in bytes. */
	allVersionsSize?: number | null;
	/** Total size of all current file versions in bytes. */
	allFilesSize?: number | null;
	/** Total number of files. */
	filesCount?: number | null;
	/** Total number of file versions. */
	fileVersionsCount?: number | null;
	/** Total number of subfolders. */
	foldersCount?: number | null;
	/** Total size of all file versions in kilobytes. */
	allVersionsSizeInKB?: number | null;
	/** Total size of all current file versions in kilobytes. */
	allFilesSizeInKB?: number | null;
};

export type EgnyteFsMetadataResponse = {
	name?: string | null;
	path?: string | null;
	is_folder?: boolean | null;
	folder_id?: string | null;
	parent_id?: string | null;
	count?: number | null;
	offset?: number | null;
	total_count?: number | null;
	folders?: Array<EgnyteFolderEntry> | null;
	files?: Array<EgnyteFileEntry> | null;
	size?: number | null;
	entry_id?: string | null;
	group_id?: string | null;
	lastModified?: number | null;
	uploaded?: number | null;
	checksum?: string | null;
	num_versions?: number | null;
};

export type EgnyteGroup = {
	id?: string | null;
	displayName?: string | null;
	members?: Array<{
		value?: string | null;
		display?: string | null;
		username?: string | null;
	}> | null;
};

export type EgnyteGroupListResponse = {
	totalResults?: number | null;
	itemsPerPage?: number | null;
	startIndex?: number | null;
	resources?: Array<EgnyteGroupResource> | null;
};

export type EgnyteGroupMember = {
	/** User ID */
	value?: string | null;
	/** Username */
	display?: string | null;
};

export type EgnyteGroupRef = {
	displayName?: string | null;
	value?: string | null;
};

export type EgnyteGroupResource = {
	/** Unique group identifier (UUID) */
	id?: string | null;
	/** Display name of the group */
	displayName?: string | null;
	members?: Array<EgnyteGroupMember> | null;
};

export type EgnyteHybridSearchChunk = {
	chunkId?: string | null;
	score?: number | null;
	text?: string | null;
};

export type EgnyteHybridSearchResponse = {
	results?: Array<EgnyteHybridSearchResult> | null;
	totalElements?: number | null;
	totalPages?: number | null;
	number?: number | null;
	size?: number | null;
	first?: boolean | null;
	last?: boolean | null;
};

export type EgnyteHybridSearchResult = {
	filename?: string | null;
	entryId?: string | null;
	objectId?: string | null;
	chunks?: Array<EgnyteHybridSearchChunk> | null;
};

export type EgnyteImportResponse = {
	/** Internal identifier for the created resource */
	id?: string | null;
};

export type EgnyteKeyDefinition = {
	type?: string | null;
	displayName?: string | null;
	priority?: number | null;
	/** Tooltip description for the field. */
	helpText?: string | null;
	/** Enumerated values (required for enum and multi_value_enum; optional for labels). */
	data?: Array<string> | null;
};

export type EgnyteLinkListV1Response = {
	/** Array of link IDs visible to the user */
	ids?: Array<string> | null;
	/** 0-based index of the first record returned */
	offset?: number | null;
	/** Number of items returned */
	count?: number | null;
	/** Total number of links visible to the user */
	total_count?: number | null;
};

export type EgnyteLinkListV2Response = {
	/** Array of link objects with full details */
	links?: Array<EgnyteLinkObject> | null;
	/** Number of links returned */
	count?: number | null;
};

export type EgnyteLinkObject = {
	/** Unique link identifier */
	id?: string | null;
	/** Full URL of the link */
	url?: string | null;
	/** Absolute path of the target file or folder */
	path?: string | null;
	/** Link type */
	type?: string | null;
	/** Access level */
	accessibility?: string | null;
	/** PREVIEW for preview-only links, otherwise NONE */
	protection?: string | null;
	recipients?: Array<string> | null;
	notify?: boolean | null;
	link_to_current?: boolean | null;
	/** ISO-8601 timestamp of link creation */
	creation_date?: string | null;
	/** Username of the link creator */
	created_by?: string | null;
	/** Group ID (file links) or folder ID (folder/upload links) */
	resource_id?: string | null;
	/** Number of clicks remaining before expiration */
	expiry_clicks?: number | null;
	/** ISO-8601 timestamp of expiration */
	expiry_date?: string | null;
	/** ISO-8601 timestamp of last access */
	last_accessed?: string | null;
};

export type EgnyteMetadataValuesResponse = {
	/** Array containing metadata values. Each item is an object keyed by namespace name. */
	results?: Array<{ [key: string]: Record<string, EgnyteJsonValue> }> | null;
};

export type EgnyteMilestone = {
	/** Milestone system ID */
	id?: string | null;
	/** Milestone name */
	name?: string | null;
	/** Milestone number */
	number?: number | null;
	/** Milestone status */
	status?: string | null;
};

export type EgnyteMyRequest = {
	agreement_id?: string | null;
	signature_request_name?: string | null;
	sent_by_name?: string | null;
	sent_by_email?: string | null;
	created_by?: number | null;
	expires_at?: string | null;
	created_at?: string | null;
	link_url?: string | null;
	signing_log_generation_status?: string | null;
	document_info?: Array<{
		document_id?: string | null;
	}> | null;
	agreement_participant_status?: string | null;
	status?: string | null;
};

export type EgnyteNamespaceObject = {
	/** Namespace identifier. */
	name?: string | null;
	/** Display name shown in the UI. */
	displayName?: string | null;
	/** Display order priority. */
	priority?: number | null;
	/** Namespace scope. */
	scope?: string | null;
	/** Whether the schema was system-generated. */
	schemaSystemGenerated?: boolean | null;
	/** Whether metadata is inherited by child items. */
	inheritable?: boolean | null;
	/** Scope type. */
	metadataScopeType?: string | null;
	/** Map of metadata keys and their definitions. */
	keys?: { [key: string]: EgnyteKeyDefinition } | null;
	/** Folders associated with this namespace (only when metadataScopeType is FOLDER_SCOPE). */
	folderAssociations?: Array<{
		folderId?: string | null;
		path?: string | null;
	}> | null;
	/** Whether the user has access to all associated folders. */
	hasAccessToAllAssociations?: boolean | null;
	/** Document type categories (only when metadataScopeType is DOCUMENT_TYPE). */
	documentTypes?: Array<string> | null;
	/** File extensions matching the document types. */
	documentExtensions?: Array<string> | null;
};

/** Data fields for note events. */
export type EgnyteNoteEventData = {
	/** Unique identifier of the note (comment/annotation). */
	note_id?: string | null;
};

export type EgnyteNoteListResponse = {
	/** Total number of comments matching the query */
	total_results?: number | null;
	/** Number of comments returned */
	count?: number | null;
	/** Zero-based index of the first result */
	offset?: number | null;
	notes?: Array<EgnyteNoteObject> | null;
};

export type EgnyteNoteObject = {
	/** UUID of the comment */
	id?: string | null;
	/** Text content of the comment */
	message?: string | null;
	/** Username of the comment author */
	username?: string | null;
	/** Whether the current user can delete this comment */
	can_delete?: boolean | null;
	/** ISO-8601 timestamp of when the comment was created */
	creation_time?: string | null;
	/** Display name of the comment author */
	formatted_name?: string | null;
	/** Path to the file or folder the comment is attached to */
	file_path?: string | null;
	/** UUID of the file/folder group */
	group_id?: string | null;
};

export type EgnytePendingAction = {
	type?: string | null;
	serverId?: string | null;
	toolCallId?: string | null;
};

/** Additional attributes specific to permission_change events. */
export type EgnytePermissionChangeAttributes = {
	/** Changes that occurred to user groups. */
	changeGroupEvents?: Array<Record<string, EgnyteJsonValue>> | null;
	changePermissionEvent?: EgnyteChangePermissionEvent | null;
	/** Context of the change; contains snapshot-restore ID if changed via snapshot restore. */
	changeContext?: Record<string, EgnyteJsonValue> | null;
	/** Unique identifier of the folder where permissions changed. */
	targetFolderId?: string | null;
	/** `true` if `changeGroupEvents` contains at least one element. */
	groupChange?: boolean | null;
};

/** Data fields for permission_change events. */
export type EgnytePermissionChangeData = {
	/** Folder path where permissions were changed. */
	target_path?: string | null;
	/** `true` if the object is a folder, `false` if it is a file. */
	is_folder?: boolean | null;
};

export type EgnytePermissionEntry = {
	/** User or group identifier (e.g., `/user/6`). */
	subject?: string | null;
	/** Permission level. */
	priv?: string | null;
};

/** The permission level assigned to a user or group. */
export type EgnytePermissionLevel = string;

export type EgnyteProcoreProject = {
	/** Procore project ID */
	id?: number | null;
	/** Procore project name */
	name?: string | null;
	/** Whether project is synced with an Egnyte folder */
	isSynced?: boolean | null;
	/** Procore company ID */
	companyId?: number | null;
};

export type EgnyteQualityControl = {
	dueOn?: string | null;
	/** Quality control status of the document */
	status?: string | null;
};

export type EgnyteSentRequest = {
	agreement_id?: string | null;
	signature_request_name?: string | null;
	status?: string | null;
	documents?: Array<{
		document_id?: string | null;
	}> | null;
	participants?: Array<EgnyteSentRequestParticipant> | null;
	created_at?: string | null;
	due_date?: string | null;
	template_id?: string | null;
	template_name?: string | null;
};

export type EgnyteSentRequestParticipant = {
	participant_id?: string | null;
	email?: string | null;
	name?: string | null;
	role?: string | null;
	status?: string | null;
	order?: number | null;
	signed_at?: string | null;
	is_in_queue?: boolean | null;
};

export type EgnyteSettingsResponse = {
	/** List of available workspace type strings configured for your domain */
	workspaceTypes?: Array<string> | null;
};

export type EgnyteSfdcFolderMap = {
	/** Path to the corresponding Egnyte folder */
	path?: string | null;
	/** UUID of the Egnyte folder */
	folder_id?: string | null;
};

export type EgnyteSite = {
	/** System ID of the site filing level */
	systemId?: string | null;
	/** Site identifier */
	id?: string | null;
	/** Site status */
	status?: string | null;
};

export type EgnyteStudiesResponse = {
	studies?: Array<EgnyteStudy> | null;
};

export type EgnyteStudy = {
	/** Unique system identifier for the study */
	systemId?: string | null;
	/** Human-readable study identifier */
	id?: string | null;
	/** Display name of the study */
	name?: string | null;
	/** Study description */
	description?: string | null;
	/** Study status */
	status?: string | null;
};

export type EgnyteSummaryResponse = {
	response?: {
		text?: string | null;
	} | null;
};

export type EgnyteSyncFromDB = {
	/** Synced project ID */
	id?: string | null;
	/** Synced project job ID */
	jobId?: string | null;
	/** Egnyte domain */
	egnyteDomain?: string | null;
	/** Egnyte folder path */
	egnyteFolderPath?: string | null;
	/** Synced Procore paths */
	procoreFolderPaths?: Array<EgnyteJsonValue> | null;
	/** Procore service account ID */
	procoreServiceAccountId?: string | null;
	/** Procore project ID */
	procoreProjectId?: number | null;
	/** Procore project name */
	procoreProjectName?: string | null;
	/** Sync option */
	syncType?: string | null;
	/** Procore company ID */
	companyId?: number | null;
};

export type EgnyteSyncedProject = {
	/** Synced project ID */
	id?: string | null;
	/** Synced project job ID */
	jobId?: string | null;
	/** Egnyte folder path */
	folder?: string | null;
	/** Procore folder paths */
	procoreFolderPaths?: Array<EgnyteJsonValue> | null;
	/** Procore project name */
	project?: string | null;
	/** Procore project ID */
	procoreProjectId?: number | null;
	/** Service account name */
	serviceAccountName?: string | null;
	/** Sync option */
	syncType?: string | null;
	/** Timestamp of last successful sync */
	lastSuccessTime?: string | null;
	isHealthy?: boolean | null;
	isHealthyNote?: string | null;
	/** Files skipped due to errors; empty array when isHealthy is true */
	skipped?: Array<{
		/** Path of skipped file */
		path?: string | null;
		/** File size in bytes */
		size?: number | null;
		/** Source of the error */
		source?: string | null;
		/** Error code */
		errorCode?: string | null;
		/** File version */
		version?: string | null;
		ctime?: number | null;
		checksum?: string | null;
	}> | null;
};

export type EgnyteTemplate = {
	/** Unique identifier for the template. */
	templateId?: string | null;
	/** Template version number. */
	version?: string | null;
	/** Display name of the template. */
	name?: string | null;
	/** Template status. */
	status?: string | null;
	/** Default instructions shown to assignees. */
	assigneeInstructions?: string | null;
};

export type EgnyteTemplateDetail = {
	template_id?: string | null;
	name?: string | null;
	description?: string | null;
	status?: string | null;
	target_location?: string | null;
	is_ordered_signing?: boolean | null;
	email_message?: string | null;
	expiration_days?: number | null;
	signer_allowed_to_reassign?: boolean | null;
	reminder_details?: Record<string, EgnyteJsonValue> | null;
	template_participants?: Array<EgnyteTemplateParticipant> | null;
	template_documents?: Array<EgnyteTemplateDocument> | null;
};

export type EgnyteTemplateDocument = {
	/** Unique identifier for the document (UUID) */
	template_document_id?: string | null;
	/** Name of the document file */
	document_name?: string | null;
	/** Document file type (e.g., pdf) */
	document_type?: string | null;
	/** Egnyte file system entry ID (UUID) */
	entry_id?: string | null;
	/** File path in Egnyte file system */
	location?: string | null;
	/** Display order of the document */
	document_order?: number | null;
};

export type EgnyteTemplateParticipant = {
	/** Unique identifier for the participant (UUID) */
	template_participant_id?: string | null;
	/** Type of participant (e.g., SIGNER) */
	participant_type?: string | null;
	/** Signing order (0 if not ordered) */
	order?: number | null;
	/** Email address (null for role-based participants) */
	email?: string | null;
	type?: string | null;
	/** Role name (null for non-role participants) */
	role_name?: string | null;
	first_name?: string | null;
	last_name?: string | null;
};

export type EgnyteTemplateSummary = {
	/** Unique identifier for the template (UUID) */
	template_id?: string | null;
	/** Template name */
	name?: string | null;
	/** Template description */
	description?: string | null;
	status?: string | null;
	/** User ID of the template creator */
	created_by?: number | null;
	/** Full name of the template creator */
	full_name?: string | null;
	/** ISO 8601 timestamp of template creation */
	created_at?: string | null;
	template_documents?: Array<EgnyteTemplateDocument> | null;
};

export type EgnyteToolCall = {
	name?: string | null;
	sourceDisplayName?: string | null;
	toolDisplayName?: string | null;
	thought?: string | null;
	thoughts?: Array<string> | null;
	input?: Record<string, EgnyteJsonValue> | null;
	output?: Record<string, EgnyteJsonValue> | null;
	status?: string | null;
	timestamp?: string | null;
	metadata?: Record<string, EgnyteJsonValue> | null;
};

export type EgnyteTrashItem = {
	/** Unique identifier for the trash item. */
	id?: string | null;
	/** Item type. */
	type?: string | null;
	/** Original path before deletion. */
	path?: string | null;
	/** Item name. */
	name?: string | null;
	/** File size in bytes (files only). */
	size?: number | null;
	/** Full name of user who deleted the item. */
	deleted_by?: string | null;
	/** ISO-8601 timestamp when item was deleted. */
	delete_date?: string | null;
	/** ISO-8601 timestamp when item will be permanently deleted. */
	purge_date?: string | null;
	/** ISO-8601 timestamp of last modification before deletion. */
	last_modified?: string | null;
	/** Owner information (files only). */
	owner?: {
		id?: number | null;
		username?: string | null;
		firstName?: string | null;
		lastName?: string | null;
		email?: string | null;
		typeName?: string | null;
	} | null;
	/** Data retention information, if domain has data retention enabled. */
	data_retention_info?: {
		/** Reason for retention. */
		retention?: string | null;
		/** Unix timestamp of when item's retention will expire. */
		earliest_expiry?: string | null;
		/** Whether item is retained. */
		is_retained?: boolean | null;
	} | null;
};

export type EgnyteTrial = {
	/** System ID of the trial filing level */
	systemId?: string | null;
	/** Trial status */
	status?: string | null;
	countries?: Array<EgnyteCountry> | null;
};

export type EgnyteUploadResponse = {
	path?: string | null;
	filename?: string | null;
	checksum?: string | null;
	entry_id?: string | null;
	group_id?: string | null;
	last_modified?: string | null;
	size?: number | null;
};

export type EgnyteUser = {
	id?: number | null;
	userName?: string | null;
	externalId?: string | null;
	name?: {
		givenName?: string | null;
		familyName?: string | null;
	} | null;
	emails?: Array<{
		value?: string | null;
		type?: string | null;
	}> | null;
	active?: boolean | null;
	groups?: Array<{
		value?: string | null;
		display?: string | null;
	}> | null;
};

export type EgnyteUserInfo = {
	/** User ID */
	id?: number | null;
	/** User's first name */
	first_name?: string | null;
	/** User's last name */
	last_name?: string | null;
	/** Egnyte username */
	username?: string | null;
};

export type EgnyteUserListResponse = {
	totalResults?: number | null;
	itemsPerPage?: number | null;
	startIndex?: number | null;
	resources?: Array<EgnyteUserResource> | null;
};

export type EgnyteUserName = {
	givenName?: string | null;
	familyName?: string | null;
	formatted?: string | null;
};

export type EgnyteUserResource = {
	id?: number | null;
	userName?: string | null;
	externalId?: string | null;
	email?: string | null;
	name?: EgnyteUserName | null;
	active?: boolean | null;
	locked?: boolean | null;
	authType?: string | null;
	userType?: string | null;
	role?: string | null;
	language?: string | null;
	idpUserId?: string | null;
	userPrincipalName?: string | null;
	createdDate?: string | null;
	lastModificationDate?: string | null;
	lastActiveDate?: string | null;
	expiryDate?: string | null;
	deleteOnExpiry?: boolean | null;
	groups?: Array<EgnyteGroupRef> | null;
};

export type EgnyteWebhookDetailResponse = {
	/** Unique identifier for the webhook */
	webhookId?: string | null;
	/** Unix timestamp when the webhook registration expires */
	expires?: number | null;
	/** Current status of the webhook */
	status?: string | null;
	/** Subscribed event types */
	eventType?: Array<string> | null;
	/** Comma-separated list of monitored folder paths */
	path?: string | null;
	/** Custom authorization header value */
	authHeader?: string | null;
	/** Endpoint receiving webhook notifications */
	url?: string | null;
};

export type EgnyteWebhookListItem = {
	/** Unique identifier for the webhook */
	webhookId?: string | null;
	/** Unix timestamp when the webhook registration expires */
	expires?: number | null;
	/** Current status of the webhook */
	status?: string | null;
};

export type EgnyteWebhookResponse = {
	/** Unique identifier for the registered webhook */
	webhookId?: string | null;
	/** Unix timestamp when the webhook registration expires */
	expires?: number | null;
	/** Current status of the webhook */
	status?: string | null;
};

export type EgnyteWebhookStatusResponse = {
	/** Unique identifier for the webhook */
	webhookId?: string | null;
	/** Unix timestamp when the webhook registration expires */
	expires?: number | null;
	/** Current status of the webhook */
	status?: string | null;
};

export type EgnyteWorkspace = {
	/** Unique workspace identifier (UUID) */
	id?: string | null;
	/** Workspace name */
	name?: string | null;
	/** Workspace type (e.g. "Client", "Vendor") */
	type?: string | null;
	/** Workspace status */
	status?: string | null;
	/** Number of tasks in the workspace */
	taskCount?: number | null;
	creator?: EgnyteWorkspaceCreator | null;
};

export type EgnyteWorkspaceCreator = {
	/** Creator's user ID */
	id?: number | null;
	/** Creator's username */
	username?: string | null;
	/** Creator's email address */
	email?: string | null;
	/** Creator's first name */
	firstName?: string | null;
	/** Creator's last name */
	lastName?: string | null;
};

export type EgnyteWorkspacesListResponse = {
	/** Total number of workspaces */
	count?: number | null;
	results?: Array<EgnyteWorkspace> | null;
};

export type EgnyteCreateSignatureRequestResponse200 = {
	results?: Array<EgnyteAgreement> | null;
};

export type EgnyteGetEffectivePermissionsForUserResponse200 = {
	permission?: EgnytePermissionLevel | null;
};

export type EgnyteGetFolderPermissionsV2Response200 = {
	/** Map of username to permission level. */
	userPerms?: { [key: string]: EgnytePermissionLevel } | null;
	/** Map of group name to permission level. */
	groupPerms?: { [key: string]: EgnytePermissionLevel } | null;
	/** Whether this folder inherits permissions from its parent. */
	inheritsPermissions?: boolean | null;
};

export type EgnyteGetProjectDetailsResponse200 = {
	id?: string | null;
	rootFolderId?: string | null;
	name?: string | null;
	projectId?: string | null;
	customerName?: string | null;
	description?: string | null;
	location?: {
		streetAddress1?: string | null;
		streetAddress2?: string | null;
		city?: string | null;
		state?: string | null;
		country?: string | null;
		postalCode?: string | null;
	} | null;
	status?: string | null;
	startDate?: string | null;
	createdBy?: number | null;
	lastUpdatedBy?: number | null;
	creationTime?: string | null;
	lastModifiedTime?: string | null;
};

export type EgnyteGetTrashTotalCountResponse200 = {
	/** Total number of items in trash. */
	totalCount?: number | null;
};

export type EgnyteListAgentsResponse200 = Array<EgnyteAgent>;

export type EgnyteListMySignatureRequestsResponse200 = {
	count?: number | null;
	results?: Array<EgnyteMyRequest> | null;
};

export type EgnyteListSentSignatureRequestsResponse200 = {
	count?: number | null;
	results?: Array<EgnyteSentRequest> | null;
};

export type EgnyteListSignTemplatesResponse200 = {
	/** Total number of templates returned */
	count?: number | null;
	results?: Array<EgnyteTemplateSummary> | null;
};

export type EgnyteListWebhooksResponse200 = Array<EgnyteWebhookListItem>;

export type EgnyteListProcoreProjectsResponse200 = Array<EgnyteProcoreProject>;

export type EgnyteListProjectFoldersResponse200 = {
	itemsPerPage?: number | null;
	totalResults?: number | null;
	startIndex?: number | null;
	resources?: Array<{
		id?: string | null;
		rootFolderId?: string | null;
		name?: string | null;
		projectId?: string | null;
		customerName?: string | null;
		status?: string | null;
		startDate?: string | null;
		completionDate?: string | null;
	}> | null;
};

export type EgnyteListSyncedProjectsResponse200 = Array<EgnyteSyncedProject>;

export type EgnyteListTrashV2Response200 = {
	/** Number of items returned in this response. */
	count?: number | null;
	/** Zero-based offset of the first item. */
	offset?: number | null;
	/** Whether additional pages are available. */
	has_more?: boolean | null;
	items?: Array<EgnyteTrashItem> | null;
};

export type EgnyteListUploadRequestTemplatesResponse200 = Array<EgnyteTemplate>;

export type EgnyteMarkFolderAsProjectResponse201 = {
	id?: string | null;
	rootFolderId?: string | null;
	name?: string | null;
	description?: string | null;
	status?: string | null;
	startDate?: string | null;
	completionDate?: string | null;
};

export type EgnytePortalProdGetInsightsFilesV1Response200 = {
	recentFiles?: Array<{
		/** File name. */
		name?: string | null;
		/** Full path to the file. */
		path?: string | null;
		/** File size in bytes. */
		size?: number | null;
		/** Unique identifier for the file. */
		entry_id?: string | null;
		/** Unique identifier for the file version group. */
		group_id?: string | null;
		/** Name of the user who uploaded the file. Omitted when owner is unavailable. */
		uploaded_by?: string | null;
		/** Number of versions for this file. */
		num_versions?: number | null;
		/** Last modification timestamp in Unix time (milliseconds). */
		last_modified?: number | null;
		/** Last access timestamp in Unix time (milliseconds). */
		last_accessed?: number | null;
		/** Always "recent" for this endpoint. */
		recommendation_type?: string | null;
	}> | null;
};

export type EgnytePortalProdGetNamespacesV1Response200 =
	Array<EgnyteNamespaceObject>;

export type EgnytePortalProdPatchFolderOptionsV1Response200 = {
	/** Folder name. */
	name?: string | null;
	/** Last modified timestamp in milliseconds since epoch. */
	lastModified?: number | null;
	/** Upload timestamp in milliseconds since epoch. */
	uploaded?: number | null;
	/** Full path to the folder. */
	path?: string | null;
	/** Unique identifier for the folder. */
	folder_id?: string | null;
	/** Unique identifier of the parent folder. */
	parent_id?: string | null;
	/** Text description of the folder. */
	folder_description?: string | null;
	/** Always true for folders. */
	is_folder?: boolean | null;
	/** Whether any links can be created for files or sub-folders within this folder. */
	allow_links?: boolean | null;
	/** Whether upload links are allowed for this folder. */
	allow_upload_links?: boolean | null;
	/** List of allowed file link types for this folder. */
	allowed_file_link_types?: Array<string> | null;
	/** List of allowed folder link types for this folder. */
	allowed_folder_link_types?: Array<string> | null;
	/** Public link permission setting. */
	public_links?: string | null;
	/** Whether move/delete operations are restricted to Admins and Owners. */
	restrict_move_delete?: boolean | null;
	/** Granular move/delete restriction level. Legacy data may also return none (deprecated, equivalent to no restriction). */
	move_delete_folder_restriction?: string | null;
};

/** Search results matching the metadata criteria. See the Search API for response format details. */
export type EgnytePortalProdPostSearchMetadataV1Response200 = Record<
	string,
	EgnyteJsonValue
>;

export type EgnyteSearchV1GetResponse200 = {
	results?: Array<{
		name?: string | null;
		path?: string | null;
		type?: string | null;
		size?: number | null;
		snippet?: string | null;
		entry_id?: string | null;
		group_id?: string | null;
		last_modified?: string | null;
		uploaded_by?: string | null;
		uploaded_by_username?: string | null;
		num_versions?: number | null;
		snippet_html?: string | null;
		is_folder?: boolean | null;
	}> | null;
	total_count?: number | null;
	offset?: number | null;
	count?: number | null;
};

export type EgnyteSearchV2PostResponse200 = {
	count?: number | null;
	offset?: number | null;
	total_count?: number | null;
	/** true if there are more results available. */
	hasMore?: boolean | null;
	results?: Array<{
		name?: string | null;
		path?: string | null;
		type?: string | null;
		size?: number | null;
		snippet?: string | null;
		snippet_html?: string | null;
		entry_id?: string | null;
		group_id?: string | null;
		last_modified?: string | null;
		uploaded_by?: string | null;
		uploaded_by_username?: string | null;
		num_versions?: number | null;
		is_folder?: boolean | null;
		/** Relevance score for this result. */
		score?: number | null;
		custom_properties?: Array<{
			scope?: string | null;
			namespace?: string | null;
			key?: string | null;
			value?: string | null;
			/** Value to display on file stamps (if applicable). */
			valueToStampOnFile?: string | null;
		}> | null;
	}> | null;
};

export type EgnyteTrashActionResponse207 = {
	resources?: Array<{
		/** Trash item ID. */
		id?: string | null;
		/** HTTP status code for this item. */
		code?: string | null;
		/** Error description (only present if code is not 200). */
		descriptions?: string | null;
	}> | null;
};

export type EgnyteOperationInputs = {
	'ai.agentsAsk.create': {
		/** Unique identifier of the agent. */
		agentId: string;
		/** The question to ask the agent. Maximum 35,000 characters. */
		question: string;
		/** Optional system prompt to guide the agent's response. */
		instructions?: string;
		/** Conversation identifier for multi-turn context. Omit for the first question. */
		conversationId?: string;
		/** Previous conversation messages. */
		chatHistory?: {
			messages?: Array<{
				role?: 'user' | 'assistant';
				content?: string;
			}>;
		};
		/** Array of file entry IDs to provide as context. */
		entryIds?: Array<string>;
		/** Pre-selected files and folders to provide as context. */
		selectedItems?: {
			files?: Array<{
				entryId?: string;
				filePath?: string;
			}>;
			folders?: Array<string>;
		};
	};
	'ai.agentsAsk.getStatus': {
		/** Unique identifier of the agent. */
		agentId: string;
		/** Unique identifier of the execution request returned by the ask endpoint. */
		requestId: string;
	};
	'ai.agentsList.list': {
		/** Field to sort results by. */
		sortBy?: 'name' | 'createdOn';
		/** Sort direction. */
		sortOrder?: 'asc' | 'desc';
	};
	'ai.assistant.getStatus': {
		/** The executionId returned by POST /v1/ai/assistant/ask */
		executionId: string;
		/** Whether to include citations in the response */
		includeCitations?: boolean;
	};
	'ai.assistantAsk.create': {
		/** The question for AI Assistant */
		question: string;
		/** Files, folders, and search options to scope the AI's context */
		selectedItems?: {
			folders?: Array<{
				id: string;
			}>;
			files?: Array<{
				entryId: string;
			}>;
			/** Search across all content in the Egnyte domain */
			allEgnyteSearch?: boolean;
			/** Include web search results in the response */
			webSearch?: boolean;
		};
		/** Whether to include citations in the status response */
		includeCitations?: boolean;
		chatHistory?: {
			messages?: Array<{
				role?: string;
				content?: string;
			}>;
		};
		/** Pass the conversationId from a previous response to continue an existing conversation */
		conversationId?: string;
		/** ID of the MCP server selection to use for this request */
		mcpSelectionId?: string;
		/** Override the AI model. When omitted, defaults to Gemini-2.5 Flash */
		modelDetails?: {
			/** Display name of the model */
			name?: string;
			/** Model version identifier (e.g. gemini-2.5-flash) */
			version?: string;
		};
	};
	'ai.documentAsk.create': {
		/** Unique identifier of the document version */
		'entry-id': string;
		/** The natural language question to ask */
		question: string;
		/** Whether to include citations in the response */
		includeCitations?: boolean;
		/** Previous conversation history */
		chatHistory?: {
			messages?: Array<{
				role?: string;
				content?: string;
			}>;
		};
	};
	'ai.documentSummary.create': {
		/** Unique identifier of the document version */
		'entry-id': string;
		chatHistory?: {
			messages?: Array<{
				role?: string;
				content?: string;
			}>;
		};
	};
	'audit.etmf.create': {
		/** Report format. */
		format: 'csv' | 'json';
		/** Start date in YYYY-MM-DD or ISO 8601 format. */
		date_start: string;
		/** End date in YYYY-MM-DD or ISO 8601 format (must be after date_start). */
		date_end: string;
		/** If true, suppresses email notifications on report completion. Default false. */
		suppress_emails?: boolean;
		/** Egnyte usernames to report on. If omitted, includes all users. */
		users?: Array<string>;
		/** Actions to include. If omitted, includes all. */
		etmf_actions?: Array<
			| 'STUDY_CREATED'
			| 'STUDY_UPDATED'
			| 'TRIAL_UPDATED'
			| 'COUNTRY_CREATED'
			| 'COUNTRY_UPDATED'
			| 'SITE_CREATED'
			| 'SITE_UPDATED'
			| 'STUDY_ACTIVATED'
			| 'STUDY_DEACTIVATED'
			| 'TRIAL_ACTIVATED'
			| 'TRIAL_DEACTIVATED'
			| 'COUNTRY_ACTIVATED'
			| 'COUNTRY_DEACTIVATED'
			| 'SITE_ACTIVATED'
			| 'SITE_DEACTIVATED'
			| 'DOCUMENT_ADDED'
			| 'DOCUMENT_DELETED'
			| 'DOCUMENT_RECLASSIFIED'
			| 'DOCUMENT_CLASSIFICATION_CHANGED'
			| 'ARTIFACT_CREATED'
			| 'ARTIFACT_STATUS_UPDATED'
			| 'REQUIRED_ARTIFACT_ADDED'
			| 'REQUIRED_ARTIFACT_REMOVED'
			| 'STUDY_PERMISSIONS_UPDATED'
			| 'TRIAL_PERMISSIONS_UPDATED'
			| 'COUNTRY_PERMISSIONS_UPDATED'
			| 'SITE_PERMISSIONS_UPDATED'
			| 'MILESTONE_ADDED'
			| 'MILESTONE_COMPLETED'
			| 'MILESTONE_ACTIVATED'
			| 'MILESTONE_UPDATED'
			| 'IMPORT_CREATED'
			| 'IMPORT_FAILED'
			| 'IMPORT_SUCCEEDED'
			| 'IMPORT_CONFIRMED'
			| 'IMPORT_REJECTED'
			| 'QC_INITIATED'
			| 'QC_APPROVED'
			| 'QC_REJECTED'
			| 'COMMENT_CREATED'
			| 'ARTIFACT_REQUIREMENT_SETTING_UPDATED'
			| 'MILESTONE_REQUIREMENT_SETTING_UPDATED'
			| 'MILESTONE_ACTIVATION_REQUIREMENT_SETTING_UPDATED'
			| 'ARTIFACT_UNBLINDED'
			| 'ARTIFACT_BLINDED'
		>;
		/** Study IDs to filter by. If omitted, includes all studies. */
		etmf_study_ids?: Array<string>;
		/** Artifact number to filter by. */
		etmf_artifact_number?: string;
	};
	'audit.files.create': {
		/** Report format. */
		format: 'csv' | 'json';
		/** Start date in YYYY-MM-DD or ISO 8601 format. */
		date_start: string;
		/** End date in YYYY-MM-DD or ISO 8601 format (must be after date_start). */
		date_end: string;
		/** If true, suppresses email notifications on report completion. Default false. */
		suppress_emails?: boolean;
		/** Absolute folder paths to report on. Required unless file is specified. */
		folders?: Array<string>;
		/** Specific file path to report on. Supports * wildcard (cannot start with *). */
		file?: string;
		/** Egnyte usernames to report on. If omitted, includes all users. */
		users?: Array<string>;
		/** Transactions to include. If omitted, includes all. */
		transaction_type?: Array<
			| 'upload'
			| 'download'
			| 'preview'
			| 'delete'
			| 'copy'
			| 'move'
			| 'create_folder'
			| 'restore_trash'
			| 'delete_trash'
			| 'create_link'
			| 'delete_link'
			| 'download_link'
		>;
	};
	'audit.get': {
		/** Type of audit report to retrieve. One of: logins, files, permissions, users, groups, workgroup-settings, workflows, workflow-templates, quality-docs, quality-docs-categories, quality-docs-courses, etmf, snapshot-restore, upload-requests. */
		type:
			| 'logins'
			| 'files'
			| 'permissions'
			| 'users'
			| 'groups'
			| 'workgroup-settings'
			| 'workflows'
			| 'workflow-templates'
			| 'quality-docs'
			| 'quality-docs-categories'
			| 'quality-docs-courses'
			| 'etmf'
			| 'snapshot-restore'
			| 'upload-requests';
		/** Report ID returned when creating the report. */
		id: string;
		/** Starting event index (0-based). Applies only to JSON-format reports. */
		offset?: number;
		/** Number of events to return. Applies only to JSON-format reports. */
		count?: number;
	};
	'audit.groups.create': {
		/** Report format. */
		format: 'csv' | 'json';
		/** Start date in YYYY-MM-DD or ISO 8601 format. */
		date_start: string;
		/** End date in YYYY-MM-DD or ISO 8601 format (must be after date_start). */
		date_end: string;
		/** If true, suppresses email notifications on report completion. Default false. */
		suppress_emails?: boolean;
		/** Actions to include. If omitted, includes all. */
		action_type?: Array<
			'CREATE' | 'ADD_USERS' | 'REMOVE_USERS' | 'RENAME' | 'DELETE'
		>;
		/** Usernames of users who performed changes. */
		users?: Array<string>;
		/** If true, includes system-initiated actions. Default false. */
		include_system_actions?: boolean;
		/** Group names to report on (case-insensitive). If omitted, includes all. */
		groups?: Array<string>;
	};
	'audit.jobs.get': {
		/** Job ID returned when creating the report. */
		id: string;
	};
	'audit.logins.create': {
		/** Report format. */
		format: 'csv' | 'json';
		/** Start date in YYYY-MM-DD or ISO 8601 format. */
		date_start: string;
		/** End date in YYYY-MM-DD or ISO 8601 format (must be after date_start). */
		date_end: string;
		/** If true, suppresses email notifications on report completion. Default false. */
		suppress_emails?: boolean;
		/** Events to include. */
		events: Array<
			| 'logins'
			| 'logouts'
			| 'account_lockouts'
			| 'password_resets'
			| 'failed_attempts'
		>;
		/** Access points to include. If omitted, includes all. */
		access_points?: Array<'Web' | 'FTP' | 'Mobile'>;
		/** Egnyte usernames to report on. If omitted, includes all users. */
		users?: Array<string>;
	};
	'audit.permissions.create': {
		/** Report format. */
		format: 'csv' | 'json';
		/** Start date in YYYY-MM-DD or ISO 8601 format. */
		date_start: string;
		/** End date in YYYY-MM-DD or ISO 8601 format (must be after date_start). */
		date_end: string;
		/** If true, suppresses email notifications on report completion. Default false. */
		suppress_emails?: boolean;
		/** Absolute folder paths to report on. If omitted, includes all folders. */
		folders?: Array<string>;
		/** Usernames of users who assigned permissions. If omitted, includes all. */
		assigners?: Array<string>;
		/** Usernames of users who received permissions. */
		assignee_users?: Array<string>;
		/** Group names that received permissions. */
		assignee_groups?: Array<string>;
	};
	'audit.qualityDocs.create': {
		/** Report format. */
		format: 'csv' | 'json';
		/** Start date in YYYY-MM-DD or ISO 8601 format. */
		date_start: string;
		/** End date in YYYY-MM-DD or ISO 8601 format (must be after date_start). */
		date_end: string;
		/** If true, suppresses email notifications on report completion. Default false. */
		suppress_emails?: boolean;
		/** Egnyte usernames to report on. If omitted, includes all users. */
		users?: Array<string>;
		/** Specific Quality Docs document ID to report on. */
		quality_document_id?: string;
		/** Categories to filter by. */
		quality_docs_categories?: Array<EgnyteQualityDocsCategoryFilterInput>;
		/** Actions to include. If omitted, includes all. */
		quality_docs_actions?: Array<
			| 'DOCUMENT_ADDED'
			| 'DOCUMENT_MODIFIED'
			| 'DOCUMENT_IMPORTED'
			| 'DOWNLOAD_RENDITION'
			| 'PREVIEW'
			| 'DOWNLOAD_ORIGINAL'
			| 'TRAINING_ASSIGNED'
			| 'TRAINING_MODIFIED'
			| 'TRAINING_CANCELED'
			| 'TRAINING_OVERDUE'
			| 'TRAINING_COMPLETED'
			| 'TRAINING_IMPORTED'
			| 'DRAFT_ADDED'
			| 'DRAFT_EDITED'
			| 'DRAFT_DELETED'
		>;
		/** Document statuses to include. If omitted, includes all. */
		quality_docs_statuses?: Array<
			'DRAFT' | 'EFFECTIVE' | 'FUTURE_EFFECTIVE' | 'OBSOLETE'
		>;
	};
	'audit.qualityDocsCategories.create': {
		/** Report format. */
		format: 'csv' | 'json';
		/** Start date in YYYY-MM-DD or ISO 8601 format. */
		date_start: string;
		/** End date in YYYY-MM-DD or ISO 8601 format (must be after date_start). */
		date_end: string;
		/** If true, suppresses email notifications on report completion. Default false. */
		suppress_emails?: boolean;
		/** Egnyte usernames to report on. If omitted, includes all users. */
		users?: Array<string>;
		/** Categories to filter by. */
		quality_docs_categories?: Array<EgnyteQualityDocsCategoryFilterInput>;
		/** Actions to include. If omitted, includes all. */
		quality_docs_categories_actions?: Array<
			| 'CATEGORY_ADDED'
			| 'CATEGORY_MODIFIED'
			| 'SUBCATEGORY_ADDED'
			| 'SUBCATEGORY_MODIFIED'
		>;
	};
	'audit.qualityDocsCourses.create': {
		/** Report format. */
		format: 'csv' | 'json';
		/** Start date in YYYY-MM-DD or ISO 8601 format. */
		date_start: string;
		/** End date in YYYY-MM-DD or ISO 8601 format (must be after date_start). */
		date_end: string;
		/** If true, suppresses email notifications on report completion. Default false. */
		suppress_emails?: boolean;
		/** Egnyte usernames to report on. If omitted, includes all users. */
		users?: Array<string>;
		/** Course IDs to filter by. If omitted, includes all courses. */
		quality_docs_courses_ids?: Array<string>;
		/** Actions to include. If omitted, includes all. */
		quality_docs_courses_actions?: Array<
			| 'COURSE_CREATED'
			| 'COURSE_MODIFIED'
			| 'COURSE_STATUS_CHANGED'
			| 'COURSE_DOCUMENT_STATUS_CHANGED'
		>;
		/** Course parameters to filter by. If omitted, includes all. */
		quality_docs_courses_parameters?: Array<
			| 'NAME'
			| 'DESCRIPTION'
			| 'DAYS_TO_COMPLETE'
			| 'MIN_DAYS_BEFORE_OBSOLETE'
			| 'RECURRENCE_PERIOD'
			| 'START_DATE'
			| 'ASSIGNEES'
			| 'DOCUMENTS'
			| 'COURSE_STATUS'
			| 'DOCUMENT_STATUS'
		>;
	};
	'audit.snapshotRestore.create': {
		/** Report format. */
		format: 'csv' | 'json';
		/** Start date in YYYY-MM-DD or ISO 8601 format. */
		date_start: string;
		/** End date in YYYY-MM-DD or ISO 8601 format (must be after date_start). */
		date_end: string;
		/** If true, suppresses email notifications on report completion. Default false. */
		suppress_emails?: boolean;
		/** Egnyte usernames to report on. If omitted, includes all users. */
		users?: Array<string>;
		/** If true, includes system-initiated actions. Default true. */
		include_system_actions?: boolean;
	};
	'audit.stream': {
		/** Start of date range. Format: YYYY-MM-DD or ISO 8601 YYYY-MM-DDTHH:MM:SSZ. Must be within the last 7 days. Required if nextCursor is not provided. */
		startDate?: string;
		/** End of date range in YYYY-MM-DD or ISO 8601 YYYY-MM-DDTHH:MM:SSZ format. */
		endDate?: string;
		/** Cursor from the previous response. Required if startDate is not provided. */
		nextCursor?: string;
		/** Filter events by type. Repeat the parameter for multiple types. Defaults to ANY if omitted. */
		auditType?:
			| 'FILE_AUDIT'
			| 'LOGIN_AUDIT'
			| 'PERMISSION_AUDIT'
			| 'USER_AUDIT'
			| 'GROUP_AUDIT'
			| 'WG_SETTINGS_AUDIT'
			| 'WORKFLOW_AUDIT'
			| 'WORKFLOW_TEMPLATES_AUDIT'
			| 'QUALITY_DOCS_AUDIT'
			| 'QUALITY_DOCS_CATEGORIES_AUDIT'
			| 'QUALITY_DOCS_COURSES_AUDIT'
			| 'ETMF_AUDIT'
			| 'SNAPSHOT_RESTORE_AUDIT'
			| 'ESIGNATURE_AUDIT'
			| 'UPLOAD_REQUESTS_AUDIT'
			| 'AI_SAFEGUARDS_ENTRY_ALLOWED_AUDIT'
			| 'AI_SAFEGUARDS_ENTRY_REJECTED_AUDIT'
			| 'AI_SAFEGUARDS_ENTRY_REPORTED_AUDIT'
			| 'ANY';
	};
	'audit.streamFiltered': {
		/** Start of date range. Format: YYYY-MM-DD or ISO 8601 YYYY-MM-DDTHH:MM:SSZ. Must be within the last 7 days. Required if nextCursor is not provided. */
		startDate?: string;
		/** End of date range in YYYY-MM-DD or ISO 8601 YYYY-MM-DDTHH:MM:SSZ format. */
		endDate?: string;
		/** Cursor from the previous response. Required if startDate is not provided. */
		nextCursor?: string;
		/** Filter events by type. Defaults to ANY if omitted. */
		auditType?: Array<
			| 'FILE_AUDIT'
			| 'LOGIN_AUDIT'
			| 'PERMISSION_AUDIT'
			| 'USER_AUDIT'
			| 'GROUP_AUDIT'
			| 'WG_SETTINGS_AUDIT'
			| 'WORKFLOW_AUDIT'
			| 'WORKFLOW_TEMPLATES_AUDIT'
			| 'QUALITY_DOCS_AUDIT'
			| 'QUALITY_DOCS_CATEGORIES_AUDIT'
			| 'QUALITY_DOCS_COURSES_AUDIT'
			| 'ETMF_AUDIT'
			| 'SNAPSHOT_RESTORE_AUDIT'
			| 'ESIGNATURE_AUDIT'
			| 'UPLOAD_REQUESTS_AUDIT'
			| 'AI_SAFEGUARDS_ENTRY_ALLOWED_AUDIT'
			| 'AI_SAFEGUARDS_ENTRY_REJECTED_AUDIT'
			| 'AI_SAFEGUARDS_ENTRY_REPORTED_AUDIT'
			| 'ANY'
		>;
	};
	'audit.uploadRequests.create': {
		/** Report format. */
		format: 'csv' | 'json';
		/** Start date in YYYY-MM-DD or ISO 8601 format. */
		date_start: string;
		/** End date in YYYY-MM-DD or ISO 8601 format (must be after date_start). */
		date_end: string;
		/** If true, suppresses email notifications on report completion. Default false. */
		suppress_emails?: boolean;
		/** Egnyte usernames to report on. If omitted, includes all users. */
		users?: Array<string>;
		/** Actions to include. If omitted, includes all. */
		upload_requests_actions?: Array<
			| 'REQUEST_CREATED'
			| 'REQUEST_MODIFIED'
			| 'REQUEST_STATUS_CHANGED'
			| 'FILE_UPLOADED'
			| 'FILE_REMOVED'
			| 'DOCUMENT_SUBMITTED'
			| 'DOCUMENT_SKIPPED'
			| 'DOCUMENT_ACCEPTED'
			| 'DOCUMENT_REJECTED'
			| 'REQUEST_COMPLETED'
			| 'REQUEST_CANCELED'
		>;
	};
	'audit.users.create': {
		/** Report format. */
		format: 'csv' | 'json';
		/** Start date in YYYY-MM-DD or ISO 8601 format. */
		date_start: string;
		/** End date in YYYY-MM-DD or ISO 8601 format (must be after date_start). */
		date_end: string;
		/** If true, suppresses email notifications on report completion. Default false. */
		suppress_emails?: boolean;
		/** Actions to include. If omitted, includes all. */
		action_type?: Array<
			| 'CREATE'
			| 'UPDATE'
			| 'DISABLE'
			| 'ENABLE'
			| 'DELETE'
			| 'PASSWORD_RESET'
			| 'PASSWORD_CHANGE'
		>;
		/** Usernames of users who performed changes. */
		performed_by?: Array<string>;
		/** If true, includes system-initiated actions. Default false. */
		include_system_actions?: boolean;
		/** Usernames of users who were modified. */
		subject?: Array<string>;
	};
	'audit.workflowTemplates.create': {
		/** Report format. */
		format: 'csv' | 'json';
		/** Start date in YYYY-MM-DD or ISO 8601 format. */
		date_start: string;
		/** End date in YYYY-MM-DD or ISO 8601 format (must be after date_start). */
		date_end: string;
		/** If true, suppresses email notifications on report completion. Default false. */
		suppress_emails?: boolean;
		/** Egnyte usernames to report on. If omitted, includes all users. */
		users?: Array<string>;
		/** Actions to include. If omitted, includes all. */
		workflow_template_actions?: Array<
			| 'TEMPLATE_CREATED'
			| 'TEMPLATE_STATUS_CHANGED'
			| 'TEMPLATE_EDITED'
			| 'STEP_ADDED'
			| 'STEP_REMOVED'
			| 'ITEM_ADDED'
			| 'ITEM_REMOVED'
		>;
	};
	'audit.workflows.create': {
		/** Report format. */
		format: 'csv' | 'json';
		/** Start date in YYYY-MM-DD or ISO 8601 format. */
		date_start: string;
		/** End date in YYYY-MM-DD or ISO 8601 format (must be after date_start). */
		date_end: string;
		/** If true, suppresses email notifications on report completion. Default false. */
		suppress_emails?: boolean;
		/** Egnyte usernames to report on. If omitted, includes all users. */
		users?: Array<string>;
		/** Search pattern to filter workflows by name. Supports * wildcard. */
		file?: string;
		/** Actions to include. If omitted, includes all. */
		workflow_actions?: Array<
			| 'WORKFLOW_CREATED'
			| 'WORKFLOW_CANCELLED'
			| 'WORKFLOW_COMPLETED'
			| 'STEP_ACTIVATED'
			| 'STEP_COMPLETED'
			| 'STEP_CANCELLED'
			| 'STEP_REJECTED'
			| 'STEP_FAILED'
			| 'WEBHOOK_CALLED'
			| 'WEBHOOK_COMPLETION_SIGNAL_RECEIVED'
			| 'WEBHOOK_RETRIED'
			| 'FILE_MOVED'
			| 'FILE_MOVE_RETRIED'
			| 'FILE_CONVERTED'
			| 'FILE_CONVERT_RETRIED'
			| 'TODO_TASK_COMPLETED'
			| 'REVIEW_TASK_COMPLETED'
			| 'REVIEW_TASK_CANCELLED'
			| 'APPROVAL_TASK_APPROVED'
			| 'APPROVAL_TASK_REJECTED'
			| 'APPROVAL_TASK_CANCELLED'
			| 'E_SIGNATURE_CAPTURED'
			| 'COMMENT_ADDED'
			| 'WORKFLOW_EDITED'
		>;
		/** Workflow types to include. If omitted, includes all. */
		workflow_types?: Array<
			| 'REVIEW_APPROVE'
			| 'TODO'
			| 'APPROVAL'
			| 'REVIEW'
			| 'MULTISTEP'
			| 'TEMPLATE'
		>;
	};
	'audit.workgroupSettings.create': {
		/** Report format. */
		format: 'csv' | 'json';
		/** Start date in YYYY-MM-DD or ISO 8601 format. */
		date_start: string;
		/** End date in YYYY-MM-DD or ISO 8601 format (must be after date_start). */
		date_end: string;
		/** If true, suppresses email notifications on report completion. Default false. */
		suppress_emails?: boolean;
		/** Usernames of users who changed settings. If omitted, includes all. */
		users?: Array<string>;
	};
	'bookmarks.create': {
		/** Path to the folder to bookmark */
		path?: string;
		/** UUID of the folder to bookmark */
		folder_id?: string;
	};
	'bookmarks.delete': {
		/** The identification tag for the bookmark that should be deleted. */
		id: number;
	};
	'bookmarks.get': {
		/** The bookmark identifier. */
		id: number;
	};
	'bookmarks.list': {
		/** Start listing with the nth bookmark. */
		offset?: number;
		/** Limit the number of bookmarks returned. */
		count?: number;
	};
	'controlledDocs.assignments.import': {
		/** ID of the user assigned the training */
		assigneeId: number;
		/** Document ID for which training is assigned */
		docId: string;
		/** Document version for which training is assigned */
		version: string;
		/** Date the training assignment was created (ISO-8601). Defaults to current date if not provided. */
		assignedDate?: string;
		/** Due date of the training assignment (YYYY-MM-DD) */
		dueDate: string;
		/** Training assignment completion date (ISO-8601). Set only for completed assignments. */
		completedDate?: string;
		/** Date the training assignment was canceled (ISO-8601). Set only for canceled assignments. */
		canceledDate?: string;
		/** ID of the user who assigned the training. Defaults to the requesting user if not provided. */
		assignedById?: number;
	};
	'controlledDocs.documents.import': {
		/** Document identifier used within Controlled Document Management (e.g. SOP-1) */
		docId: string;
		/** Name of the document */
		name: string;
		/** Whether the document is a draft. Default is false. If true, version must be less than 1.0 and effectiveFromDate/effectiveToDate/approvedOn must not be provided. */
		isDraft?: boolean;
		/** Document version (e.g. 1.0, 1.1). Must be less than 1.0 if isDraft is true. */
		version: string;
		/** Unique ID of the file version to import */
		entryId: string;
		/** Department or personnel responsible for maintaining the document */
		responsibleDepartment?: string;
		/** Date the document becomes effective (YYYY-MM-DD). Required when isDraft is false. Must not be provided when isDraft is true. */
		effectiveFromDate?: string;
		/** Date the document's effective period ends (YYYY-MM-DD). Must not be provided when isDraft is true. */
		effectiveToDate?: string;
		/** Date the document was approved (YYYY-MM-DD). Required when isDraft is false. Must not be provided when isDraft is true. Cannot be in the future or after effectiveFromDate. */
		approvedOn?: string;
	};
	'documentPortal.settings.get': Record<string, never>;
	'documentPortal.workspaces.create': {
		/** Workspace name; also used as the folder name when creating a blank workspace or workspace from a template. */
		name: string;
		/** Workspace status */
		status: 'ACTIVE' | 'INACTIVE';
		/** Workspace type; must match one of the workspace types from Get Document Portal Settings (e.g. "Client", "Vendor"). */
		type: string;
		/** Folder ID (UUID) to convert to a workspace. Required for "from existing folder" mode. Mutually exclusive with workspaceParentFolderId — providing both returns 400. */
		workspaceFolderId?: string;
		/** Parent folder ID (UUID) under which to create the workspace. Required for "blank workspace" and "from template" modes. Mutually exclusive with workspaceFolderId — providing both returns 400. */
		workspaceParentFolderId?: string;
		/** Template folder ID (UUID) to use for workspace creation. Required for "from template" mode. Must be combined with workspaceParentFolderId — providing without workspaceParentFolderId returns 400. */
		workspaceTemplateId?: string;
		/** Permission template variables for dynamic permission assignment. Used only when creating from a template (workspaceTemplateId provided). */
		variables?: Array<EgnyteTemplateVariableInput>;
	};
	'documentPortal.workspaces.list': Record<string, never>;
	'egnyteSign.signatureRequests.cancel': {
		/** Unique identifier for the signature request to cancel (UUID) */
		agreement_id: string;
		/** Reason for cancellation (max 500 characters) */
		message?: string;
	};
	'egnyteSign.signatureRequests.create': {
		/** Template UUID to use for the signature request */
		template_id: string;
		/** Name for the signature request (max 255 characters) */
		signature_request_name: string;
		/** Custom email message */
		email_message?: string;
		recipients?: Array<{
			template_participant_id?: string;
			email?: string;
		}>;
	};
	'egnyteSign.signatureRequestsMyRequests.list': {
		status?: 'INPROGRESS' | 'DECLINED' | 'COMPLETED' | 'CANCELLED';
		sort_by?: 'name' | 'dueDate' | 'createdAt';
		sort_direction?: 'ASC' | 'DESC';
		limit?: number;
		offset?: number;
	};
	'egnyteSign.signatureRequestsSentRequests.list': {
		status?:
			| 'INPROGRESS'
			| 'DECLINED'
			| 'COMPLETED'
			| 'CANCELLED'
			| 'EXPIRED'
			| 'FAILED';
		sort_by?: 'name' | 'dueDate' | 'createdAt';
		sort_direction?: 'ASC' | 'DESC';
		limit?: number;
		offset?: number;
	};
	'egnyteSign.templates.get': {
		/** Unique identifier for the template (UUID) */
		template_id: string;
	};
	'egnyteSign.templates.list': {
		/** Filter templates by status. */
		status?: 'ACTIVE' | 'INACTIVE';
		/** Field to sort results by. */
		sort_by?: 'name' | 'created_at';
		/** Sort direction. */
		sort_direction?: 'ASC' | 'DESC';
	};
	'etmf.studies.list': Record<string, never>;
	'etmf.studiesArtifacts.list': {
		/** The system ID of the study. */
		studyId: string;
		/** The type of filing level (trial, country or site). */
		filingLevel: 'trial' | 'country' | 'site';
		/** The system ID of the filing level. */
		filingLevelId: string;
	};
	'etmf.studiesDocuments.create': {
		/** The system ID of the study. */
		studyId: string;
		/** The type of filing level (TRIAL, COUNTRY or SITE). */
		'filingLevel.type': 'TRIAL' | 'COUNTRY' | 'SITE';
		/** The system ID of the filing level the document should be added to. */
		'filingLevel.systemId': string;
		filingLevel: {
			/** Filing level type */
			type: 'TRIAL' | 'COUNTRY' | 'SITE';
			/** System ID of the filing level */
			systemId: string;
		};
		classification?: {
			/** Reference model artifact ID for classification */
			referenceModelArtifactId?: string;
			/** Milestone system ID to associate with the document */
			milestoneId?: string;
			/** Required when the document is unclassified. Indicates whether the document is unblinded. */
			unblinded?: boolean;
		};
		sourceFile: {
			/** Group ID of the file in the Egnyte file system */
			groupId: string;
		};
	};
	'etmf.studiesDocumentsListing.create': {
		/** The system ID of the study. */
		studyId: string;
		/** The type of filing level (TRIAL, COUNTRY or SITE). Deprecated as a query parameter — use the request body `filingLevel.type` field instead. If both are provided, the request body value takes precedence. */
		filingLevel?: 'TRIAL' | 'COUNTRY' | 'SITE';
		/** The system ID of the filing level. Deprecated as a query parameter — use the request body `filingLevel.systemId` field instead. If both are provided, the request body value takes precedence. */
		filingLevelId?: string;
		/** Filter by zone number and name (e.g., `02 Central Trial Documents`). If also provided in the request body, the request body value takes precedence. */
		zone?: string;
		/** Filter by artifact number and name (e.g., `02.01.01 Investigator's Brochure`). If also provided in the request body, the request body value takes precedence. */
		artifact?: string;
		/** Filter by document status. If also provided in the request body, the request body value takes precedence. */
		status?: 'DRAFT' | 'IN_QC' | 'APPROVED' | 'REJECTED';
		/** Maximum number of documents returned (default 20, max 200). If also provided in the request body, the request body value takes precedence. */
		limit?: number;
		/** Zero-based index of the first document returned. If also provided in the request body, the request body value takes precedence. */
		offset?: number;
		bodyFilingLevel: {
			/** Filing level type */
			type: 'TRIAL' | 'COUNTRY' | 'SITE';
			/** System ID of the filing level */
			systemId: string;
		};
		/** Filter by zone (format — {number} {name}) */
		bodyZone?: string;
		/** Filter by artifact (format — {number} {name}) */
		bodyArtifact?: string;
		/** Filter by document status */
		bodyStatus?: 'DRAFT' | 'IN_QC' | 'APPROVED' | 'REJECTED';
		/** Maximum number of documents to return (1-200). Default 20. */
		bodyLimit?: number;
		/** Zero-based index for pagination. Default 0. */
		bodyOffset?: number;
	};
	'etmf.studiesFilingLevels.list': {
		/** The system ID of the study. */
		studyId: string;
	};
	'events.cursor.get': Record<string, never>;
	'events.list': {
		/** Cursor ID. Use the `latest_event_id` or `oldest_event_id` returned from the cursor endpoint to start polling. */
		id: number;
		/** Optional folder path to scope results. When specified, only events that occurred in this folder (and its subfolders) are returned. */
		folder?: string;
		/** Suppress events generated by the current application (`app`) or current user (`user`). Omit this parameter entirely to return all events with no suppression. Note: `none` is not a valid value and will be rejected by the API. */
		suppress?: 'app' | 'user';
		/** Filter to specific event types. Use a pipe (`|`) to request multiple types. */
		type?: 'file_system' | 'note';
		/** Maximum number of events to return (min 1, default 50, max 100). */
		count?: number;
		/** Set to `1` to traverse events in reverse order (returns events from `(id - count + 1)` to `id`). Default is `0` (ascending order). */
		reverse?: '0' | '1';
	};
	'events.listWithDetails': {
		/** Cursor ID. Use the latest or oldest event ID returned from the cursor endpoint to start polling. */
		id: number;
		/** Optional folder path to scope results. When specified, only events that occurred in this folder (and its subfolders) are returned. */
		folder?: string;
		/** Suppress events generated by the current application (`app`) or current user (`user`). Omit this parameter entirely to return all events with no suppression. Note: `none` is not a valid value and will be rejected by the API. */
		suppress?: 'app' | 'user';
		/** Filter to specific event types. Use a pipe (`|`) to request multiple types. */
		type?: 'file_system' | 'note' | 'permission_change';
		/** Maximum number of events to return (min 1, default 50, max 100). */
		count?: number;
		/** Set to `1` to traverse events in reverse order (returns events from `(id - count + 1)` to `id`). Default is `0` (ascending order). */
		reverse?: '0' | '1';
	};
	'files.delete': {
		/** Full path to the file or folder to delete. */
		path: string;
		/** Optional file version identifier. When provided, only that specific version of the file will be deleted. */
		entry_id?: string;
	};
	'files.deleteById': {
		/** Literal string `file` or `folder`. */
		type: 'file' | 'folder';
		/** Unique ID of the file (`group_id`) or folder (`folder_id`). */
		id: string;
		/** Optional file version identifier. When provided, only that specific version of the file will be deleted. */
		entry_id?: string;
	};
	'files.download': {
		/** Full path to the file to download (e.g. `/Shared/Documents/report.pdf`). Slashes must be URL-encoded. */
		path: string;
		/** Optional file version identifier. When provided, the specified revision of the file will be returned instead of the latest. */
		entry_id?: string;
	};
	'files.downloadById': {
		/** The unique file system ID (`group_id`) of the file to download. */
		id: string;
		/** Optional file version identifier. When provided, the specified revision of the file will be returned instead of the latest. */
		entry_id?: string;
	};
	'files.get': {
		/** Full path to the file or folder (e.g. `/Shared/Documents`). Slashes must be URL-encoded. */
		path: string;
		/** Set to `true` to list contents of the folder; ignored when the path refers to a file. */
		list_content?: boolean;
		/** Number of items to return when listing folder contents (default 100, max 1000). */
		count?: number;
		/** Zero-based index at which to begin returning folder contents. */
		offset?: number;
		/** Field to sort by when listing folder contents. */
		sort_by?: 'name' | 'last_modified' | 'uploaded_by' | 'custom_metadata';
		/** Direction of sort: `ascending` (default) or `descending`. */
		sort_direction?: 'ascending' | 'descending';
		/** If set to `true`, returns which users and groups have permissions on the folder. Requires admin token. */
		perms?: boolean;
		/** If set to `true`, includes permission information for the file or folder in the response. */
		include_perm?: boolean;
		/** If set to `true`, includes locking information for files in the response. */
		include_locks?: boolean;
		/** If set to `true`, includes collaboration metadata in the response. */
		include_collaboration?: boolean;
		/** If set to `true`, includes information about allowed link types. */
		allowed_link_types?: boolean;
		/** Retrieve a specific version of the file by its entry ID (UUID). */
		key?: string;
		/** If set to `true`, custom metadata attached to files and folders will be included in the response. */
		list_custom_metadata?: boolean;
	};
	'files.getById': {
		/** Literal string `file` or `folder`. */
		type: 'file' | 'folder';
		/** Unique ID of the file (`group_id`) or folder (`folder_id`). */
		id: string;
		list_content?: boolean;
		count?: number;
		offset?: number;
		sort_by?: 'name' | 'last_modified' | 'uploaded_by' | 'custom_metadata';
		sort_direction?: 'ascending' | 'descending';
		perms?: boolean;
		include_perm?: boolean;
		include_locks?: boolean;
		include_collaboration?: boolean;
		allowed_link_types?: boolean;
		key?: string;
		list_custom_metadata?: boolean;
	};
	'files.getFolderStats': {
		/** Unique ID of the folder. */
		folder_id: string;
	};
	'files.perform': {
		/** Full path to the file or folder that is the subject of the operation. */
		path: string;
		/** The operation to perform. */
		action: 'add_folder' | 'move' | 'copy' | 'rename' | 'lock' | 'unlock';
		/** Destination path for move or copy operations. */
		destination?: string;
		/** New name when renaming or when moving/copying to rename the item. */
		new_name?: string;
		/** How permissions are derived on move/copy. One of `keep_original` or `inherit_from_parent`. */
		permissions?: 'keep_original' | 'inherit_from_parent';
		/** How folder options are handled on move/copy. One of `keep_source` or `apply_destination`. */
		folder_options_mode?: string;
		/** Destination folder ID for ID-based move/copy operations. */
		destination_id?: string;
		/** Token required to unlock the file. If omitted on lock, a random token is generated. */
		lock_token?: string;
		/** Lock duration in seconds (default 3600, max 604800). */
		lock_timeout?: number;
		/** Collaboration token for UI Integration Framework apps (Base64-encoded). */
		collaboration?: string;
	};
	'files.performById': {
		/** Literal string `file` or `folder`. */
		type: 'file' | 'folder';
		/** Unique ID of the file (`group_id`) or folder (`folder_id`). */
		id: string;
		/** The operation to perform. */
		action: 'move' | 'copy' | 'lock' | 'unlock';
		/** Destination path for move or copy operations. */
		destination?: string;
		/** Destination folder ID for ID-based move/copy operations. */
		destination_id?: string;
		/** Destination entity name when using destination_id. */
		name?: string;
		/** How permissions are derived on move/copy. One of `keep_original` or `inherit_from_parent`. */
		permissions?: 'keep_original' | 'inherit_from_parent';
		/** How folder options are handled on move/copy. One of `keep_source` or `apply_destination`. */
		folder_options_mode?: string;
		/** Token required to unlock the file. If omitted on lock, a random token is generated. */
		lock_token?: string;
		/** Lock duration in seconds (default 3600, max 604800). */
		lock_timeout?: number;
		/** Collaboration token for UI Integration Framework apps (Base64-encoded). */
		collaboration?: string;
	};
	'files.updateOptions': {
		/** Full path to the folder (e.g. Shared/Contracts). Each segment must be URL-encoded separately. Do not encode forward slashes. */
		path: string;
		/** Text description of the folder. Maximum 200 characters. */
		folder_description?: string;
		/** Whether any links (both private and public) can be created for files or sub-folders within this folder. When set to false, all link creation is disabled regardless of the public_links setting. */
		allow_links?: boolean;
		/** Whether upload links are allowed for this folder. */
		allow_upload_links?: boolean;
		/** Public link permissions. */
		public_links?: 'files_folders' | 'folders' | 'files' | 'disabled';
		/** If true, restricts move and delete operations to Admins and Owners only. If false, maps to admins_owners_or_full_access_users. Cannot be applied to top-level folders in /Shared or /Private. If both restrict_move_delete and move_delete_folder_restriction are provided,… */
		restrict_move_delete?: boolean;
		/** Granular move/delete restriction level. Cannot be applied to top-level folders in /Shared or /Private. Takes precedence over restrict_move_delete if both are provided. */
		move_delete_folder_restriction?:
			| 'admins_owners_or_full_access_users'
			| 'admins_or_owners'
			| 'admins_only';
		/** Controls how the updated settings propagate to subfolders. this_folder_only applies settings without propagation. legacy uses legacy propagation behavior. */
		inheritance_rule?:
			| 'legacy'
			| 'this_folder_only'
			| 'this_folder_and_subfolders_until_overridden'
			| 'this_folder_and_subfolders';
		/** Email notification settings. Write-only — not included in the response. Setting content_accessed for a Standard User will return a 400 error. */
		email_preferences?: {
			/** Receive notifications when folder content is updated. */
			content_updates?: boolean;
			/** Receive notifications when folder content is accessed. Only available to Power Users and above. */
			content_accessed?: boolean;
		};
	};
	'files.upload': {
		/** Full path where the file will be stored. */
		path: string;
		checksum?: string;
		lastModified?: string;
		/** The file data to upload. */
		file: FileInput;
	};
	'files.uploadChunk': {
		/** The full path where the file will be uploaded. */
		path: string;
		/** Chunk number starting at 1. */
		chunkNumber?: number;
		/** SHA512 hash of the chunk data. */
		chunkChecksum?: string;
		/** Upload ID returned from the first chunk. Required for all chunks after the first. */
		uploadId?: string;
		/** Set to `true` for the final chunk. */
		lastChunk?: boolean;
		/** Composite whole-file checksum in the format `{version}-{numChunks}-{chunkSize}-{SHA512 of the concatenated hex-encoded chunk checksums}` — not a plain SHA512 of the file bytes. Required on the final chunk. */
		checksum?: string;
		/** Optional last-modified timestamp for the file. */
		lastModified?: string;
		/** The file to upload. */
		file: FileInput;
	};
	'files.uploadChunkById': {
		/** The unique file system ID (`group_id`) of the file. */
		id: string;
		/** Chunk number starting at 1. */
		chunkNumber?: number;
		/** SHA512 hash of the chunk data. */
		chunkChecksum?: string;
		/** Upload ID returned from the first chunk. Required for all chunks after the first. */
		uploadId?: string;
		/** Set to `true` for the final chunk. */
		lastChunk?: boolean;
		/** Composite whole-file checksum in the format `{version}-{numChunks}-{chunkSize}-{SHA512 of the concatenated hex-encoded chunk checksums}` — not a plain SHA512 of the file bytes. Required on the final chunk. */
		checksum?: string;
		/** Optional last-modified timestamp for the file. */
		lastModified?: string;
		/** The file to upload. */
		file: FileInput;
	};
	'fs.create': {
		/** Full path to the file or folder. */
		path: string;
		action: 'add_folder' | 'move' | 'copy' | 'rename' | 'lock' | 'unlock';
		destination?: string;
		new_name?: string;
		permissions?: 'keep_original' | 'inherit_from_parent';
		folder_options_mode?: string;
		destination_id?: string;
		lock_token?: string;
		lock_timeout?: number;
		collaboration?: string;
	};
	'fs.get': {
		/** Full path to the file or folder (URL-encoded). */
		path: string;
		list_content?: boolean;
		count?: number;
		offset?: number;
		sort_by?: 'name' | 'last_modified' | 'uploaded_by' | 'custom_metadata';
		sort_direction?: 'ascending' | 'descending';
		perms?: boolean;
		include_perm?: boolean;
		include_locks?: boolean;
		include_collaboration?: boolean;
		allowed_link_types?: boolean;
		key?: string;
		list_custom_metadata?: boolean;
	};
	'fs.idsFileProperties.get': {
		id: string;
		namespaceName: string;
	};
	'fs.idsFileProperties.replace': {
		/** The file group ID or entry ID. */
		id: string;
		namespaceName: string;
		metadata: {
			[key: string]:
				| (
						| string
						| number
						| boolean
						| Array<(string | number | boolean) | null>
				  )
				| null;
		};
	};
	'fs.idsFolderProperties.get': {
		id: string;
		namespaceName: string;
	};
	'fs.idsFolderProperties.replace': {
		/** Folder ID. */
		id: string;
		namespaceName: string;
		metadata: {
			[key: string]:
				| (
						| string
						| number
						| boolean
						| Array<(string | number | boolean) | null>
				  )
				| null;
		};
	};
	'fs.trash.create': {
		/** Action to perform on the specified trash items. */
		action: 'RESTORE' | 'PURGE';
		/** Array of trash item IDs (max 10). */
		ids: Array<string>;
	};
	'fs.trash.list': {
		/** Field to sort by. */
		sort_by?:
			| 'date_deleted'
			| 'name'
			| 'deleted_by'
			| 'purge_date'
			| 'orig_location'
			| 'owner'
			| 'type';
		/** Sort order. */
		sort_direction?: 'asc' | 'desc';
		/** Number of entries per page. */
		count?: number;
		/** Zero-based index of the first entry to return. */
		offset?: number;
		/** Filter by user's first and/or last name (URL-encoded). Required if startDate or endDate is used. */
		deletedBy?: string;
		/** Start of date range in ISO-8601 format (e.g. 2016-04-18T16:11:38Z). Required if deletedBy or endDate is used. */
		startDate?: string;
		/** End of date range in ISO-8601 format. Required if deletedBy or startDate is used. */
		endDate?: string;
	};
	'fs.trashTotalcount.get': Record<string, never>;
	'groups.create': {
		/** Name of the group. */
		displayName: string;
		/** Optional list of user IDs to include in the group. */
		members?: Array<string>;
	};
	'groups.delete': {
		/** Group ID. */
		groupId: string;
	};
	'groups.get': {
		/** The unique identifier of the group. */
		groupId: string;
	};
	'groups.list': {
		/** The 1‑based index of the first result to return (default is 1). */
		startIndex?: number;
		/** Maximum number of groups to return (default is 100). */
		count?: number;
		/** Filter expression for display name. Use SCIM filter syntax, e.g. `displayName sw "Mar"` to list groups whose names start with 'Mar'. */
		filter?: string;
	};
	'groups.replace': {
		/** Group ID. */
		groupId: string;
		displayName: string;
		members?: Array<string>;
	};
	'groups.update': {
		/** Group ID. */
		groupId: string;
		/** Must include `urn:ietf:params:scim:api:messages:2.0:PatchOp`. */
		schemas: Array<string>;
		/** Array of patch operations. */
		Operations: Array<{
			/** Operation to perform (add, remove, replace). */
			op: string;
			/** Path to the attribute being modified. */
			path?: string;
			/** Value to apply. */
			value?: Record<string, EgnyteJsonValue>;
		}>;
	};
	'hybridSearch.create': {
		/** Natural language search query */
		query: string;
		/** Weight given to semantic (vector) search vs keyword search (0=keyword only, 1=semantic only) */
		semanticWeight?: number;
		/** Restrict search to files under this folder path */
		folderPath?: string;
		/** Maximum number of results to return */
		limit?: number;
		/** List of file extensions to include (e.g. ["pdf","docx"]) */
		fileTypes?: Array<string>;
		/** Filter files modified on or after this ISO 8601 date */
		dateFrom?: string;
		/** Filter files modified on or before this ISO 8601 date */
		dateTo?: string;
		/** Filter by user ID of file creator */
		createdBy?: number;
		/** Filter by user ID of last modifier */
		modifiedBy?: number;
		/** Whether to include archived files in results */
		includeArchived?: boolean;
		/** Zero-based page number for pagination */
		page?: number;
		/** Number of results per page */
		size?: number;
	};
	'insights.files.list': {
		/** Restricts results to files within the specified folder path. */
		folder_path?: string;
	};
	'links.create': {
		/** Absolute path to the target file or folder. */
		path: string;
		/** Type of link: `file`, `folder`, or `upload`. */
		type: 'file' | 'folder' | 'upload';
		/** Who can access the link. */
		accessibility?: 'anyone' | 'password' | 'domain' | 'recipients';
		/** If true, uses domain-level defaults for accessibility. */
		useDefaultSettings?: boolean;
		/** If true, Egnyte sends the link via email to recipients. */
		send_email?: boolean;
		/** Array of email addresses (required if send_email is true). */
		recipients?: Array<string>;
		/** Personal message for link email. */
		message?: string;
		/** If true, sends a copy of the link email to the creator. */
		copy_me?: boolean;
		/** Whether to send notifications to the creator when the link is accessed. */
		notify?: boolean;
		/** If true, link always refers to the current version of the file. */
		link_to_current?: boolean;
		/** Link expiration date in YYYY-MM-DD format. */
		expiry_date?: string;
		/** Number of clicks before link expires (1-10). */
		expiry_clicks?: number;
		/** If true, appends the filename to the link URL. */
		add_file_name?: boolean;
		/** Password for password-protected links. */
		password?: string;
		/** Set to PREVIEW for preview-only link, or NONE for standard. */
		protection?: string;
		/** If true, each recipient's uploads are placed in a separate folder. */
		folder_per_recipient?: boolean;
	};
	'links.createWithDetails': {
		path: string;
		type: 'file' | 'folder' | 'upload';
		accessibility?: 'anyone' | 'password' | 'domain' | 'recipients';
		password?: string;
		expiry_date?: string;
		expiry_clicks?: number;
		notify?: boolean;
		link_to_current?: boolean;
		recipients?: Array<string>;
	};
	'links.delete': {
		/** The unique identifier of the link. */
		linkId: string;
	};
	'links.get': {
		/** The unique identifier of the link. */
		linkId: string;
	};
	'links.getDetails': {
		linkId: string;
	};
	'links.list': {
		path?: string;
		username?: string;
		created_before?: string;
		created_after?: string;
		type?: 'file' | 'folder';
		accessibility?: 'anyone' | 'password' | 'domain' | 'recipients';
		offset?: number;
		count?: number;
	};
	'links.listIds': {
		/** Return only links that point to this file or folder path. */
		path?: string;
		/** Return only links created by this username. */
		username?: string;
		/** Return only links created before this ISO‑8601 date. */
		created_before?: string;
		/** Return only links created after this ISO‑8601 date. */
		created_after?: string;
		/** Filter by link type: `file` or `folder`. */
		type?: 'file' | 'folder';
		/** Filter by accessibility: `anyone`, `password`, `domain`, or `recipients`. */
		accessibility?: 'anyone' | 'password' | 'domain' | 'recipients';
		/** Zero‑based index of the first link to return. */
		offset?: number;
		/** Maximum number of links to return (default and max 500). */
		count?: number;
	};
	'notes.create': {
		/** Path to the file or folder */
		path: string;
		/** Text of the comment */
		body: string;
	};
	'notes.deleteByNoteId': {
		noteId: string;
	};
	'notes.deleteByUUID': {
		/** The identification tag for the comment that should be deleted. */
		UUID: string;
	};
	'notes.getByNoteId': {
		noteId: string;
	};
	'notes.getByUUID': {
		/** The ID for the desired comment. */
		UUID: string;
	};
	'notes.list': {
		/** URL encoded path to the item for which you want to see the comments. If omitted, all comments for the domain are returned (admin only). */
		file?: string;
		/** Return comments after this ISO 8601 timestamp. */
		start_time?: string;
		/** Return comments before this ISO 8601 timestamp. */
		end_time?: string;
		/** Number of results to return. Maximum 100; defaults to 25. */
		count?: number;
		/** Zero-based index used to paginate the list of comments. Defaults to 0. */
		offset?: number;
	};
	'perms.create': {
		/** Full path to the folder (e.g., Shared/Documents). Do not include a leading slash. Forward slashes within the value are part of the path. */
		path: string;
		/** Map of username to permission level. */
		userPerms?: { [key: string]: EgnytePermissionLevelInput };
		/** Map of group name to permission level. */
		groupPerms?: { [key: string]: EgnytePermissionLevelInput };
		/** Whether this folder should inherit permissions from its parent. Only include when changing inheritance status. */
		inheritsPermissions?: boolean;
		/** Only valid when inheritsPermissions is false. When setting inheritsPermissions to false, whether to copy currently inherited permissions to this folder. */
		keepParentPermissions?: boolean;
	};
	'perms.get': {
		/** Full path to the folder (e.g., Shared/Documents). Do not include a leading slash. Forward slashes within the value are part of the path. */
		path: string;
	};
	'perms.user.get': {
		/** The username to get effective permissions for. */
		username: string;
		/** Absolute path to the folder (e.g., /Shared/Documents). */
		folder: string;
	};
	'procore.companyProjects.list': {
		/** Procore company ID */
		companyId: string;
	};
	'procore.sync.create': {
		/** Egnyte folder path (e.g. /Shared/folder) */
		folderPath: string;
		/** Comma-separated Procore folder paths to include (e.g. /01 Design Files,/03 Safety/01 Inbound). If omitted, the entire project is synced. */
		procoreFolderPaths?: string;
		/** Procore company ID */
		companyId: string;
		/** Procore project ID to sync */
		procoreProjectId: string;
	};
	'procore.sync.delete': {
		/** UUID of the synced project */
		syncId: string;
	};
	'procore.sync.get': {
		/** UUID of the synced project (e.g. 11111111-2222-3333-4444-555555555555) */
		syncId: string;
	};
	'procore.sync.list': Record<string, never>;
	'procore.sync.update': {
		/** UUID of the synced project */
		syncId: string;
		/** New sync type */
		syncOption: '2-way sync' | 'no sync';
		/** Comma-separated Procore folder paths. If omitted, the entire project is synced. */
		procoreFolderPaths?: string;
	};
	'projectFolders.create': {
		rootFolderId: string;
		name: string;
		description?: string;
		status: 'pending' | 'in-progress' | 'completed' | 'on-hold' | 'canceled';
		startDate?: string;
		completionDate?: string;
	};
	'projectFolders.get': {
		/** The project ID assigned when the project folder was created */
		projectId: string;
	};
	'projectFolders.list': {
		/** The 1‑based index of the first result (pagination) */
		startIndex?: number;
		/** Number of entries per page (max 100) */
		count?: number;
	};
	'properties.namespace.create': {
		/** Unique namespace identifier. */
		name: string;
		/** Visibility of the namespace. */
		scope: 'public' | 'protected' | 'private';
		/** Display name shown in the UI. */
		displayName?: string;
		/** Whether metadata is inherited by child items. */
		inheritable?: boolean;
		/** Scope type for the namespace. */
		metadataScopeType?: 'GLOBAL' | 'FOLDER_SCOPE' | 'DOCUMENT_TYPE';
		/** Folder IDs to associate (only when metadataScopeType is FOLDER_SCOPE). */
		associatedFolderIds?: Array<string>;
		/** Document type categories (required when metadataScopeType is DOCUMENT_TYPE). */
		documentTypes?: Array<
			| 'PDF'
			| 'DOCUMENT'
			| 'SPREADSHEET'
			| 'PRESENTATION'
			| 'IMAGE'
			| 'AUDIO_VIDEO'
			| 'TEXT_SOURCE_CODE'
			| 'GOOGLE_FILE'
			| 'EMAIL'
			| 'CAD'
			| 'ARCHIVE'
		>;
		/** Definitions of keys in the namespace. The object's property names are the key names. */
		keys: { [key: string]: EgnyteKeyCreateDefinitionInput };
	};
	'properties.namespace.delete': {
		namespaceName: string;
		/** Set to `Yes` to force delete a namespace that is in use. */
		forceDelete?: 'Yes';
	};
	'properties.namespace.get': {
		/** The namespace identifier. */
		namespaceName: string;
	};
	'properties.namespace.list': {
		/** Include folder association details in the response. */
		includeFolderAssociations?: boolean;
	};
	'properties.namespace.update': {
		namespaceName: string;
		/** Display name shown in the UI. */
		displayName?: string;
		/** Map of key names to priority values. */
		priorities?: { [key: string]: number };
		/** Folders to associate or dissociate. Do not combine with documentTypeAssociation. */
		folderAssociation?: {
			/** Folder IDs to associate. */
			associateFolderIds?: Array<string>;
			/** Folder IDs to dissociate. */
			dissociateFolderIds?: Array<string>;
		};
		/** Document types to associate or dissociate. Do not combine with folderAssociation. */
		documentTypeAssociation?: {
			/** Document types to associate. */
			associateDocumentTypes?: Array<string>;
			/** Document types to dissociate. */
			dissociateDocumentTypes?: Array<string>;
		};
	};
	'properties.namespaceKeys.create': {
		namespaceName: string;
		/** Name of the key to create. */
		key: string;
		type:
			| 'integer'
			| 'string'
			| 'decimal'
			| 'date'
			| 'enum'
			| 'labels'
			| 'multi_value_enum';
		displayName?: string;
		priority?: number;
		/** Tooltip description for the field. Must be between 20 and 200 characters. */
		helpText: string;
		data?: Array<string>;
		/** Only applies to `date`-type keys. Defaults to `false` (timezone-dependent) when omitted. Set to `true` to opt in to timezone-independent behavior. Cannot be reverted to `false` once set to `true`. */
		timezoneIndependent?: boolean;
	};
	'properties.namespaceKeys.delete': {
		namespaceName: string;
		keyName: string;
		/** Set to `Yes` to force delete a key that is in use. */
		forceDelete?: 'Yes';
	};
	'properties.namespaceKeys.update': {
		namespaceName: string;
		keyName: string;
		displayName?: string;
		/** Tooltip description for the field. If provided, must be between 20 and 200 characters. */
		helpText?: string;
		priority?: number;
		type?:
			| 'integer'
			| 'string'
			| 'decimal'
			| 'date'
			| 'enum'
			| 'labels'
			| 'multi_value_enum';
		data?: Array<string>;
		/** Only applies to `date`-type keys. Once set to `true`, cannot be changed back to `false`. */
		timezoneIndependent?: boolean;
	};
	'properties.namespaceKeysData.update': {
		/** Name of the namespace. */
		namespaceName: string;
		/** Name of the key. */
		keyName: string;
		/** Set to `Yes` to force delete data that is in use. */
		forceDelete?: 'Yes';
		body?: EgnytePortalProdPatchMetadataKeyDataV1RequestInput;
	};
	'properties.namespaceKeysData.updateMany': {
		/** Name of the namespace. */
		namespaceName: string;
		/** Set to `Yes` to force delete data that is in use. */
		forceDelete?: 'Yes';
		/** Array of objects specifying keys and data values to delete. */
		keyDataDeletions: Array<{
			/** Name of the key. */
			key: string;
			/** Enumerated values to delete. */
			data: Array<string>;
		}>;
	};
	'properties.projectTagCustomFields.create': {
		/** Display name (max 40 characters). The internal `name` key is auto-derived (lowercase, spaces → hyphens). */
		displayName: string;
		/** Data type for the field. `enum` = dropdown with single select; `multi_value_enum` = dropdown with multi select; `labels` = multi-value free-text field. */
		type:
			| 'string'
			| 'integer'
			| 'decimal'
			| 'date'
			| 'enum'
			| 'labels'
			| 'multi_value_enum';
		/** Predefined values. Required for `enum` and `multi_value_enum`. Optional for `labels`. Must not be provided for primitive types. */
		data?: Array<string>;
		/** Custom field description. Must be between 20 and 200 characters. */
		helpText: string;
		/** Display order in project settings (0–65535). Omitting appends the field last. */
		priority?: number;
		/** Only applies to `date`-type fields. When `true`, values must be UTC midnight milliseconds. Defaults to `false` (timezone-dependent) when omitted. Set to `true` to opt in to timezone-independent behavior. Cannot be reverted to `false` once set. */
		timezoneIndependent?: boolean;
	};
	'properties.projectTagCustomFields.delete': {
		/** The unique internal name of the custom field. */
		field_name: string;
		/** Set to `Yes` to force delete a custom field that is in use. */
		forceDelete?: 'Yes';
	};
	'properties.projectTagCustomFields.list': Record<string, never>;
	'properties.projectTagCustomFields.update': {
		/** The unique internal name of the custom field. */
		field_name: string;
		/** New display name (max 40 characters). */
		displayName?: string;
		/** Updated field description. If provided, must be between 20 and 200 characters. */
		helpText?: string;
		/** New display order (0–65535). Omitting leaves existing order unchanged. */
		priority?: number;
		/** Predefined values to set or append. For `enum`: new values replace existing values. For `multi_value_enum` and `labels`: new values are appended to existing values. */
		data?: Array<string>;
		/** Only applies to `date`-type fields. Once set to `true`, cannot be changed back to `false`. */
		timezoneIndependent?: boolean;
	};
	'properties.projectTagCustomFieldsData.update': {
		/** The unique internal name of the custom field. */
		field_name: string;
		/** Set to `Yes` to force delete a custom field that is in use. */
		forceDelete?: 'Yes';
		body: EgnytePortalProdPatchProjectCustomFieldDataV1RequestInput;
	};
	'scim.groups.create': {
		id?: string;
		displayName?: string;
		members?: Array<{
			value?: string;
			display?: string;
			username?: string;
		}>;
	};
	'scim.groups.get': {
		/** Group ID */
		groupId: string;
	};
	'scim.groups.replace': {
		/** Group ID */
		groupId: string;
		id?: string;
		displayName?: string;
		members?: Array<{
			value?: string;
			display?: string;
			username?: string;
		}>;
	};
	'scim.groups.update': {
		/** Group ID */
		groupId: string;
		Operations: Array<{
			op: string;
			path: string;
			/** Any value type. */
			value: EgnyteJsonValue;
		}>;
		schemas?: Array<string>;
	};
	'scim.users.create': {
		id?: number;
		userName?: string;
		externalId?: string;
		name?: {
			givenName?: string;
			familyName?: string;
		};
		emails?: Array<{
			value?: string;
			type?: string;
		}>;
		active?: boolean;
		groups?: Array<{
			value?: string;
			display?: string;
		}>;
	};
	'scim.users.get': {
		/** User ID */
		userId: string;
	};
	'scim.users.replace': {
		/** User ID */
		userId: string;
		id?: number;
		userName?: string;
		externalId?: string;
		name?: {
			givenName?: string;
			familyName?: string;
		};
		emails?: Array<{
			value?: string;
			type?: string;
		}>;
		active?: boolean;
		groups?: Array<{
			value?: string;
			display?: string;
		}>;
	};
	'scim.users.update': {
		/** User ID */
		userId: string;
		Operations: Array<{
			op: string;
			path: string;
			/** Any value type. */
			value: EgnyteJsonValue;
		}>;
		schemas?: Array<string>;
	};
	'search.list': {
		/** Search string (3–100 characters) */
		query: string;
		/** 0‑based index of the first result */
		offset?: number;
		/** Number of results per page (1–20) */
		count?: number;
		/** Limit search to a specific folder and its descendants (URL‑encoded path) */
		folder?: string;
		/** Return items modified before this ISO‑8601 timestamp */
		modified_before?: string;
		/** Return items modified after this ISO‑8601 timestamp */
		modified_after?: string;
		/** Return items uploaded before this ISO‑8601 timestamp */
		uploaded_before?: string;
		/** Return items uploaded after this ISO‑8601 timestamp */
		uploaded_after?: string;
		/** Restrict search to file or folder objects */
		type?: 'FILE' | 'FOLDER';
		/** Whether to include snippets in the results. */
		snippet_requested?: boolean;
		/** Field used for sorting */
		sort_by?: 'last_modified' | 'size' | 'name' | 'score';
		/** Sort direction */
		sort_direction?: 'ascending' | 'descending';
		/** Search files in specific fields. */
		file_query_fields?: 'ALL' | 'FILENAME' | 'COMMENTS' | 'CONTENT';
		/** Search folders in specific fields. */
		folder_query_fields?: 'ALL' | 'FOLDERNAME' | 'DESCRIPTION';
		/** Match all words or any word. */
		query_operator?: 'ANY' | 'ALL';
	};
	'search.query': {
		/** Keyword search string (3–100 characters). Either query or custom_metadata is required. */
		query?: string;
		offset?: number;
		count?: number;
		/** Limit results to items in this folder and its descendants. Do NOT URL-encode when using v2. */
		folder?: string;
		/** Limit results to items modified before this Unix timestamp in milliseconds. */
		modified_before?: number;
		/** Limit results to items modified after this Unix timestamp in milliseconds. */
		modified_after?: number;
		/** Limit results to items uploaded before this Unix timestamp in milliseconds. */
		uploaded_before?: number;
		/** Limit results to items uploaded after this Unix timestamp in milliseconds. */
		uploaded_after?: number;
		/** Filter by item type. */
		type?: 'FILE' | 'FOLDER' | 'ALL';
		/** Whether to include text snippets in results. */
		snippet_requested?: boolean;
		sort_by?: 'score' | 'last_modified' | 'size' | 'name';
		sort_direction?: 'ascending' | 'descending';
		query_operator?: 'ANY' | 'ALL';
		/** Search files in specific fields. */
		file_query_fields?: Array<'ALL' | 'FILENAME' | 'COMMENTS' | 'CONTENT'>;
		/** Search folders in specific fields. */
		folder_query_fields?: Array<'ALL' | 'FOLDERNAME' | 'DESCRIPTION'>;
		/** Array of document entry IDs to use as reference for similarity search. */
		mlt?: Array<string>;
		/** Array of text strings to use as reference for similarity search. */
		mltt?: Array<string>;
		/** Array of namespace names to include in results. */
		namespaces?: Array<string>;
		custom_metadata?: Array<{
			namespace: string;
			key: string;
			operator: string;
			/** Any value type. */
			value?: EgnyteJsonValue;
			range?: {
				/** Any value type. */
				start?: EgnyteJsonValue;
				/** Any value type. */
				end?: EgnyteJsonValue;
			};
			values?: Array<EgnyteJsonValue>;
		}>;
	};
	'search.queryBasic': {
		/** Item types to search. */
		type?: 'ALL' | 'FOLDER' | 'FILE';
		/** Find items with specific keys. */
		has_key?: Array<{
			/** Namespace identifier. */
			namespace: string;
			/** Key name. */
			key: string;
		}>;
		/** Find items where a key contains a specific value (substring match). */
		key_with_value?: Array<{
			/** Namespace identifier. */
			namespace: string;
			/** Key name. */
			key: string;
			/** Value to search for (substring match). */
			value: string;
		}>;
	};
	'sfdc.foldermap.get': {
		/** 18‑character Salesforce record ID */
		recordId: string;
	};
	'uploadRequests.create': {
		/** Name of the upload request. */
		name: string;
		/** Due date and time in ISO 8601 format. */
		dueDate: string;
		/** ID of the folder where uploaded files will be stored. */
		folderId: string;
		/** Template ID obtained from the List Templates endpoint. */
		templateId: string;
		/** Array of assignee objects. Each object must contain either `userId` (integer) for an internal user or `externalEmail` (string) for an external user — not both. */
		assignees: Array<EgnyteAssigneeInput>;
		/** Instructions displayed to assignees. Use the default instructions from the template or provide custom text. */
		assigneeInstructions: string;
	};
	'uploadRequests.templates.list': Record<string, never>;
	'users.create': {
		userName: string;
		externalId?: string;
		email: string;
		name: {
			givenName: string;
			familyName: string;
		};
		active: boolean;
		sendInvite?: boolean;
		language?: string;
		authType: string;
		userType: string;
		role?: string;
		idpUserId?: string;
		userPrincipalName?: string;
	};
	'users.delete': {
		/** The unique user id */
		id: number;
	};
	'users.get': {
		/** The unique user id */
		id: number;
	};
	'users.getCurrent': Record<string, never>;
	'users.list': {
		/** 1‑based index of the first search result. Defaults to 1. */
		startIndex?: number;
		/** Maximum number of users to return. Must be a non‑negative integer and defaults to 100. */
		count?: number;
		/** Filter expression to limit results to users matching specified attributes (e.g. `userName eq "john"`). Supported attributes include userName, email and externalId. */
		filter?: string;
	};
	'users.update': {
		/** The unique user id */
		id: number;
		email?: string;
		familyName?: string;
		givenName?: string;
		active?: boolean;
		sendInvite?: boolean;
		language?: string;
		authType?: string;
		userType?: string;
		role?: string;
		idpUserId?: string;
		userPrincipalName?: string;
	};
	'webhooks.create': {
		/** The HTTPS endpoint that will receive webhook notifications */
		url: string;
		/** One or more event types to subscribe to. Supported categories: `fs:*`, `link:*`, `comment:*`, `permission:*`, `meta:*`, `workflow:*`, `group:*`, `user:*`. Use a category wildcard (e.g. `fs:*`) to subscribe to all events in that category, or a specific event name (e.g. `fs:add_file`). If omitted,… */
		eventType?: Array<string>;
		/** Comma‑separated list of folder paths to scope the webhook. Maximum 100 paths. */
		path?: string;
		/** Optional header name used to send a custom authentication value with webhook requests */
		authHeader?: string;
		/** Optional value associated with `authHeader` */
		authHeaderValue?: string;
	};
	'webhooks.delete': {
		/** Identifier of the webhook to delete */
		webhookId: string;
	};
	'webhooks.get': {
		/** Identifier of the webhook */
		webhookId: string;
	};
	'webhooks.getStatus': {
		/** Identifier of the webhook */
		webhookId: string;
	};
	'webhooks.list': Record<string, never>;
	'webhooks.replace': {
		/** Identifier of the webhook to update */
		webhookId: string;
		/** The HTTPS endpoint where Egnyte will send event notifications */
		url: string;
		/** List of event types to subscribe to. Minimum 1 item if provided. Supported categories: `fs:*`, `link:*`, `comment:*`, `permission:*`, `meta:*`, `workflow:*`, `group:*`, `user:*`. Use a category wildcard (e.g. `fs:*`) or a specific event name (e.g. `fs:add_file`). */
		eventType?: Array<string>;
		/** Comma-separated list of folder paths to monitor. Maximum 100 paths. */
		path?: string;
		/** Webhook status */
		status?: 'enabled' | 'disabled';
		/** Custom authorization header value sent with webhook notifications */
		authHeader?: string;
		/** Optional value associated with `authHeader` */
		authHeaderValue?: string;
	};
	'webhooks.setStatus': {
		/** Identifier of the webhook */
		webhookId: string;
		/** The desired new status of the webhook */
		status: 'enabled' | 'disabled';
	};
	'workflows.cancel': {
		/** Identifier of the workflow to cancel */
		workflowId: string;
	};
	'workflows.create': {
		/** Name of the workflow */
		name: string;
		/** Identifier of the file on which the workflow is created */
		file: {
			groupId: string;
		};
		reasonForChange?: string;
		workflowType?: 'TODO' | 'APPROVAL' | 'REVIEW_APPROVE';
		steps: Array<{
			name: string;
			description?: string;
			type: 'TODO' | 'REVIEW' | 'APPROVAL';
			stepOptions: {
				assignees: Array<number>;
				minMustComplete?: number;
				dueDate?: string;
				signatureRequired?: boolean;
			};
		}>;
	};
	'workflows.get': {
		/** The unique workflow identifier */
		workflowId: string;
	};
	'workflows.list': {
		/** Return workflows created by a specific user */
		assignerId?: number;
		/** Return workflows assigned to a specific user */
		assigneeId?: number;
		/** Return workflows created on a specific file (groupId of the file) */
		groupId?: string;
		/** Filter workflows by status (NOT_STARTED, IN_PROGRESS, BEING_CANCELLED, CANCELLED, SUSPENDED, COMPLETED) */
		status?: string;
		/** Filter completed workflows by approval status (APPROVED, REJECTED) */
		completionStatus?: string;
		/** Maximum number of workflows to return. Defaults to 25 and must be between 1 and 25. */
		limit?: number;
		/** Zero‑based index used for pagination */
		offset?: number;
		/** Sort by NAME, CREATION_DATE, DUE_DATE, COMPLETION_DATE, WORKFLOW_STATUS or WORKFLOW_COMPLETION_STATUS. */
		sortBy?: string;
		/** Sort direction (ASC or DESC) */
		sortDirection?: string;
	};
	'workflows.tasks.list': {
		/** Filter tasks by status. Valid values are NOT_STARTED, IN_PROGRESS, BEING_CANCELLED, CANCELLED, SUSPENDED, APPROVED, REJECTED or COMPLETED. */
		status?: string;
		/** Maximum number of tasks to return per request. Defaults to 50 and must be between 1 and 50. */
		limit?: number;
		/** Zero‑based index used with limit to paginate results. Defaults to 0. */
		offset?: number;
		/** Field by which to sort results. Accepts NAME, DUE_DATE, STATUS or TASK_TYPE and defaults to DUE_DATE. */
		sortBy?: string;
		/** Sort direction. Either ASC or DESC. Defaults to ASC. */
		sortDirection?: string;
	};
	'workflows.tasksCompletionSignal.create': {
		/** Identifier of the workflow */
		workflowId: string;
		/** Identifier of the task to mark as completed */
		taskId: string;
	};
};

export type EgnyteOperationOutputs = {
	'ai.agentsAsk.create': EgnyteAskResponse;
	'ai.agentsAsk.getStatus': EgnyteAgentStatusResponse;
	'ai.agentsList.list': EgnyteListAgentsResponse200;
	'ai.assistant.getStatus': EgnyteAssistantStatusResponse;
	'ai.assistantAsk.create': EgnyteAssistantAskResponse;
	'ai.documentAsk.create': EgnyteAskDocumentResponse;
	'ai.documentSummary.create': EgnyteSummaryResponse;
	'audit.etmf.create': EgnyteAuditJobResponse;
	'audit.files.create': EgnyteAuditJobResponse;
	'audit.get': EgnyteAuditReportResponse | string;
	'audit.groups.create': EgnyteAuditJobResponse;
	'audit.jobs.get': EgnyteAuditJobStatusResponse;
	'audit.logins.create': EgnyteAuditJobResponse;
	'audit.permissions.create': EgnyteAuditJobResponse;
	'audit.qualityDocs.create': EgnyteAuditJobResponse;
	'audit.qualityDocsCategories.create': EgnyteAuditJobResponse;
	'audit.qualityDocsCourses.create': EgnyteAuditJobResponse;
	'audit.snapshotRestore.create': EgnyteAuditJobResponse;
	'audit.stream': EgnyteAuditStreamResponse;
	'audit.streamFiltered': EgnyteAuditStreamResponse;
	'audit.uploadRequests.create': EgnyteAuditJobResponse;
	'audit.users.create': EgnyteAuditJobResponse;
	'audit.workflowTemplates.create': EgnyteAuditJobResponse;
	'audit.workflows.create': EgnyteAuditJobResponse;
	'audit.workgroupSettings.create': EgnyteAuditJobResponse;
	'bookmarks.create': EgnyteBookmarkObject;
	'bookmarks.delete': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'bookmarks.get': EgnyteBookmarkObject;
	'bookmarks.list': EgnyteBookmarkListResponse;
	'controlledDocs.assignments.import': EgnyteImportResponse;
	'controlledDocs.documents.import': EgnyteImportResponse;
	'documentPortal.settings.get': EgnyteSettingsResponse;
	'documentPortal.workspaces.create': EgnyteCreateWorkspaceResponse;
	'documentPortal.workspaces.list': EgnyteWorkspacesListResponse;
	'egnyteSign.signatureRequests.cancel': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'egnyteSign.signatureRequests.create': EgnyteCreateSignatureRequestResponse200;
	'egnyteSign.signatureRequestsMyRequests.list': EgnyteListMySignatureRequestsResponse200;
	'egnyteSign.signatureRequestsSentRequests.list': EgnyteListSentSignatureRequestsResponse200;
	'egnyteSign.templates.get': EgnyteTemplateDetail;
	'egnyteSign.templates.list': EgnyteListSignTemplatesResponse200;
	'etmf.studies.list': EgnyteStudiesResponse;
	'etmf.studiesArtifacts.list': EgnyteArtifactsResponse;
	'etmf.studiesDocuments.create': EgnyteAddDocumentResponse;
	'etmf.studiesDocumentsListing.create': EgnyteDocumentsListResponse;
	'etmf.studiesFilingLevels.list': EgnyteFilingLevelsResponse;
	'events.cursor.get': EgnyteCursorResponse;
	'events.list':
		| EgnyteEventListResponse
		| {
				/** Egnyte accepted the call; it answered with no body. */ success: true;
		  };
	'events.listWithDetails':
		| EgnyteEventListResponse
		| {
				/** Egnyte accepted the call; it answered with no body. */ success: true;
		  };
	'files.delete': EgnyteDeleteResponse;
	'files.deleteById': EgnyteDeleteResponse;
	'files.download': FileOutput;
	'files.downloadById': FileOutput;
	'files.get': EgnyteFsMetadataResponse;
	'files.getById': EgnyteFsMetadataResponse;
	'files.getFolderStats': EgnyteFolderStatsResponse;
	'files.perform':
		| {
				path?: string | null;
				folder_id?: string | null;
				group_id?: string | null;
				lock_token?: string | null;
		  }
		| {
				/** Egnyte accepted the call; it answered with no body. */ success: true;
		  };
	'files.performById':
		| {
				path?: string | null;
				folder_id?: string | null;
				group_id?: string | null;
				lock_token?: string | null;
		  }
		| {
				/** Egnyte accepted the call; it answered with no body. */ success: true;
		  };
	'files.updateOptions': EgnytePortalProdPatchFolderOptionsV1Response200;
	'files.upload': EgnyteUploadResponse;
	'files.uploadChunk': EgnyteUploadResponse & {
		/** Upload ID to send with subsequent Egnyte chunks. */
		uploadId?: string | null;
	};
	'files.uploadChunkById': EgnyteUploadResponse & {
		/** Upload ID to send with subsequent Egnyte chunks. */
		uploadId?: string | null;
	};
	'fs.create':
		| {
				path?: string | null;
				folder_id?: string | null;
				group_id?: string | null;
				lock_token?: string | null;
		  }
		| {
				/** Egnyte accepted the call; it answered with no body. */ success: true;
		  };
	'fs.get': EgnyteFsMetadataResponse;
	'fs.idsFileProperties.get': EgnyteMetadataValuesResponse;
	'fs.idsFileProperties.replace': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'fs.idsFolderProperties.get': EgnyteMetadataValuesResponse;
	'fs.idsFolderProperties.replace': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'fs.trash.create':
		| EgnyteTrashActionResponse207
		| {
				/** Egnyte accepted the call; it answered with no body. */ success: true;
		  };
	'fs.trash.list': EgnyteListTrashV2Response200;
	'fs.trashTotalcount.get': EgnyteGetTrashTotalCountResponse200;
	'groups.create': EgnyteGroupResource;
	'groups.delete': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get': EgnyteGroupResource;
	'groups.list': EgnyteGroupListResponse;
	'groups.replace': EgnyteGroupResource;
	'groups.update': EgnyteGroupResource;
	'hybridSearch.create': EgnyteHybridSearchResponse;
	'insights.files.list': EgnytePortalProdGetInsightsFilesV1Response200;
	'links.create': EgnyteCreateLinkResponse;
	'links.createWithDetails': EgnyteCreateLinkResponse;
	'links.delete': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'links.get': EgnyteLinkObject;
	'links.getDetails': EgnyteLinkObject;
	'links.list': EgnyteLinkListV2Response;
	'links.listIds': EgnyteLinkListV1Response;
	'notes.create': EgnyteNoteObject;
	'notes.deleteByNoteId': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'notes.deleteByUUID': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'notes.getByNoteId': EgnyteNoteObject;
	'notes.getByUUID': EgnyteNoteObject;
	'notes.list': EgnyteNoteListResponse;
	'perms.create': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'perms.get': EgnyteGetFolderPermissionsV2Response200;
	'perms.user.get': EgnyteGetEffectivePermissionsForUserResponse200;
	'procore.companyProjects.list': EgnyteListProcoreProjectsResponse200;
	'procore.sync.create': EgnyteSyncFromDB;
	'procore.sync.delete': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'procore.sync.get': EgnyteSyncedProject;
	'procore.sync.list': EgnyteListSyncedProjectsResponse200;
	'procore.sync.update': EgnyteSyncFromDB;
	'projectFolders.create': EgnyteMarkFolderAsProjectResponse201;
	'projectFolders.get': EgnyteGetProjectDetailsResponse200;
	'projectFolders.list': EgnyteListProjectFoldersResponse200;
	'properties.namespace.create': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'properties.namespace.delete': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'properties.namespace.get': EgnyteNamespaceObject;
	'properties.namespace.list': EgnytePortalProdGetNamespacesV1Response200;
	'properties.namespace.update': EgnyteNamespaceObject;
	'properties.namespaceKeys.create': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'properties.namespaceKeys.delete': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'properties.namespaceKeys.update': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'properties.namespaceKeysData.update': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'properties.namespaceKeysData.updateMany': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'properties.projectTagCustomFields.create': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'properties.projectTagCustomFields.delete': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'properties.projectTagCustomFields.list': EgnyteCustomFieldsListResponse;
	'properties.projectTagCustomFields.update': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'properties.projectTagCustomFieldsData.update': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'scim.groups.create': EgnyteGroup;
	'scim.groups.get': EgnyteGroup;
	'scim.groups.replace': EgnyteGroup;
	'scim.groups.update': EgnyteGroup;
	'scim.users.create': EgnyteUser;
	'scim.users.get': EgnyteUser;
	'scim.users.replace': EgnyteUser;
	'scim.users.update': EgnyteUser;
	'search.list': EgnyteSearchV1GetResponse200;
	'search.query': EgnyteSearchV2PostResponse200;
	'search.queryBasic': EgnytePortalProdPostSearchMetadataV1Response200;
	'sfdc.foldermap.get': EgnyteSfdcFolderMap;
	'uploadRequests.create': EgnyteCreateUploadRequestResponse;
	'uploadRequests.templates.list': EgnyteListUploadRequestTemplatesResponse200;
	'users.create': EgnyteUserResource;
	'users.delete': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': EgnyteUserResource;
	'users.getCurrent': EgnyteUserInfo;
	'users.list': EgnyteUserListResponse;
	'users.update': EgnyteUserResource;
	'webhooks.create': EgnyteWebhookResponse;
	'webhooks.delete': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': EgnyteWebhookDetailResponse;
	'webhooks.getStatus': EgnyteWebhookStatusResponse;
	'webhooks.list': EgnyteListWebhooksResponse200;
	'webhooks.replace': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.setStatus': EgnyteWebhookStatusResponse;
	'workflows.cancel': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
	'workflows.create': EgnyteJsonValue;
	'workflows.get': EgnyteJsonValue;
	'workflows.list': EgnyteJsonValue;
	'workflows.tasks.list': EgnyteJsonValue;
	'workflows.tasksCompletionSignal.create': {
		/** Egnyte accepted the call; it answered with no body. */
		success: true;
	};
};
