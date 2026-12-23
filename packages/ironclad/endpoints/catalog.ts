// Generated with endpoints/operation-types.ts from Ironclad's OpenAPI spec:
// one entry per operation in ironclad-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { ironcladSchemaEntry } from './openapi-schema';
import { createIroncladOperation as op } from './operations';

export const ironcladEndpointsNested = {
	attributeSources: {
		launchWorkflow: op('attributeSources.launchWorkflow'),
		refreshWorkflow: op('attributeSources.refreshWorkflow'),
	},
	entities: {
		create: op('entities.create'),
		delete: op('entities.delete'),
		get: op('entities.get'),
		list: op('entities.list'),
		listIds: op('entities.listIds'),
		update: op('entities.update'),
	},
	entityRelationshipTypes: {
		list: op('entityRelationshipTypes.list'),
	},
	exports: {
		create: op('exports.create'),
		download: op('exports.download'),
		get: op('exports.get'),
	},
	obligationInstances: {
		list: op('obligationInstances.list'),
	},
	obligationTypes: {
		list: op('obligationTypes.list'),
	},
	obligations: {
		create: op('obligations.create'),
		delete: op('obligations.delete'),
		get: op('obligations.get'),
		list: op('obligations.list'),
		update: op('obligations.update'),
	},
	recordActions: {
		run: op('recordActions.run'),
	},
	recordAttachments: {
		create: op('recordAttachments.create'),
		delete: op('recordAttachments.delete'),
		download: op('recordAttachments.download'),
	},
	recordExports: {
		create: op('recordExports.create'),
		getStatus: op('recordExports.getStatus'),
	},
	recordGroupGrants: {
		add: op('recordGroupGrants.add'),
		list: op('recordGroupGrants.list'),
		remove: op('recordGroupGrants.remove'),
	},
	recordImports: {
		addDocument: op('recordImports.addDocument'),
		create: op('recordImports.create'),
		getPredictions: op('recordImports.getPredictions'),
	},
	recordUserGrants: {
		add: op('recordUserGrants.add'),
		list: op('recordUserGrants.list'),
		remove: op('recordUserGrants.remove'),
	},
	records: {
		create: op('records.create'),
		delete: op('records.delete'),
		downloadSpreadsheet: op('records.downloadSpreadsheet'),
		get: op('records.get'),
		list: op('records.list'),
		listIds: op('records.listIds'),
		listMetadata: op('records.listMetadata'),
		replace: op('records.replace'),
		update: op('records.update'),
	},
	scheduledSignatures: {
		create: op('scheduledSignatures.create'),
		delete: op('scheduledSignatures.delete'),
		update: op('scheduledSignatures.update'),
	},
	webhookSubscriptions: {
		create: op('webhookSubscriptions.create'),
		delete: op('webhookSubscriptions.delete'),
		get: op('webhookSubscriptions.get'),
		getVerificationKey: op('webhookSubscriptions.getVerificationKey'),
		list: op('webhookSubscriptions.list'),
		update: op('webhookSubscriptions.update'),
	},
	workflowApprovals: {
		list: op('workflowApprovals.list'),
		listRequests: op('workflowApprovals.listRequests'),
		update: op('workflowApprovals.update'),
	},
	workflowComments: {
		create: op('workflowComments.create'),
		get: op('workflowComments.get'),
		list: op('workflowComments.list'),
	},
	workflowDocuments: {
		create: op('workflowDocuments.create'),
		download: op('workflowDocuments.download'),
		list: op('workflowDocuments.list'),
		uploadSigned: op('workflowDocuments.uploadSigned'),
	},
	workflowEmailAttachments: {
		download: op('workflowEmailAttachments.download'),
	},
	workflowEmailThreads: {
		get: op('workflowEmailThreads.get'),
		list: op('workflowEmailThreads.list'),
	},
	workflowJobs: {
		create: op('workflowJobs.create'),
		get: op('workflowJobs.get'),
	},
	workflowParticipants: {
		list: op('workflowParticipants.list'),
	},
	workflowRoles: {
		listEligibleAssignees: op('workflowRoles.listEligibleAssignees'),
		updateAssignment: op('workflowRoles.updateAssignment'),
	},
	workflowSchemas: {
		get: op('workflowSchemas.get'),
		list: op('workflowSchemas.list'),
	},
	workflowSignatures: {
		cancel: op('workflowSignatures.cancel'),
		getStatus: op('workflowSignatures.getStatus'),
		send: op('workflowSignatures.send'),
		updateCustomStatus: op('workflowSignatures.updateCustomStatus'),
		updatePacket: op('workflowSignatures.updatePacket'),
	},
	workflowSigners: {
		delete: op('workflowSigners.delete'),
		list: op('workflowSigners.list'),
		remind: op('workflowSigners.remind'),
		update: op('workflowSigners.update'),
	},
	workflows: {
		cancel: op('workflows.cancel'),
		create: op('workflows.create'),
		get: op('workflows.get'),
		getTurnHistory: op('workflows.getTurnHistory'),
		list: op('workflows.list'),
		listIds: op('workflows.listIds'),
		pause: op('workflows.pause'),
		resume: op('workflows.resume'),
		revertToReview: op('workflows.revertToReview'),
		updateAttributes: op('workflows.updateAttributes'),
	},
} as const;

