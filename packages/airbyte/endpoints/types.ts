import { z } from 'zod';

const numeric = z.union([z.number(), z.string()]);
const modelWorkspaceResponse1 = z.looseObject({
	workspaceId: z.string().nullish(),
	name: z.string().nullish(),
	dataResidency: z.string().nullish(),
});
const modelWorkspacesResponse = z.looseObject({
	previous: z.string().nullish(),
	next: z.string().nullish(),
	data: z
		.union([z.array(modelWorkspaceResponse1), modelWorkspaceResponse1])
		.nullish(),
});
const modelJobResponse1 = z.looseObject({
	jobId: numeric.nullish(),
	status: z.string().nullish(),
	jobType: z.string().nullish(),
	startTime: z.string().nullish(),
	connectionId: z.string().nullish(),
	lastUpdatedAt: z.string().nullish(),
	duration: z.string().nullish(),
	bytesSynced: numeric.nullish(),
	rowsSynced: numeric.nullish(),
	id: z.string().nullish(),
});
const modelJobsResponse = z.looseObject({
	previous: z.string().nullish(),
	next: z.string().nullish(),
	data: z.array(modelJobResponse1).nullish(),
});
const modelJobResponse = z.looseObject({
	jobId: numeric.nullish(),
	status: z.string().nullish(),
	jobType: z.string().nullish(),
	startTime: z.string().nullish(),
	connectionId: z.string().nullish(),
	lastUpdatedAt: z.string().nullish(),
	duration: z.string().nullish(),
	bytesSynced: numeric.nullish(),
	rowsSynced: numeric.nullish(),
	id: z.string().nullish(),
});
const modelRegionResponse1 = z.looseObject({
	regionId: z.string().nullish(),
	name: z.string().nullish(),
	organizationId: z.string().nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const modelRegionsResponse = z.looseObject({
	data: z.array(modelRegionResponse1).nullish(),
});
const modelRegionResponse = z.looseObject({
	regionId: z.string().nullish(),
	name: z.string().nullish(),
	organizationId: z.string().nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const modelDataplaneResponse1 = z.looseObject({
	dataplaneId: z.string().nullish(),
	name: z.string().nullish(),
	regionId: z.string().nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const modelDataplanesResponse = z.looseObject({
	data: z.array(modelDataplaneResponse1).nullish(),
});
const modelDataplaneResponse = z.looseObject({
	dataplaneId: z.string().nullish(),
	name: z.string().nullish(),
	regionId: z.string().nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const modelConnectorDefinitionResponse1 = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	connectorDefinitionType: z.string().nullish(),
	version: z.string().nullish(),
});
const modelConnectorDefinitionsResponse = z.looseObject({
	data: z.array(modelConnectorDefinitionResponse1).nullish(),
});
const modelSourceResponse1 = z.looseObject({
	sourceId: z.string().nullish(),
	name: z.string().nullish(),
	sourceType: z.string().nullish(),
	definitionId: z.string().nullish(),
	workspaceId: z.string().nullish(),
	createdAt: numeric.nullish(),
});
const modelSourcesResponse = z.looseObject({
	previous: z.string().nullish(),
	next: z.string().nullish(),
	data: z
		.union([z.array(modelSourceResponse1), modelSourceResponse1])
		.nullish(),
});
const modelResourceRequirements2 = z.looseObject({
	cpu_request: z.string().nullish(),
	cpu_limit: z.string().nullish(),
	memory_request: z.string().nullish(),
	memory_limit: z.string().nullish(),
	ephemeral_storage_request: z.string().nullish(),
	ephemeral_storage_limit: z.string().nullish(),
});
const modelJobTypeResourceLimit2 = z.looseObject({
	jobType: z.string().nullish(),
});
const modelScopedResourceRequirements1 = z.looseObject({
	default: modelResourceRequirements2.nullish(),
	jobSpecific: z.array(modelJobTypeResourceLimit2).nullish(),
});
const modelSourceResponse = z.looseObject({
	sourceId: z.string().nullish(),
	name: z.string().nullish(),
	sourceType: z.string().nullish(),
	definitionId: z.string().nullish(),
	workspaceId: z.string().nullish(),
	createdAt: numeric.nullish(),
	resourceAllocation: modelScopedResourceRequirements1.nullish(),
});
const modelDestinationResponse1 = z.looseObject({
	destinationId: z.string().nullish(),
	name: z.string().nullish(),
	destinationType: z.string().nullish(),
	definitionId: z.string().nullish(),
	workspaceId: z.string().nullish(),
	createdAt: numeric.nullish(),
});
const modelDestinationsResponse = z.looseObject({
	previous: z.string().nullish(),
	next: z.string().nullish(),
	data: z
		.union([z.array(modelDestinationResponse1), modelDestinationResponse1])
		.nullish(),
});
const modelDestinationResponse = z.looseObject({
	destinationId: z.string().nullish(),
	name: z.string().nullish(),
	destinationType: z.string().nullish(),
	definitionId: z.string().nullish(),
	workspaceId: z.string().nullish(),
	createdAt: numeric.nullish(),
	resourceAllocation: modelScopedResourceRequirements1.nullish(),
});
const modelConnectionScheduleResponse2 = z.looseObject({
	scheduleType: z.string().nullish(),
	cronExpression: z.string().nullish(),
	basicTiming: z.string().nullish(),
});
const modelTag2 = z.looseObject({
	tagId: z.string().nullish(),
	workspaceId: z.string().nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
});
const modelConnectionResponse1 = z.looseObject({
	connectionId: z.string().nullish(),
	name: z.string().nullish(),
	sourceId: z.string().nullish(),
	destinationId: z.string().nullish(),
	workspaceId: z.string().nullish(),
	status: z.string().nullish(),
	schedule: modelConnectionScheduleResponse2.nullish(),
	nonBreakingSchemaUpdatesBehavior: z.string().nullish(),
	notifySchemaChanges: z.boolean().nullish(),
	namespaceDefinition: z.string().nullish(),
	namespaceFormat: z.string().nullish(),
	prefix: z.string().nullish(),
	createdAt: numeric.nullish(),
	tags: z.array(modelTag2).nullish(),
	statusReason: z.string().nullish(),
});
const modelConnectionsResponse = z.looseObject({
	previous: z.string().nullish(),
	next: z.string().nullish(),
	data: z.array(modelConnectionResponse1).nullish(),
});
const modelConnectionScheduleResponse1 = z.looseObject({
	scheduleType: z.string().nullish(),
	cronExpression: z.string().nullish(),
	basicTiming: z.string().nullish(),
});
const modelTag1 = z.looseObject({
	tagId: z.string().nullish(),
	workspaceId: z.string().nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
});
const modelConnectionResponse = z.looseObject({
	connectionId: z.string().nullish(),
	name: z.string().nullish(),
	sourceId: z.string().nullish(),
	destinationId: z.string().nullish(),
	workspaceId: z.string().nullish(),
	status: z.string().nullish(),
	schedule: modelConnectionScheduleResponse1.nullish(),
	nonBreakingSchemaUpdatesBehavior: z.string().nullish(),
	notifySchemaChanges: z.boolean().nullish(),
	namespaceDefinition: z.string().nullish(),
	namespaceFormat: z.string().nullish(),
	prefix: z.string().nullish(),
	createdAt: numeric.nullish(),
	tags: z.array(modelTag1).nullish(),
	statusReason: z.string().nullish(),
});
const modelWorkspaceResponse = z.looseObject({
	workspaceId: z.string().nullish(),
	name: z.string().nullish(),
	dataResidency: z.string().nullish(),
});
const modelPermissionResponse = z.looseObject({
	permissionId: z.string().nullish(),
	permissionType: z.string().nullish(),
	userId: z.string().nullish(),
	workspaceId: z.string().nullish(),
	organizationId: z.string().nullish(),
});
const modelPermissionResponseRead1 = z.looseObject({
	permissionId: z.string().nullish(),
	permissionType: z.string().nullish(),
	userId: z.string().nullish(),
	scopeId: z.string().nullish(),
	scope: z.string().nullish(),
});
const modelPermissionsResponse = z.looseObject({
	data: z.array(modelPermissionResponseRead1).nullish(),
});
const modelOrganizationResponse1 = z.looseObject({
	organizationId: z.string().nullish(),
	organizationName: z.string().nullish(),
});
const modelOrganizationsResponse = z.looseObject({
	data: z.array(modelOrganizationResponse1).nullish(),
});
const modelUserResponse1 = z.looseObject({
	name: z.string().nullish(),
	id: z.string().nullish(),
});
const modelUsersResponse = z.looseObject({
	data: z.array(modelUserResponse1).nullish(),
});
const modelGroupResponse1 = z.looseObject({
	groupId: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	organizationId: z.string().nullish(),
	memberCount: numeric.nullish(),
});
const modelGroupsResponse = z.looseObject({
	data: z.array(modelGroupResponse1).nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const modelGroupResponse = z.looseObject({
	groupId: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	organizationId: z.string().nullish(),
	memberCount: numeric.nullish(),
});
const modelGroupMemberResponse1 = z.looseObject({
	memberId: z.string().nullish(),
	groupId: z.string().nullish(),
	userId: z.string().nullish(),
	userEmail: z.string().nullish(),
	userName: z.string().nullish(),
});
const modelGroupMembersResponse = z.looseObject({
	data: z.array(modelGroupMemberResponse1).nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const modelGroupPermissionResponse1 = z.looseObject({
	permissionId: z.string().nullish(),
	groupId: z.string().nullish(),
	permissionType: z.string().nullish(),
	workspaceId: z.string().nullish(),
	organizationId: z.string().nullish(),
});
const modelGroupPermissionsResponse = z.looseObject({
	data: z.array(modelGroupPermissionResponse1).nullish(),
});
const modelTagResponse1 = z.looseObject({
	tagId: z.string().nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
	workspaceId: z.string().nullish(),
});
const modelTagsResponse = z.looseObject({
	data: z.array(modelTagResponse1).nullish(),
});
const modelTagResponse = z.looseObject({
	tagId: z.string().nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
	workspaceId: z.string().nullish(),
});

const jsonValue = z.json();
const jsonObject = z.record(z.string(), jsonValue);
const requestRegionCreateRequest = z.looseObject({
	name: z.string(),
	organizationId: z.string(),
	enabled: z.boolean().optional(),
});
const responseRegionResponse = z.looseObject({
	regionId: z.string().nullish(),
	name: z.string().nullish(),
	organizationId: z.string().nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const requestRegionPatchRequest = z.looseObject({
	name: z.string().optional(),
	enabled: z.boolean().optional(),
});
const requestDataplanePatchRequest = z.looseObject({
	name: z.string().optional(),
	enabled: z.boolean().optional(),
});
const responseDataplaneResponse = z.looseObject({
	dataplaneId: z.string().nullish(),
	name: z.string().nullish(),
	regionId: z.string().nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const responseDeclarativeSourceDefinitionsResponse = z.looseObject({
	previous: z.string().nullish(),
	next: z.string().nullish(),
	data: z.array(jsonObject).nullish(),
});
const requestCreateDeclarativeSourceDefinitionRequest = z.looseObject({
	name: z.string(),
	manifest: jsonObject,
});
const responseDeclarativeSourceDefinitionResponse = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	manifest: jsonObject.nullish(),
	version: numeric.nullish(),
});
const requestUpdateDeclarativeSourceDefinitionRequest = z.looseObject({
	manifest: jsonObject,
});
const responseDefinitionsResponse = z.looseObject({
	previous: z.string().nullish(),
	next: z.string().nullish(),
	data: z.array(jsonObject).nullish(),
});
const requestCreateDefinitionRequest = z.looseObject({
	name: z.string(),
	dockerRepository: z.string(),
	dockerImageTag: z.string(),
	documentationUrl: z.string().optional(),
});
const responseDefinitionResponse = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	dockerRepository: z.string().nullish(),
	dockerImageTag: z.string().nullish(),
	documentationUrl: z.string().nullish(),
});
const requestUpdateDefinitionRequest = z.looseObject({
	name: z.string(),
	dockerImageTag: z.string(),
});
const requestSourceCreateRequest = z.looseObject({
	name: z.string(),
	definitionId: z.string().optional(),
	workspaceId: z.string(),
	configuration: jsonObject,
	secretId: z.string().optional(),
	resourceAllocation: jsonObject.optional(),
});
const responseSourceResponse = z.looseObject({
	sourceId: z.string().nullish(),
	name: z.string().nullish(),
	sourceType: z.string().nullish(),
	definitionId: z.string().nullish(),
	workspaceId: z.string().nullish(),
	createdAt: numeric.nullish(),
	resourceAllocation: jsonObject.nullish(),
});
const requestSourcePatchRequest = z.looseObject({
	name: z.string().optional(),
	workspaceId: z.string().optional(),
	configuration: jsonObject.optional(),
	secretId: z.string().optional(),
	resourceAllocation: jsonObject.optional(),
});
const requestSourcePutRequest = z.looseObject({
	name: z.string(),
	configuration: jsonObject,
	resourceAllocation: jsonObject.optional(),
});
const requestDestinationCreateRequest = z.looseObject({
	name: z.string(),
	definitionId: z.string().optional(),
	workspaceId: z.string(),
	configuration: jsonObject,
	resourceAllocation: jsonObject.optional(),
});
const responseDestinationResponse = z.looseObject({
	destinationId: z.string().nullish(),
	name: z.string().nullish(),
	destinationType: z.string().nullish(),
	definitionId: z.string().nullish(),
	workspaceId: z.string().nullish(),
	createdAt: numeric.nullish(),
	resourceAllocation: jsonObject.nullish(),
});
const requestDestinationPatchRequest = z.looseObject({
	name: z.string().optional(),
	configuration: jsonObject.optional(),
	resourceAllocation: jsonObject.optional(),
});
const requestDestinationPutRequest = z.looseObject({
	name: z.string(),
	configuration: jsonObject,
	resourceAllocation: jsonObject.optional(),
});
const requestConnectionCreateRequest = z.looseObject({
	name: z.string().optional(),
	sourceId: z.string(),
	destinationId: z.string(),
	configurations: jsonObject.optional(),
	schedule: jsonObject.optional(),
	dataResidency: z.string().optional(),
	namespaceDefinition: z
		.enum(['source', 'destination', 'custom_format'])
		.optional(),
	namespaceFormat: z.string().optional(),
	prefix: z.string().optional(),
	nonBreakingSchemaUpdatesBehavior: z
		.enum([
			'ignore',
			'disable_connection',
			'propagate_columns',
			'propagate_fully',
		])
		.optional(),
	notifySchemaChanges: z.boolean().optional(),
	status: z.enum(['active', 'inactive', 'deprecated', 'locked']).optional(),
	tags: z.array(jsonObject).optional(),
});
const responseConnectionResponse = z.looseObject({
	connectionId: z.string().nullish(),
	name: z.string().nullish(),
	sourceId: z.string().nullish(),
	destinationId: z.string().nullish(),
	workspaceId: z.string().nullish(),
	status: z.string().nullish(),
	schedule: jsonObject.nullish(),
	nonBreakingSchemaUpdatesBehavior: z.string().nullish(),
	notifySchemaChanges: z.boolean().nullish(),
	namespaceDefinition: z.string().nullish(),
	namespaceFormat: z.string().nullish(),
	prefix: z.string().nullish(),
	configurations: jsonObject.nullish(),
	createdAt: numeric.nullish(),
	tags: z.array(jsonObject).nullish(),
	statusReason: z.string().nullish(),
});
const requestConnectionPatchRequest = z.looseObject({
	name: z.string().optional(),
	configurations: jsonObject.optional(),
	schedule: jsonObject.optional(),
	dataResidency: z.string().optional(),
	namespaceDefinition: z
		.enum(['source', 'destination', 'custom_format'])
		.optional(),
	namespaceFormat: z.string().optional(),
	prefix: z.string().optional(),
	nonBreakingSchemaUpdatesBehavior: z
		.enum([
			'ignore',
			'disable_connection',
			'propagate_columns',
			'propagate_fully',
		])
		.optional(),
	notifySchemaChanges: z.boolean().optional(),
	status: z.enum(['active', 'inactive', 'deprecated', 'locked']).optional(),
	tags: z.array(jsonObject).optional(),
});
const requestWorkspaceCreateRequest = z.looseObject({
	name: z.string(),
	organizationId: z.string().optional(),
	notifications: jsonObject.optional(),
	regionId: z.string().optional(),
});
const responseWorkspaceResponse = z.looseObject({
	workspaceId: z.string().nullish(),
	name: z.string().nullish(),
	dataResidency: z.string().nullish(),
});
const requestWorkspaceUpdateRequest = z.looseObject({
	name: z.string().optional(),
	notifications: jsonObject.optional(),
	regionId: z.string().optional(),
});
const requestWorkspaceOAuthCredentialsRequest = z.looseObject({
	actorType: z.enum(['source', 'destination']),
	name: z.string(),
	configuration: jsonObject,
});
const requestPermissionUpdateRequest = z.looseObject({
	permissionType: z.enum([
		'instance_admin',
		'organization_admin',
		'organization_editor',
		'organization_runner',
		'organization_reader',
		'organization_member',
		'workspace_owner',
		'workspace_admin',
		'workspace_runner',
		'workspace_editor',
		'workspace_reader',
	]),
});
const responsePermissionResponse = z.looseObject({
	permissionId: z.string().nullish(),
	permissionType: z.string().nullish(),
	userId: z.string().nullish(),
	workspaceId: z.string().nullish(),
	organizationId: z.string().nullish(),
});
const requestPermissionCreateRequest = z.looseObject({
	permissionType: z.enum([
		'organization_admin',
		'organization_editor',
		'organization_runner',
		'organization_reader',
		'organization_member',
		'workspace_admin',
		'workspace_editor',
		'workspace_runner',
		'workspace_reader',
	]),
	userId: z.string(),
	workspaceId: z.string().optional(),
	organizationId: z.string().optional(),
});
const requestOrganizationOAuthCredentialsRequest = z.looseObject({
	actorType: z.enum(['source', 'destination']),
	name: z.string(),
	configuration: jsonObject,
});
const requestGroupCreateRequest = z.looseObject({
	name: z.string(),
	description: z.string().nullable().optional(),
	organizationId: z.string(),
});
const responseGroupResponse = z.looseObject({
	groupId: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	organizationId: z.string().nullish(),
	memberCount: numeric.nullish(),
});
const requestGroupUpdateRequest = z.looseObject({
	name: z.string().optional(),
	description: z.string().nullable().optional(),
});
const requestGroupMemberAddRequest = z.looseObject({ userId: z.string() });
const responseGroupMemberResponse = z.looseObject({
	memberId: z.string().nullish(),
	groupId: z.string().nullish(),
	userId: z.string().nullish(),
	userEmail: z.string().nullish(),
	userName: z.string().nullish(),
});
const requestGroupPermissionCreateRequest = z.looseObject({
	permissionType: z.enum([
		'instance_admin',
		'organization_admin',
		'organization_editor',
		'organization_runner',
		'organization_reader',
		'organization_member',
		'workspace_owner',
		'workspace_admin',
		'workspace_runner',
		'workspace_editor',
		'workspace_reader',
	]),
	workspaceId: z.string().nullable().optional(),
	organizationId: z.string().nullable().optional(),
});
const responseGroupPermissionResponse = z.looseObject({
	permissionId: z.string().nullish(),
	groupId: z.string().nullish(),
	permissionType: z.string().nullish(),
	workspaceId: z.string().nullish(),
	organizationId: z.string().nullish(),
});
const requestTagCreateRequest = z.looseObject({
	name: z.string(),
	color: z.string(),
	workspaceId: z.string(),
});
const responseTagResponse = z.looseObject({
	tagId: z.string().nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
	workspaceId: z.string().nullish(),
});
const requestTagPatchRequest = z.looseObject({
	name: z.string(),
	color: z.string(),
});
const responseEmbeddedOrganizationsList = z.looseObject({
	organizations: z.array(jsonObject).nullish(),
});

export const airbyteEndpointInputSchemas = {
	'workspaces.listWorkspaces': z.strictObject({
		workspaceIds: z.union([z.string(), z.array(z.string())]).optional(),
		includeDeleted: z.boolean().optional(),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'jobs.listJobs': z.strictObject({
		connectionId: z.string().min(1).optional(),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).optional(),
		jobType: z.enum(['sync', 'reset', 'refresh', 'clear']).optional(),
		workspaceIds: z.union([z.string(), z.array(z.string())]).optional(),
		status: z
			.enum([
				'pending',
				'queued',
				'running',
				'incomplete',
				'failed',
				'succeeded',
				'cancelled',
			])
			.optional(),
		createdAtStart: z.string().min(1).optional(),
		createdAtEnd: z.string().min(1).optional(),
		updatedAtStart: z.string().min(1).optional(),
		updatedAtEnd: z.string().min(1).optional(),
		orderBy: z.string().min(1).optional(),
	}),
	'jobs.getJob': z.strictObject({ jobId: z.number().int() }),
	'regions.listRegions': z.strictObject({ organizationId: z.string().min(1) }),
	'regions.getRegion': z.strictObject({ regionId: z.string().min(1) }),
	'dataplanes.listDataplanes': z.strictObject({
		regionIds: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'dataplanes.getDataplane': z.strictObject({ dataplaneId: z.string().min(1) }),
	'connectorDefinitions.listConnectorDefinitions': z.strictObject({
		type: z.enum(['source', 'destination']),
		workspaceId: z.string().min(1).optional(),
	}),
	'sources.listSources': z.strictObject({
		workspaceIds: z.union([z.string(), z.array(z.string())]).optional(),
		includeDeleted: z.boolean().optional(),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'sources.getSource': z.strictObject({ sourceId: z.string().min(1) }),
	'destinations.listDestinations': z.strictObject({
		workspaceIds: z.union([z.string(), z.array(z.string())]).optional(),
		includeDeleted: z.boolean().optional(),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'destinations.getDestination': z.strictObject({
		destinationId: z.string().min(1),
	}),
	'connections.listConnections': z.strictObject({
		workspaceIds: z.union([z.string(), z.array(z.string())]).optional(),
		tagIds: z.union([z.string(), z.array(z.string())]).optional(),
		includeDeleted: z.boolean().optional(),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'connections.getConnection': z.strictObject({
		connectionId: z.string().min(1),
	}),
	'workspaces.getWorkspace': z.strictObject({ workspaceId: z.string().min(1) }),
	'permissions.getPermission': z.strictObject({
		permissionId: z.string().min(1),
	}),
	'permissions.listPermissions': z.strictObject({
		userId: z.string().min(1).optional(),
		organizationId: z.string().min(1).optional(),
	}),
	'organizations.listOrganizationsForUser': z.strictObject({}),
	'users.listUsersWithinAnOrganization': z.strictObject({
		organizationId: z.string().min(1),
		ids: z.union([z.string(), z.array(z.string())]).optional(),
		emails: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'groups.listGroups': z.strictObject({
		organizationId: z.string().min(1),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'groups.getGroup': z.strictObject({ groupId: z.string().min(1) }),
	'groups.listGroupMembers': z.strictObject({
		groupId: z.string().min(1),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'groups.listGroupPermissions': z.strictObject({ groupId: z.string().min(1) }),
	'tags.listTags': z.strictObject({
		workspaceIds: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'tags.getTag': z.strictObject({ tagId: z.string().min(1) }),
	'jobs.create': z.strictObject({
		body: z.strictObject({
			connectionId: z.string().min(1),
			jobType: z.enum(['sync', 'reset', 'refresh', 'clear']),
		}),
	}),
	'jobs.cancel': z.strictObject({ jobId: z.number().int().nonnegative() }),
	'regions.createRegion': z.strictObject({ body: requestRegionCreateRequest }),
	'regions.updateRegion': z.strictObject({
		regionId: z.string().min(1),
		body: requestRegionPatchRequest,
	}),
	'regions.deleteRegion': z.strictObject({ regionId: z.string().min(1) }),
	'dataplanes.updateDataplane': z.strictObject({
		dataplaneId: z.string().min(1),
		body: requestDataplanePatchRequest,
	}),
	'dataplanes.deleteDataplane': z.strictObject({
		dataplaneId: z.string().min(1),
	}),
	'workspaces.listDeclarativeSourceDefinitions': z.strictObject({
		workspaceId: z.string().min(1),
	}),
	'workspaces.createDeclarativeSourceDefinition': z.strictObject({
		workspaceId: z.string().min(1),
		body: requestCreateDeclarativeSourceDefinitionRequest,
	}),
	'workspaces.getDeclarativeSourceDefinition': z.strictObject({
		workspaceId: z.string().min(1),
		definitionId: z.string().min(1),
	}),
	'workspaces.updateDeclarativeSourceDefinition': z.strictObject({
		workspaceId: z.string().min(1),
		definitionId: z.string().min(1),
		body: requestUpdateDeclarativeSourceDefinitionRequest,
	}),
	'workspaces.deleteDeclarativeSourceDefinition': z.strictObject({
		workspaceId: z.string().min(1),
		definitionId: z.string().min(1),
	}),
	'workspaces.listSourceDefinitions': z.strictObject({
		workspaceId: z.string().min(1),
	}),
	'workspaces.createSourceDefinition': z.strictObject({
		workspaceId: z.string().min(1),
		body: requestCreateDefinitionRequest,
	}),
	'workspaces.getSourceDefinition': z.strictObject({
		workspaceId: z.string().min(1),
		definitionId: z.string().min(1),
	}),
	'workspaces.updateSourceDefinition': z.strictObject({
		workspaceId: z.string().min(1),
		definitionId: z.string().min(1),
		body: requestUpdateDefinitionRequest,
	}),
	'workspaces.deleteSourceDefinition': z.strictObject({
		workspaceId: z.string().min(1),
		definitionId: z.string().min(1),
	}),
	'workspaces.listDestinationDefinitions': z.strictObject({
		workspaceId: z.string().min(1),
	}),
	'workspaces.createDestinationDefinition': z.strictObject({
		workspaceId: z.string().min(1),
		body: requestCreateDefinitionRequest,
	}),
	'workspaces.getDestinationDefinition': z.strictObject({
		workspaceId: z.string().min(1),
		definitionId: z.string().min(1),
	}),
	'workspaces.updateDestinationDefinition': z.strictObject({
		workspaceId: z.string().min(1),
		definitionId: z.string().min(1),
		body: requestUpdateDefinitionRequest,
	}),
	'workspaces.deleteDestinationDefinition': z.strictObject({
		workspaceId: z.string().min(1),
		definitionId: z.string().min(1),
	}),
	'sources.createSource': z.strictObject({ body: requestSourceCreateRequest }),
	'sources.patchSource': z.strictObject({
		sourceId: z.string().min(1),
		body: requestSourcePatchRequest,
	}),
	'sources.putSource': z.strictObject({
		sourceId: z.string().min(1),
		body: requestSourcePutRequest,
	}),
	'sources.deleteSource': z.strictObject({ sourceId: z.string().min(1) }),
	'destinations.createDestination': z.strictObject({
		body: requestDestinationCreateRequest,
	}),
	'destinations.deleteDestination': z.strictObject({
		destinationId: z.string().min(1),
	}),
	'destinations.patchDestination': z.strictObject({
		destinationId: z.string().min(1),
		body: requestDestinationPatchRequest,
	}),
	'destinations.putDestination': z.strictObject({
		destinationId: z.string().min(1),
		body: requestDestinationPutRequest,
	}),
	'connections.createConnection': z.strictObject({
		body: requestConnectionCreateRequest,
	}),
	'connections.patchConnection': z.strictObject({
		connectionId: z.string().min(1),
		body: requestConnectionPatchRequest,
	}),
	'connections.deleteConnection': z.strictObject({
		connectionId: z.string().min(1),
	}),
	'streams.getStreamProperties': z.strictObject({
		sourceId: z.string(),
		destinationId: z.string().optional(),
		ignoreCache: z.boolean().optional(),
	}),
	'workspaces.createWorkspace': z.strictObject({
		body: requestWorkspaceCreateRequest,
	}),
	'workspaces.updateWorkspace': z.strictObject({
		workspaceId: z.string().min(1),
		body: requestWorkspaceUpdateRequest,
	}),
	'workspaces.deleteWorkspace': z.strictObject({
		workspaceId: z.string().min(1),
	}),
	'workspaces.createOrUpdateWorkspaceOAuthCredentials': z.strictObject({
		workspaceId: z.string().min(1),
		body: requestWorkspaceOAuthCredentialsRequest,
	}),
	'workspaces.deleteWorkspaceOAuthCredentials': z.strictObject({
		workspaceId: z.string().min(1),
		actorType: z.string().min(1),
		name: z.string().min(1),
	}),
	'permissions.updatePermission': z.strictObject({
		permissionId: z.string().min(1),
		body: requestPermissionUpdateRequest,
	}),
	'permissions.deletePermission': z.strictObject({
		permissionId: z.string().min(1),
	}),
	'permissions.createPermission': z.strictObject({
		body: requestPermissionCreateRequest,
	}),
	'organizations.createOrUpdateOrganizationOAuthCredentials': z.strictObject({
		organizationId: z.string().min(1),
		body: requestOrganizationOAuthCredentialsRequest,
	}),
	'organizations.deleteOrganizationOAuthCredentials': z.strictObject({
		organizationId: z.string().min(1),
		actorType: z.string().min(1),
		name: z.string().min(1),
	}),
	'groups.createGroup': z.strictObject({ body: requestGroupCreateRequest }),
	'groups.updateGroup': z.strictObject({
		groupId: z.string().min(1),
		body: requestGroupUpdateRequest,
	}),
	'groups.deleteGroup': z.strictObject({ groupId: z.string().min(1) }),
	'groups.addGroupMember': z.strictObject({
		groupId: z.string().min(1),
		body: requestGroupMemberAddRequest,
	}),
	'groups.removeGroupMember': z.strictObject({
		groupId: z.string().min(1),
		userId: z.string().min(1),
	}),
	'groups.createGroupPermission': z.strictObject({
		groupId: z.string().min(1),
		body: requestGroupPermissionCreateRequest,
	}),
	'groups.deleteGroupPermission': z.strictObject({
		groupId: z.string().min(1),
		permissionId: z.string().min(1),
	}),
	'tags.createTag': z.strictObject({ body: requestTagCreateRequest }),
	'tags.deleteTag': z.strictObject({ tagId: z.string().min(1) }),
	'tags.updateTag': z.strictObject({
		tagId: z.string().min(1),
		body: requestTagPatchRequest,
	}),
	'embedded.listEmbeddedOrganizationsByUser': z.strictObject({}),
};
export const airbyteEndpointOutputSchemas = {
	'workspaces.listWorkspaces': modelWorkspacesResponse,
	'jobs.listJobs': modelJobsResponse,
	'jobs.getJob': modelJobResponse,
	'regions.listRegions': modelRegionsResponse,
	'regions.getRegion': modelRegionResponse,
	'dataplanes.listDataplanes': modelDataplanesResponse,
	'dataplanes.getDataplane': modelDataplaneResponse,
	'connectorDefinitions.listConnectorDefinitions':
		modelConnectorDefinitionsResponse,
	'sources.listSources': modelSourcesResponse,
	'sources.getSource': modelSourceResponse,
	'destinations.listDestinations': modelDestinationsResponse,
	'destinations.getDestination': modelDestinationResponse,
	'connections.listConnections': modelConnectionsResponse,
	'connections.getConnection': modelConnectionResponse,
	'workspaces.getWorkspace': modelWorkspaceResponse,
	'permissions.getPermission': modelPermissionResponse,
	'permissions.listPermissions': modelPermissionsResponse,
	'organizations.listOrganizationsForUser': modelOrganizationsResponse,
	'users.listUsersWithinAnOrganization': modelUsersResponse,
	'groups.listGroups': modelGroupsResponse,
	'groups.getGroup': modelGroupResponse,
	'groups.listGroupMembers': modelGroupMembersResponse,
	'groups.listGroupPermissions': modelGroupPermissionsResponse,
	'tags.listTags': modelTagsResponse,
	'tags.getTag': modelTagResponse,
	'jobs.create': modelJobResponse,
	'jobs.cancel': modelJobResponse,
	'regions.createRegion': responseRegionResponse,
	'regions.updateRegion': responseRegionResponse,
	'regions.deleteRegion': responseRegionResponse,
	'dataplanes.updateDataplane': responseDataplaneResponse,
	'dataplanes.deleteDataplane': responseDataplaneResponse,
	'workspaces.listDeclarativeSourceDefinitions':
		responseDeclarativeSourceDefinitionsResponse,
	'workspaces.createDeclarativeSourceDefinition':
		responseDeclarativeSourceDefinitionResponse,
	'workspaces.getDeclarativeSourceDefinition':
		responseDeclarativeSourceDefinitionResponse,
	'workspaces.updateDeclarativeSourceDefinition':
		responseDeclarativeSourceDefinitionResponse,
	'workspaces.deleteDeclarativeSourceDefinition':
		responseDeclarativeSourceDefinitionResponse,
	'workspaces.listSourceDefinitions': responseDefinitionsResponse,
	'workspaces.createSourceDefinition': responseDefinitionResponse,
	'workspaces.getSourceDefinition': responseDefinitionResponse,
	'workspaces.updateSourceDefinition': responseDefinitionResponse,
	'workspaces.deleteSourceDefinition': responseDefinitionResponse,
	'workspaces.listDestinationDefinitions': responseDefinitionsResponse,
	'workspaces.createDestinationDefinition': responseDefinitionResponse,
	'workspaces.getDestinationDefinition': responseDefinitionResponse,
	'workspaces.updateDestinationDefinition': responseDefinitionResponse,
	'workspaces.deleteDestinationDefinition': responseDefinitionResponse,
	'sources.createSource': responseSourceResponse,
	'sources.patchSource': responseSourceResponse,
	'sources.putSource': responseSourceResponse,
	'sources.deleteSource': z.null(),
	'destinations.createDestination': responseDestinationResponse,
	'destinations.deleteDestination': z.null(),
	'destinations.patchDestination': responseDestinationResponse,
	'destinations.putDestination': responseDestinationResponse,
	'connections.createConnection': responseConnectionResponse,
	'connections.patchConnection': responseConnectionResponse,
	'connections.deleteConnection': z.null(),
	'streams.getStreamProperties': z.array(jsonObject),
	'workspaces.createWorkspace': responseWorkspaceResponse,
	'workspaces.updateWorkspace': responseWorkspaceResponse,
	'workspaces.deleteWorkspace': z.null(),
	'workspaces.createOrUpdateWorkspaceOAuthCredentials': z.null(),
	'workspaces.deleteWorkspaceOAuthCredentials': z.null(),
	'permissions.updatePermission': responsePermissionResponse,
	'permissions.deletePermission': z.null(),
	'permissions.createPermission': responsePermissionResponse,
	'organizations.createOrUpdateOrganizationOAuthCredentials': z.null(),
	'organizations.deleteOrganizationOAuthCredentials': z.null(),
	'groups.createGroup': responseGroupResponse,
	'groups.updateGroup': responseGroupResponse,
	'groups.deleteGroup': z.null(),
	'groups.addGroupMember': responseGroupMemberResponse,
	'groups.removeGroupMember': z.null(),
	'groups.createGroupPermission': responseGroupPermissionResponse,
	'groups.deleteGroupPermission': z.null(),
	'tags.createTag': responseTagResponse,
	'tags.deleteTag': z.null(),
	'tags.updateTag': responseTagResponse,
	'embedded.listEmbeddedOrganizationsByUser': responseEmbeddedOrganizationsList,
};