export const ironcladEndpointSchemas = {
	'attributeSources.launchWorkflow': ironcladSchemaEntry(
		'attributeSources.launchWorkflow',
	),
	'attributeSources.refreshWorkflow': ironcladSchemaEntry(
		'attributeSources.refreshWorkflow',
	),
	'entities.create': ironcladSchemaEntry('entities.create'),
	'entities.delete': ironcladSchemaEntry('entities.delete'),
	'entities.get': ironcladSchemaEntry('entities.get'),
	'entities.list': ironcladSchemaEntry('entities.list'),
	'entities.listIds': ironcladSchemaEntry('entities.listIds'),
	'entities.update': ironcladSchemaEntry('entities.update'),
	'entityRelationshipTypes.list': ironcladSchemaEntry(
		'entityRelationshipTypes.list',
	),
	'exports.create': ironcladSchemaEntry('exports.create'),
	'exports.download': ironcladSchemaEntry('exports.download'),
	'exports.get': ironcladSchemaEntry('exports.get'),
	'obligationInstances.list': ironcladSchemaEntry('obligationInstances.list'),
	'obligationTypes.list': ironcladSchemaEntry('obligationTypes.list'),
	'obligations.create': ironcladSchemaEntry('obligations.create'),
	'obligations.delete': ironcladSchemaEntry('obligations.delete'),
	'obligations.get': ironcladSchemaEntry('obligations.get'),
	'obligations.list': ironcladSchemaEntry('obligations.list'),
	'obligations.update': ironcladSchemaEntry('obligations.update'),
	'recordActions.run': ironcladSchemaEntry('recordActions.run'),
	'recordAttachments.create': ironcladSchemaEntry('recordAttachments.create'),
	'recordAttachments.delete': ironcladSchemaEntry('recordAttachments.delete'),
	'recordAttachments.download': ironcladSchemaEntry(
		'recordAttachments.download',
	),
	'recordExports.create': ironcladSchemaEntry('recordExports.create'),
	'recordExports.getStatus': ironcladSchemaEntry('recordExports.getStatus'),
	'recordGroupGrants.add': ironcladSchemaEntry('recordGroupGrants.add'),
	'recordGroupGrants.list': ironcladSchemaEntry('recordGroupGrants.list'),
	'recordGroupGrants.remove': ironcladSchemaEntry('recordGroupGrants.remove'),
	'recordImports.addDocument': ironcladSchemaEntry('recordImports.addDocument'),
	'recordImports.create': ironcladSchemaEntry('recordImports.create'),
	'recordImports.getPredictions': ironcladSchemaEntry(
		'recordImports.getPredictions',
	),
	'recordUserGrants.add': ironcladSchemaEntry('recordUserGrants.add'),
	'recordUserGrants.list': ironcladSchemaEntry('recordUserGrants.list'),
	'recordUserGrants.remove': ironcladSchemaEntry('recordUserGrants.remove'),
	'records.create': ironcladSchemaEntry('records.create'),
	'records.delete': ironcladSchemaEntry('records.delete'),
	'records.downloadSpreadsheet': ironcladSchemaEntry(
		'records.downloadSpreadsheet',
	),
	'records.get': ironcladSchemaEntry('records.get'),
	'records.list': ironcladSchemaEntry('records.list'),
	'records.listIds': ironcladSchemaEntry('records.listIds'),
	'records.listMetadata': ironcladSchemaEntry('records.listMetadata'),
	'records.replace': ironcladSchemaEntry('records.replace'),
	'records.update': ironcladSchemaEntry('records.update'),
	'scheduledSignatures.create': ironcladSchemaEntry(
		'scheduledSignatures.create',
	),
	'scheduledSignatures.delete': ironcladSchemaEntry(
		'scheduledSignatures.delete',
	),
	'scheduledSignatures.update': ironcladSchemaEntry(
		'scheduledSignatures.update',
	),
	'webhookSubscriptions.create': ironcladSchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.delete': ironcladSchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.get': ironcladSchemaEntry('webhookSubscriptions.get'),
	'webhookSubscriptions.getVerificationKey': ironcladSchemaEntry(
		'webhookSubscriptions.getVerificationKey',
	),
	'webhookSubscriptions.list': ironcladSchemaEntry('webhookSubscriptions.list'),
	'webhookSubscriptions.update': ironcladSchemaEntry(
		'webhookSubscriptions.update',
	),
	'workflowApprovals.list': ironcladSchemaEntry('workflowApprovals.list'),
	'workflowApprovals.listRequests': ironcladSchemaEntry(
		'workflowApprovals.listRequests',
	),
	'workflowApprovals.update': ironcladSchemaEntry('workflowApprovals.update'),
	'workflowComments.create': ironcladSchemaEntry('workflowComments.create'),
	'workflowComments.get': ironcladSchemaEntry('workflowComments.get'),
	'workflowComments.list': ironcladSchemaEntry('workflowComments.list'),
	'workflowDocuments.create': ironcladSchemaEntry('workflowDocuments.create'),
	'workflowDocuments.download': ironcladSchemaEntry(
		'workflowDocuments.download',
	),
	'workflowDocuments.list': ironcladSchemaEntry('workflowDocuments.list'),
	'workflowDocuments.uploadSigned': ironcladSchemaEntry(
		'workflowDocuments.uploadSigned',
	),
	'workflowEmailAttachments.download': ironcladSchemaEntry(
		'workflowEmailAttachments.download',
	),
	'workflowEmailThreads.get': ironcladSchemaEntry('workflowEmailThreads.get'),
	'workflowEmailThreads.list': ironcladSchemaEntry('workflowEmailThreads.list'),
	'workflowJobs.create': ironcladSchemaEntry('workflowJobs.create'),
	'workflowJobs.get': ironcladSchemaEntry('workflowJobs.get'),
	'workflowParticipants.list': ironcladSchemaEntry('workflowParticipants.list'),
	'workflowRoles.listEligibleAssignees': ironcladSchemaEntry(
		'workflowRoles.listEligibleAssignees',
	),
	'workflowRoles.updateAssignment': ironcladSchemaEntry(
		'workflowRoles.updateAssignment',
	),
	'workflowSchemas.get': ironcladSchemaEntry('workflowSchemas.get'),
	'workflowSchemas.list': ironcladSchemaEntry('workflowSchemas.list'),
	'workflowSignatures.cancel': ironcladSchemaEntry('workflowSignatures.cancel'),
	'workflowSignatures.getStatus': ironcladSchemaEntry(
		'workflowSignatures.getStatus',
	),
	'workflowSignatures.send': ironcladSchemaEntry('workflowSignatures.send'),
	'workflowSignatures.updateCustomStatus': ironcladSchemaEntry(
		'workflowSignatures.updateCustomStatus',
	),
	'workflowSignatures.updatePacket': ironcladSchemaEntry(
		'workflowSignatures.updatePacket',
	),
	'workflowSigners.delete': ironcladSchemaEntry('workflowSigners.delete'),
	'workflowSigners.list': ironcladSchemaEntry('workflowSigners.list'),
	'workflowSigners.remind': ironcladSchemaEntry('workflowSigners.remind'),
	'workflowSigners.update': ironcladSchemaEntry('workflowSigners.update'),
	'workflows.cancel': ironcladSchemaEntry('workflows.cancel'),
	'workflows.create': ironcladSchemaEntry('workflows.create'),
	'workflows.get': ironcladSchemaEntry('workflows.get'),
	'workflows.getTurnHistory': ironcladSchemaEntry('workflows.getTurnHistory'),
	'workflows.list': ironcladSchemaEntry('workflows.list'),
	'workflows.listIds': ironcladSchemaEntry('workflows.listIds'),
	'workflows.pause': ironcladSchemaEntry('workflows.pause'),
	'workflows.resume': ironcladSchemaEntry('workflows.resume'),
	'workflows.revertToReview': ironcladSchemaEntry('workflows.revertToReview'),
	'workflows.updateAttributes': ironcladSchemaEntry(
		'workflows.updateAttributes',
	),
} satisfies RequiredPluginEndpointSchemas<typeof ironcladEndpointsNested>;

export const ironcladEndpointMeta = {
	'attributeSources.launchWorkflow': {
		riskLevel: 'destructive',
		description:
			'Launches a workflow from a source object using a pre-existing workflow sync mapping. Currently only supports Coupa and Salesforce. OAuth Scope required: `public.workflows.createFromSource` This launches a workflow and may notify its configured participants.',
	},
	'attributeSources.refreshWorkflow': {
		riskLevel: 'write',
		description:
			'Refreshes a workflow from an attribute source configuration, such as a Coupa or Salesforce workflow sync mapping. OAuth Scope required: `public.workflows.updateFromSource`.',
	},
	'entities.create': {
		riskLevel: 'write',
		description:
			'Create a new entity. More details on creating an entity can be found in the Entity Overview (https://support.ironcladapp.com/hc/en-us/articles/28004816859543-Create-and-Manage-Entities) article. OAuth Scope required: `public.entities.createEntities`.',
	},
	'entities.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing entity. OAuth Scope required: `public.entities.deleteEntities`.',
	},
	'entities.get': {
		riskLevel: 'read',
		description:
			'View a specific entity and its associated data. OAuth Scope required: `public.entities.readEntities`.',
	},
	'entities.list': {
		riskLevel: 'read',
		description:
			'View all entities in the company, with filtering available via query parameters. OAuth Scope required: `public.entities.readEntities`.',
	},
	'entities.listIds': {
		riskLevel: 'read',
		description:
			'Returns only the identifiers of the entities you can access, without entity bodies or properties. Use this to determine which entities are visible to your credentials without paying the cost of a full entity listing. Filtering, sorting, and pagination behave the same as List All Entities (https://developer.ironcladapp.com/reference/list-all-entities), and the identifiers returned are the same ones that endpoint would return for the same parameters. Because each result contains only identifiers, `pageSize` may be set as high as 10000. OAuth Scope required: `public.entities.readEntities`.',
	},
	'entities.update': {
		riskLevel: 'write',
		description:
			"Update an entity's name, relationship type, and properties. More details on managing an entity can be found in the Entity Overview (https://support.ironcladapp.com/hc/en-us/articles/28004816859543-Create-and-Manage-Entities) article. OAuth Scope required: `public.entities.updateEntities`.",
	},
	'entityRelationshipTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all entity relationship types. For more information, see Entity Relationship Types (https://support.ironcladapp.com/hc/en-us/articles/28005038398231-Create-Manage-Relationship-Types-and-Entity-Properties). OAuth Scope required: `public.entities.readRelationshipTypes`.',
	},
	'exports.create': {
		riskLevel: 'write',
		description:
			'Submit a request to generate a new data export. OAuth Scope required: `public.export.createReports` The Data Export feature is part of the paid Security & Data Pro add-on. Contact your Ironclad account representative for more information about purchasing this package. Requires the Security & Data Pro add-on for covered export types.',
	},
	'exports.download': {
		riskLevel: 'read',
		description:
			'Download completed file produced by the export job. OAuth Scope required: `public.export.readReports` The Data Export feature is part of the paid Security & Data Pro add-on. Contact your Ironclad account representative for more information about purchasing this package. Requires the Security & Data Pro add-on for covered export types.',
	},
	'exports.get': {
		riskLevel: 'read',
		description:
			'View the status of an export job using the job id returned during job creation. OAuth Scope required: `public.export.readReports` The Data Export feature is part of the paid Security & Data Pro add-on. Contact your Ironclad account representative for more information about purchasing this package. Requires the Security & Data Pro add-on for covered export types.',
	},
	'obligationInstances.list': {
		riskLevel: 'read',
		description:
			'List the instances (occurrences) of a source obligation, ordered by due date with undated instances last. Every item has `obligationType` `OCCURRENCE`. Recurring occurrences are generated automatically by Ironclad; triggered occurrences are recorded with Create an Obligation. Requires triggered obligations to be enabled for your account. OAuth Scope required: `public.obligations.readObligations`.',
	},
	'obligationTypes.list': {
		riskLevel: 'read',
		description:
			'Returns all obligation types. For more information, see Obligation Types (https://support.ironcladapp.com/hc/en-us/articles/41818015138839-Obligation-Types). OAuth Scope required: `public.obligations.readTypes`.',
	},
	'obligations.create': {
		riskLevel: 'write',
		description:
			"Create an obligation. This endpoint has two modes. Standalone obligation — omit `sourceObligationId`. Creates an obligation on the contract given by `parentId`. Do not send `status`, `dueDate`, `assigneeUserId`, or `description`; those apply only to instances (see below). Triggered instance — set `sourceObligationId` to an existing source obligation that is configured for triggered occurrences. This records a new occurrence of that obligation (for example, when its triggering condition is met). In this mode `status`, `dueDate`, and `assigneeUserId` are required; `description` is optional; `parentId` is optional and, if sent, must match the source obligation's contract; and `obligationTypeKey` may be omitted (it is inherited from the source obligation, and must match it if sent). Creating instances requires triggered obligations to be enabled for your account. An obligation's recurrence `cadence` is configured in the Ironclad app and cannot be set through this API. Instances created here are always `TRIGGERED` occurrences; recurring occurrences are generated automatically by Ironclad. See the `ObligationModel` schema for the full source/occurrence model. OAuth Scope required: `public.obligations.createObligations`.",
	},
	'obligations.delete': {
		riskLevel: 'destructive',
		description:
			"Delete an obligation. Accepts the ID or Ironclad ID of an obligation. Triggered instances are deleted directly. A recurring instance cannot be deleted on its own — it would be regenerated — so the API returns `409` with the parent obligation's ID in `sourceObligationId`; delete the parent source obligation to remove it. OAuth Scope required: `public.obligations.deleteObligations`.",
	},
	'obligations.get': {
		riskLevel: 'read',
		description:
			'View a specific obligation and its associated data. The response distinguishes a source obligation from an instance (occurrence) via the `obligationType` field; see the `ObligationModel` schema. OAuth Scope required: `public.obligations.readObligations`.',
	},
	'obligations.list': {
		riskLevel: 'read',
		description:
			"View all source obligations in the company, with filtering available via query parameters. Set `include` to `occurrences` to also return each source obligation's first occurrences; list all of a source obligation's occurrences with List Obligation Instances. OAuth Scope required: `public.obligations.readObligations`.",
	},
	'obligations.update': {
		riskLevel: 'write',
		description:
			'Update an existing obligation. The path `id` identifies the obligation to update. `name`, `obligationTypeKey`, `addProperties`, and `removeProperties` can be updated on any obligation. `status`, `dueDate`, `assigneeUserId`, and `description` can be changed only on instances (occurrences of a source obligation) and are rejected on source obligations; to edit an instance, include its `sourceObligationId` in the body so the path `id` is treated as an instance. `dueDate` cannot be changed on recurring instances. At least one updatable field must be supplied. OAuth Scope required: `public.obligations.updateObligations`.',
	},
	'recordActions.run': {
		riskLevel: 'destructive',
		description:
			'Runs an action on the contract. It supports lifecycle actions such as activating a contract. OAuth Scope required: `public.records.applyContractAction`.',
	},
	'recordAttachments.create': {
		riskLevel: 'write',
		description:
			'Create an attachment on a specified record at the specified attachment key. OAuth Scope required: `public.records.createAttachments`.',
	},
	'recordAttachments.delete': {
		riskLevel: 'destructive',
		description:
			'Remove an attachment associated with a specific record. OAuth Scope required: `public.records.deleteAttachments`.',
	},
	'recordAttachments.download': {
		riskLevel: 'read',
		description:
			'View an attachment associated with a specific record. OAuth Scope required: `public.records.readAttachments`.',
	},
	'recordExports.create': {
		riskLevel: 'write',
		description:
			'Create an asynchronous export job for a records report, filtered by record types and properties. Returns an export ID that can be polled for status and a signed download URL. Prefer this over the synchronous `GET /records/export` for large exports, which can time out. OAuth Scope required: `public.records.readRecords` Requires the Security & Data Pro add-on for covered export types.',
	},
	'recordExports.getStatus': {
		riskLevel: 'read',
		description:
			'Poll the status of a previously created async records export. When the export is complete, the response includes a signed `downloadUrl` (valid for 15 minutes; see `expiresAt`) to stream the file directly. The export is scoped to the user who created it. OAuth Scope required: `public.records.readRecords` Requires the Security & Data Pro add-on for covered export types.',
	},
	'recordGroupGrants.add': {
		riskLevel: 'destructive',
		description:
			"Gives groups access to a record, or changes the access they already have. If any group in the request can't be given access, nothing is changed. This changes only the group's access to this record, not the group's own permissions. Records that belong to a workflow that is still in progress (active or paused) can't be updated here, because the workflow overwrites changes made to the record. These requests get a `400` with code `INVALID_STATE`. Update the workflow instead, or update the record after the workflow completes. See Workflows and Records (https://developer.ironcladapp.com/docs/workflows-and-records). Requests must act as a user: use a user's OAuth token, or a company token with the `x-as-user-id` or `x-as-user-email` header. OAuth Scope required: `public.records.updateRecordPermissions`.",
	},
	'recordGroupGrants.list': {
		riskLevel: 'read',
		description:
			"Lists the groups that have been given access to a record, with their access level. Requires the company to have record permissions via the API turned on. Requests must act as a user: use a user's OAuth token, or a company token with the `x-as-user-id` or `x-as-user-email` header. OAuth Scope required: `public.records.readRecords`.",
	},
	'recordGroupGrants.remove': {
		riskLevel: 'destructive',
		description:
			"Removes a group's access to a record. This changes only the group's access to this record, not the group's own permissions. Use this to remove access left behind for deleted groups. Records that belong to a workflow that is still in progress (active or paused) can't be updated here, because the workflow overwrites changes made to the record. These requests get a `400` with code `INVALID_STATE`. Update the workflow instead, or update the record after the workflow completes. See Workflows and Records (https://developer.ironcladapp.com/docs/workflows-and-records). Requests must act as a user: use a user's OAuth token, or a company token with the `x-as-user-id` or `x-as-user-email` header. OAuth Scope required: `public.records.updateRecordPermissions`.",
	},
	'recordImports.addDocument': {
		riskLevel: 'destructive',
		description:
			'Upload a file to an existing import and create a record with smart import and predictions. Provide none of recordType, newRecordTypeId, or newRecordTypeDisplayName to default to Imported type. OAuth Scope required: `public.records.createSmartImportRecords` Starts an import job that can use the company’s Smart Import credit allowance.',
	},
	'recordImports.create': {
		riskLevel: 'destructive',
		description:
			'Upload a file to create a record with smart import and predictions. Provide none of recordType, newRecordTypeId, or newRecordTypeDisplayName to default to Imported type. OAuth Scope required: `public.records.createSmartImportRecords` Starts an import job that can use the company’s Smart Import credit allowance.',
	},
	'recordImports.getPredictions': {
		riskLevel: 'read',
		description:
			'Retrieve status of predictions of specific smart import record or all records in an import, one of Record Id or Import Id is required. OAuth Scope required: `public.records.readSmartImportRecords`.',
	},
	'recordUserGrants.add': {
		riskLevel: 'destructive',
		description:
			"Gives people access to a record, or changes the access they already have. Identify each person by user ID or email. If anyone in the request can't be given access, nothing is changed. Records that belong to a workflow that is still in progress (active or paused) can't be updated here, because the workflow overwrites changes made to the record. These requests get a `400` with code `INVALID_STATE`. Update the workflow instead, or update the record after the workflow completes. See Workflows and Records (https://developer.ironcladapp.com/docs/workflows-and-records). Requests must act as a user: use a user's OAuth token, or a company token with the `x-as-user-id` or `x-as-user-email` header. OAuth Scope required: `public.records.updateRecordPermissions`.",
	},
	'recordUserGrants.list': {
		riskLevel: 'read',
		description:
			"Lists the people who have been given direct access to a record, with their access level. Doesn't include access people get from their group membership, role, or from a parent record. Removing someone from your company doesn't remove their direct access. It stays listed here with `email` set to `null`, and applies again if they're added back to your company. Remove it with `DELETE /records/{id}/user-grants/{userId}`. Requires the company to have record permissions via the API turned on. Requests must act as a user: use a user's OAuth token, or a company token with the `x-as-user-id` or `x-as-user-email` header. OAuth Scope required: `public.records.readRecords`.",
	},
	'recordUserGrants.remove': {
		riskLevel: 'destructive',
		description:
			"Removes a person's direct access to a record. Access they get through a group or their role doesn't change. Use this to remove access left behind for people who have left your company. Records that belong to a workflow that is still in progress (active or paused) can't be updated here, because the workflow overwrites changes made to the record. These requests get a `400` with code `INVALID_STATE`. Update the workflow instead, or update the record after the workflow completes. See Workflows and Records (https://developer.ironcladapp.com/docs/workflows-and-records). Requests must act as a user: use a user's OAuth token, or a company token with the `x-as-user-id` or `x-as-user-email` header. OAuth Scope required: `public.records.updateRecordPermissions`.",
	},
	'records.create': {
		riskLevel: 'write',
		description:
			"Create a contract record by specifying its intended metadata properties. See more documentation (https://developer.ironcladapp.com/docs/create-a-record-1) on creating a record. If a request to create a record times out, check whether the record was created before you send it again. Otherwise you may end up with two records. To give groups or users access to the new record, call `POST /records/{id}/group-grants` or `POST /records/{id}/user-grants` after it's created. OAuth Scope required: `public.records.createRecords`.",
	},
	'records.delete': {
		riskLevel: 'destructive',
		description:
			'Delete an existing record. OAuth Scope required: `public.records.deleteRecords`.',
	},
	'records.downloadSpreadsheet': {
		riskLevel: 'read',
		description:
			'Export a records report with filtering available via query parameters. OAuth Scope required: `public.records.readRecords`.',
	},
	'records.get': {
		riskLevel: 'read',
		description:
			'View a specific record and its associated data. OAuth Scope required: `public.records.readRecords`.',
	},
	'records.list': {
		riskLevel: 'read',
		description:
			'View all records in the company, with filtering available via query parameters. OAuth Scope required: `public.records.readRecords`.',
	},
	'records.listIds': {
		riskLevel: 'read',
		description:
			'Returns only the identifiers of the records you can access, without record bodies or properties. Use this to determine which records are visible to your credentials without paying the cost of a full record listing. Filtering, sorting, and pagination behave the same as List All Records (https://developer.ironcladapp.com/reference/list-all-records), and the identifiers returned are the same ones that endpoint would return for the same parameters. Because each result contains only identifiers, `pageSize` may be set as high as 10000. OAuth Scope required: `public.records.readRecords`.',
	},
	'records.listMetadata': {
		riskLevel: 'read',
		description:
			'View the schema associated with contract records, including available record types and metadata properties. OAuth Scope required: `public.records.readSchemas`.',
	},
	'records.replace': {
		riskLevel: 'write',
		description:
			"Update an existing record with a new set of metadata. Records that belong to a workflow that is still in progress (active or paused) can't be updated here, because the workflow overwrites changes made to the record. These requests get a `400` with code `INVALID_STATE`. Update the workflow instead, or update the record after the workflow completes. See Workflows and Records (https://developer.ironcladapp.com/docs/workflows-and-records). OAuth Scope required: `public.records.updateRecords`.",
	},
	'records.update': {
		riskLevel: 'write',
		description:
			"Update specific fields on a record. Records that belong to a workflow that is still in progress (active or paused) can't be updated here, because the workflow overwrites changes made to the record. These requests get a `400` with code `INVALID_STATE`. Update the workflow instead, or update the record after the workflow completes. See Workflows and Records (https://developer.ironcladapp.com/docs/workflows-and-records). OAuth Scope required: `public.records.updateRecords`.",
	},
	'scheduledSignatures.create': {
		riskLevel: 'destructive',
		description:
			'Schedule a signature request to be sent out for signature. The workflow must be on the Sign step and not yet out for signature. OAuth Scope required: `public.workflows.scheduleSendSignatureRequest`.',
	},
	'scheduledSignatures.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a scheduled signature request. The workflow must be on the Sign step and not yet out for signature. OAuth Scope required: `public.workflows.deleteScheduledSignatureRequest`.',
	},
	'scheduledSignatures.update': {
		riskLevel: 'destructive',
		description:
			'Update a scheduled signature request. The workflow must be on the Sign step and not yet out for signature. OAuth Scope required: `public.workflows.updateScheduledSignatureRequest`.',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Creates a webhook for the specified events. Send separate requests if you need to create webhooks for multiple target URLs. Each target URL may only have one active registration. OAuth Scope required: `public.webhooks.createWebhooks`.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a specific webhook. OAuth Scope required: `public.webhooks.deleteWebhooks`.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'read',
		description:
			'View the data associated with a specific webhook. OAuth Scope required: `public.webhooks.readWebhooks`.',
	},
	'webhookSubscriptions.getVerificationKey': {
		riskLevel: 'read',
		description:
			'View the verification key for webhook security implementations.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			'View all webhooks associated with a specific company with filtering available via query parameters. OAuth Scope required: `public.webhooks.readWebhooks`.',
	},
	'webhookSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Update the data associated with a specific webhook. OAuth Scope required: `public.webhooks.updateWebhooks`.',
	},
	'workflowApprovals.list': {
		riskLevel: 'read',
		description:
			'Returns a list of approvals for the workflow. The `approvalGroups` property will display only triggered approvals (i.e. conditional approvals that have not been triggered will not appear). OAuth Scope required: `public.workflows.readApprovals`.',
	},
	'workflowApprovals.listRequests': {
		riskLevel: 'read',
		description:
			'Returns a list of approval requests that have taken place on the workflow. OAuth Scope required: `public.workflows.readApprovals`.',
	},
	'workflowApprovals.update': {
		riskLevel: 'destructive',
		description:
			"Updates the status of an approval to the specified value. Approval statuses can only be updated during the Review step and when a given approval group is active (when it is that group's turn to approve). OAuth Scope required: `public.workflows.updateApprovals`.",
	},
	'workflowComments.create': {
		riskLevel: 'write',
		description:
			"Creates a comment in the specified workflow's activity feed. OAuth Scope required: `public.workflows.createComments`.",
	},
	'workflowComments.get': {
		riskLevel: 'read',
		description:
			'Return a single comment for a specified workflow. OAuth Scope required: `public.workflows.readComments`.',
	},
	'workflowComments.list': {
		riskLevel: 'read',
		description:
			'Return a list of comments on a workflow. OAuth Scope required: `public.workflows.readComments`.',
	},
	'workflowDocuments.create': {
		riskLevel: 'write',
		description:
			'Create a document in the specified workflow attribute. If a document key to an existing draft document is provided, the new file will be uploaded as a new version of the existing document. For all other non-draft documents and when document key is absent, this operation will only append the new document to the document attribute array. Please note that to upload a signed document, reference the Create a Signed Document on a Workflow (https://developer.ironcladapp.com/reference/workflow-upload-signed-document) endpoint. OAuth Scope required: `public.workflows.createDocuments`.',
	},
	'workflowDocuments.download': {
		riskLevel: 'read',
		description:
			'Download a document associated with a specific workflow via a reference to its document key. OAuth Scope required: `public.workflows.readDocuments`.',
	},
	'workflowDocuments.list': {
		riskLevel: 'read',
		description:
			'Retrieve all documents from a workflow that are included and excluded from the signature packet. OAuth Scope required: `public.workflows.readDocuments`.',
	},
	'workflowDocuments.uploadSigned': {
		riskLevel: 'destructive',
		description:
			'Upload a fully or partially signed document to a specified workflow that is in sign step. OAuth Scope required: `public.workflows.uploadSignedDocuments`.',
	},
	'workflowEmailAttachments.download': {
		riskLevel: 'read',
		description:
			'Retrieve an attachment from the specified email thread. OAuth Scope required: `public.workflows.readEmailCommunications`.',
	},
	'workflowEmailThreads.get': {
		riskLevel: 'read',
		description:
			'List a single email thread for a specified workflow. OAuth Scope required: `public.workflows.readEmailCommunications`.',
	},
	'workflowEmailThreads.list': {
		riskLevel: 'read',
		description:
			'List all email threads in the specified workflow. OAuth Scope required: `public.workflows.readEmailCommunications`.',
	},
	'workflowJobs.create': {
		riskLevel: 'destructive',
		description:
			'Launch a new Workflow asynchronously for non-blocking performance, which is helpful when/if you provide files to the Workflow. OAuth Scope required: `public.workflows.createWorkflows` This launches a workflow and may notify its configured participants.',
	},
	'workflowJobs.get': {
		riskLevel: 'read',
		description:
			'Check the status of a Workflow you created while using the Create a Workflow Async (https://developer.ironcladapp.com/reference/create-a-workflow-sync-vs-async#create-a-new-workflow-async) route. OAuth Scope required: `public.workflows.createWorkflows`.',
	},
	'workflowParticipants.list': {
		riskLevel: 'read',
		description:
			'Returns a list of workflow participants. OAuth Scope required: `public.workflows.readParticipants`.',
	},
	'workflowRoles.listEligibleAssignees': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of users eligible to be assigned to the specified role on the workflow along with the user ID of current assignee if a user is already assigned to the role. OAuth Scope required: `public.workflows.readRoleAssignees`.',
	},
	'workflowRoles.updateAssignment': {
		riskLevel: 'destructive',
		description:
			'Updates the assignment of the specified role (e.g. Archiver, Signature Coordinator, etc.) on the workflow to a new user. The new assignee must be eligible to be assigned to the role per the workflow definition configured in workflow designer. Note: If a role is assigned to another role in the workflow configuration, the new assignee will be assigned to both roles. OAuth Scope required: `public.workflows.updateRoleAssignment`.',
	},
	'workflowSchemas.get': {
		riskLevel: 'read',
		description:
			"Returns the fields used in the workflow's launch form. OAuth Scope required: `public.workflows.readSchemas`.",
	},
	'workflowSchemas.list': {
		riskLevel: 'read',
		description:
			"Returns a list of workflow schemas. Each schema specifies the fields used in the workflow's launch form. OAuth Scope required: `public.workflows.readSchemas`.",
	},
	'workflowSignatures.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a signature request that was out for signature. OAuth Scope required: `public.workflows.cancelSignatureRequests`.',
	},
	'workflowSignatures.getStatus': {
		riskLevel: 'read',
		description:
			'Returns information about a workflow in the sign step. OAuth Scope required: `public.workflows.readSignStatus` NOTE: The workflow must be in the sign step to access this route.',
	},
	'workflowSignatures.send': {
		riskLevel: 'destructive',
		description:
			'Send a signature request. OAuth Scope required: `public.workflows.sendSignatureRequests` Note: You can only send a packet out for signature if all signers have an associated signature or initials tag (tag requirements are dependent on the signature provider).',
	},
	'workflowSignatures.updateCustomStatus': {
		riskLevel: 'destructive',
		description:
			'Inbound webhook endpoint for Bring Your Own Signature Provider (BYOSP) middleware. The customer-built middleware posts signature lifecycle events here so Ironclad can update the corresponding signature request and fire workflow events. OAuth Scope required: `public.signatureRequests.updateRequest` Returns `204 No Content` on success. Idempotent — once an envelope has reached `completed` or `voided`, subsequent pushes are no-ops.',
	},
	'workflowSignatures.updatePacket': {
		riskLevel: 'destructive',
		description:
			"Update a workflow's signature packet by moving documents into it, moving documents out of it, or reordering documents within it. The request body specifies which workflow documents should be in the signature packet and their order. Documents in the request but not currently in the signature packet will be moved into it. Documents currently in the signature packet but not in the request will be moved out of it. Note: Only editable file types (.doc, .docx, .pdf) can be included in the signature packet. Restrictions: - Workflow must be at Review stage - All document keys must be valid editable documents on the workflow OAuth Scope required: `public.workflows.updateSignaturePacket`.",
	},
	'workflowSigners.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a signer from a signature packet, as specified by the `signerRoleName` parameter. OAuth Scope required: `public.workflows.deleteSigners` NOTE: Removing a signer will cancel the current packet that is out collecting signatures.',
	},
	'workflowSigners.list': {
		riskLevel: 'read',
		description:
			'Returns a list of workflow signers and the status of their signature. OAuth Scope required: `public.workflows.readSignatures`.',
	},
	'workflowSigners.remind': {
		riskLevel: 'destructive',
		description:
			'Send a reminder email to a signer that a signature is needed. OAuth Scope required: `public.workflows.remindSigners` NOTE: You can only send a reminder after the signature packet has been sent out for signature. Also, if using Adobe Sign as your signature provider, reminding a signer reminds all unsigned signers.',
	},
	'workflowSigners.update': {
		riskLevel: 'destructive',
		description:
			"Reassign a signer or edit an external signer's name or email, as specified by the `signerRoleName` parameter. The original signer will receive an email that the packet has been reassigned if it was sent out for signature. OAuth Scope required: `public.workflows.updateSigners` NOTE: Editing a signer will not cancel a signature request unless your configured signature provider is Adobe Sign. Also, you cannot update a signer that has already signed via the API for any signature provider.",
	},
	'workflows.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel a workflow. OAuth Scope required: `public.workflows.cancel`.',
	},
	'workflows.create': {
		riskLevel: 'destructive',
		description:
			'Launch a new Workflow synchronously. OAuth Scope required: `public.workflows.createWorkflows` This launches a workflow and may notify its configured participants.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description:
			'View the data associated with a specific workflow. OAuth Scope required: `public.workflows.readWorkflows`.',
	},
	'workflows.getTurnHistory': {
		riskLevel: 'read',
		description:
			'An array of objects for each turn on a workflow. OAuth Scope required: `public.workflows.readTurnHistory`.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description:
			'List all workflows in your Ironclad account. OAuth Scope required: `public.workflows.readWorkflows`.',
	},
	'workflows.listIds': {
		riskLevel: 'read',
		description:
			'Returns only the identifiers of the workflows you can access, without workflow bodies, schemas, or attributes. Use this to determine which workflows are visible to your credentials without paying the cost of a full workflow listing. Filtering and pagination behave the same as List All Workflows (https://developer.ironcladapp.com/reference/list-all-workflows). Because each result contains only identifiers, `pageSize` may be set as high as 10000. Results are always ordered by when the workflow was last updated; `sortDirection` controls only the direction. This endpoint reflects indexed workflow visibility and does not load each workflow individually, so in rare cases it may list a workflow whose full representation is temporarily unavailable from List All Workflows (https://developer.ironcladapp.com/reference/list-all-workflows). OAuth Scope required: `public.workflows.readWorkflows`.',
	},
	'workflows.pause': {
		riskLevel: 'destructive',
		description:
			'Pause an active workflow. OAuth Scope required: `public.workflows.pauseAndResume`.',
	},
	'workflows.resume': {
		riskLevel: 'destructive',
		description:
			'Resume a paused Workflow. OAuth Scope required: `public.workflows.pauseAndResume`.',
	},
	'workflows.revertToReview': {
		riskLevel: 'destructive',
		description:
			'Reverts a workflow to the Review step. Only workflows sourced from Workflow Designer and in the Sign step can be reverted. OAuth Scope required: `public.workflows.revertToReview`.',
	},
	'workflows.updateAttributes': {
		riskLevel: 'write',
		description:
			'The workflow must be in the Review step in order for its data to be updated. Use the `remove` action to clear field values and the `set` action to add or modify values. Form validation is enforced; required fields cannot be removed and any required fields triggered by conditions must be populated. Note: This endpoint does not support updating document/file type attributes. To manage documents, use the Create a Document on a Workflow (https://developer.ironcladapp.com/reference/create-a-workflow-document) and Update Signature Packet on a Workflow (https://developer.ironcladapp.com/reference/update-workflow-signature-packet) endpoints. OAuth Scope required: `public.workflows.updateWorkflows`.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof ironcladEndpointsNested>;
