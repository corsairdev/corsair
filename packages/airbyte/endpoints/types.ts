import { z } from 'zod';

const numeric = z.union([z.number(), z.string()]);
const modelWorkspaceResponse1 = z.looseObject({
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	connectionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	lastUpdatedAt: z.string().nullish(),
	duration: z.string().nullish(),
	bytesSynced: numeric.nullish(),
	rowsSynced: numeric.nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	connectionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	lastUpdatedAt: z.string().nullish(),
	duration: z.string().nullish(),
	bytesSynced: numeric.nullish(),
	rowsSynced: numeric.nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const modelRegionResponse1 = z.looseObject({
	regionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const modelRegionsResponse = z.looseObject({
	data: z.array(modelRegionResponse1).nullish(),
});
const modelRegionResponse = z.looseObject({
	regionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const modelDataplaneResponse1 = z.looseObject({
	dataplaneId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	regionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const modelDataplanesResponse = z.looseObject({
	data: z.array(modelDataplaneResponse1).nullish(),
});
const modelDataplaneResponse = z.looseObject({
	dataplaneId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	regionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	enabled: z.boolean().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const modelConnectorDefinitionResponse1 = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	connectorDefinitionType: z.string().nullish(),
	version: z.string().nullish(),
});
const modelConnectorDefinitionsResponse = z.looseObject({
	data: z.array(modelConnectorDefinitionResponse1).nullish(),
});
const modelSourceResponse1 = z.looseObject({
	sourceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	sourceType: z.string().nullish(),
	definitionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	sourceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	sourceType: z.string().nullish(),
	definitionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	createdAt: numeric.nullish(),
	resourceAllocation: modelScopedResourceRequirements1.nullish(),
});
const modelDestinationResponse1 = z.looseObject({
	destinationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	destinationType: z.string().nullish(),
	definitionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	destinationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	destinationType: z.string().nullish(),
	definitionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	createdAt: numeric.nullish(),
	resourceAllocation: modelScopedResourceRequirements1.nullish(),
});
const modelConnectionScheduleResponse2 = z.looseObject({
	scheduleType: z.string().nullish(),
	cronExpression: z.string().nullish(),
	basicTiming: z.string().nullish(),
});
const modelTag2 = z.looseObject({
	tagId: z.union([z.string().min(1), z.number().int()]).nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
});
const modelConnectionResponse1 = z.looseObject({
	connectionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	sourceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	destinationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	tagId: z.union([z.string().min(1), z.number().int()]).nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
});
const modelConnectionResponse = z.looseObject({
	connectionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	sourceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	destinationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	dataResidency: z.string().nullish(),
});
const modelPermissionResponse = z.looseObject({
	permissionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	permissionType: z.string().nullish(),
	userId: z.union([z.string().min(1), z.number().int()]).nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const modelPermissionResponseRead1 = z.looseObject({
	permissionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	permissionType: z.string().nullish(),
	userId: z.union([z.string().min(1), z.number().int()]).nullish(),
	scopeId: z.union([z.string().min(1), z.number().int()]).nullish(),
	scope: z.string().nullish(),
});
const modelPermissionsResponse = z.looseObject({
	data: z.array(modelPermissionResponseRead1).nullish(),
});
const modelOrganizationResponse1 = z.looseObject({
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	organizationName: z.string().nullish(),
});
const modelOrganizationsResponse = z.looseObject({
	data: z.array(modelOrganizationResponse1).nullish(),
});
const modelUserResponse1 = z.looseObject({
	name: z.string().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const modelUsersResponse = z.looseObject({
	data: z.array(modelUserResponse1).nullish(),
});
const modelGroupResponse1 = z.looseObject({
	groupId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	memberCount: numeric.nullish(),
});
const modelGroupsResponse = z.looseObject({
	data: z.array(modelGroupResponse1).nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const modelGroupResponse = z.looseObject({
	groupId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	memberCount: numeric.nullish(),
});
const modelGroupMemberResponse1 = z.looseObject({
	memberId: z.union([z.string().min(1), z.number().int()]).nullish(),
	groupId: z.union([z.string().min(1), z.number().int()]).nullish(),
	userId: z.union([z.string().min(1), z.number().int()]).nullish(),
	userEmail: z.string().nullish(),
	userName: z.string().nullish(),
});
const modelGroupMembersResponse = z.looseObject({
	data: z.array(modelGroupMemberResponse1).nullish(),
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const modelGroupPermissionResponse1 = z.looseObject({
	permissionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	groupId: z.union([z.string().min(1), z.number().int()]).nullish(),
	permissionType: z.string().nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const modelGroupPermissionsResponse = z.looseObject({
	data: z.array(modelGroupPermissionResponse1).nullish(),
});
const modelTagResponse1 = z.looseObject({
	tagId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const modelTagsResponse = z.looseObject({
	data: z.array(modelTagResponse1).nullish(),
});
const modelTagResponse = z.looseObject({
	tagId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
});

const jsonValue = z.json();
const jsonObject = z.record(z.string(), jsonValue);
const requestRegionCreateRequest = z.looseObject({
	name: z.string(),
	organizationId: z.union([z.string().min(1), z.number().int()]),
	enabled: z.boolean().optional(),
});
const responseRegionResponse = z.looseObject({
	regionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	dataplaneId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	regionId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	definitionId: z.union([z.string().min(1), z.number().int()]).optional(),
	workspaceId: z.union([z.string().min(1), z.number().int()]),
	configuration: jsonObject,
	secretId: z.union([z.string().min(1), z.number().int()]).optional(),
	resourceAllocation: jsonObject.optional(),
});
const responseSourceResponse = z.looseObject({
	sourceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	sourceType: z.string().nullish(),
	definitionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	createdAt: numeric.nullish(),
	resourceAllocation: jsonObject.nullish(),
});
const requestSourcePatchRequest = z.looseObject({
	name: z.string().optional(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).optional(),
	configuration: jsonObject.optional(),
	secretId: z.union([z.string().min(1), z.number().int()]).optional(),
	resourceAllocation: jsonObject.optional(),
});
const requestSourcePutRequest = z.looseObject({
	name: z.string(),
	configuration: jsonObject,
	resourceAllocation: jsonObject.optional(),
});
const requestDestinationCreateRequest = z.looseObject({
	name: z.string(),
	definitionId: z.union([z.string().min(1), z.number().int()]).optional(),
	workspaceId: z.union([z.string().min(1), z.number().int()]),
	configuration: jsonObject,
	resourceAllocation: jsonObject.optional(),
});
const responseDestinationResponse = z.looseObject({
	destinationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	destinationType: z.string().nullish(),
	definitionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	sourceId: z.union([z.string().min(1), z.number().int()]),
	destinationId: z.union([z.string().min(1), z.number().int()]),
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
	connectionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	sourceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	destinationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	organizationId: z.union([z.string().min(1), z.number().int()]).optional(),
	notifications: jsonObject.optional(),
	regionId: z.union([z.string().min(1), z.number().int()]).optional(),
});
const responseWorkspaceResponse = z.looseObject({
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	dataResidency: z.string().nullish(),
});
const requestWorkspaceUpdateRequest = z.looseObject({
	name: z.string().optional(),
	notifications: jsonObject.optional(),
	regionId: z.union([z.string().min(1), z.number().int()]).optional(),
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
	permissionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	permissionType: z.string().nullish(),
	userId: z.union([z.string().min(1), z.number().int()]).nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	userId: z.union([z.string().min(1), z.number().int()]),
	workspaceId: z.union([z.string().min(1), z.number().int()]).optional(),
	organizationId: z.union([z.string().min(1), z.number().int()]).optional(),
});
const requestOrganizationOAuthCredentialsRequest = z.looseObject({
	actorType: z.enum(['source', 'destination']),
	name: z.string(),
	configuration: jsonObject,
});
const requestGroupCreateRequest = z.looseObject({
	name: z.string(),
	description: z.string().nullable().optional(),
	organizationId: z.union([z.string().min(1), z.number().int()]),
});
const responseGroupResponse = z.looseObject({
	groupId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	memberCount: numeric.nullish(),
});
const requestGroupUpdateRequest = z.looseObject({
	name: z.string().optional(),
	description: z.string().nullable().optional(),
});
const requestGroupMemberAddRequest = z.looseObject({
	userId: z.union([z.string().min(1), z.number().int()]),
});
const responseGroupMemberResponse = z.looseObject({
	memberId: z.union([z.string().min(1), z.number().int()]).nullish(),
	groupId: z.union([z.string().min(1), z.number().int()]).nullish(),
	userId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	workspaceId: z
		.union([z.string().min(1), z.number().int()])
		.nullable()
		.optional(),
	organizationId: z
		.union([z.string().min(1), z.number().int()])
		.nullable()
		.optional(),
});
const responseGroupPermissionResponse = z.looseObject({
	permissionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	groupId: z.union([z.string().min(1), z.number().int()]).nullish(),
	permissionType: z.string().nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestTagCreateRequest = z.looseObject({
	name: z.string(),
	color: z.string(),
	workspaceId: z.union([z.string().min(1), z.number().int()]),
});
const responseTagResponse = z.looseObject({
	tagId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	color: z.string().nullish(),
	workspaceId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestTagPatchRequest = z.looseObject({
	name: z.string(),
	color: z.string(),
});
const responseEmbeddedOrganizationsList = z.looseObject({
	organizations: z.array(jsonObject).nullish(),
});

export const airbyteEndpointInputSchemas = {
	'workspaces.list': z.strictObject({
		workspaceIds: z.union([z.string(), z.array(z.string())]).optional(),
		includeDeleted: z.boolean().optional(),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'jobs.list': z.strictObject({
		connectionId: z.union([z.string().min(1), z.number().int()]).optional(),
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
	'jobs.get': z.strictObject({
		jobId: z.union([z.string().min(1), z.number().int()]),
	}),
	'regions.list': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
	}),
	'regions.get': z.strictObject({
		regionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'dataplanes.list': z.strictObject({
		regionIds: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'dataplanes.get': z.strictObject({
		dataplaneId: z.union([z.string().min(1), z.number().int()]),
	}),
	'connectorDefinitions.list': z.strictObject({
		type: z.enum(['source', 'destination']),
		workspaceId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'sources.list': z.strictObject({
		workspaceIds: z.union([z.string(), z.array(z.string())]).optional(),
		includeDeleted: z.boolean().optional(),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'sources.get': z.strictObject({
		sourceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'destinations.list': z.strictObject({
		workspaceIds: z.union([z.string(), z.array(z.string())]).optional(),
		includeDeleted: z.boolean().optional(),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'destinations.get': z.strictObject({
		destinationId: z.union([z.string().min(1), z.number().int()]),
	}),
	'connections.list': z.strictObject({
		workspaceIds: z.union([z.string(), z.array(z.string())]).optional(),
		tagIds: z.union([z.string(), z.array(z.string())]).optional(),
		includeDeleted: z.boolean().optional(),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'connections.get': z.strictObject({
		connectionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'workspaces.get': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'permissions.get': z.strictObject({
		permissionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'permissions.list': z.strictObject({
		userId: z.union([z.string().min(1), z.number().int()]).optional(),
		organizationId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'organizations.listForUser': z.strictObject({}),
	'users.listWithinAnOrganization': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
		ids: z.union([z.string(), z.array(z.string())]).optional(),
		emails: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'groups.list': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'groups.get': z.strictObject({
		groupId: z.union([z.string().min(1), z.number().int()]),
	}),
	'groups.listMembers': z.strictObject({
		groupId: z.union([z.string().min(1), z.number().int()]),
		limit: z.number().int().min(1).max(100).optional(),
		offset: z.number().int().min(0).optional(),
	}),
	'groups.listPermissions': z.strictObject({
		groupId: z.union([z.string().min(1), z.number().int()]),
	}),
	'tags.list': z.strictObject({
		workspaceIds: z.union([z.string(), z.array(z.string())]).optional(),
	}),
	'tags.get': z.strictObject({
		tagId: z.union([z.string().min(1), z.number().int()]),
	}),
	'jobs.create': z.strictObject({
		body: z.strictObject({
			connectionId: z.union([z.string().min(1), z.number().int()]),
			jobType: z.enum(['sync', 'reset', 'refresh', 'clear']),
		}),
	}),
	'jobs.cancel': z.strictObject({
		jobId: z.union([z.string().min(1), z.number().int()]),
	}),
	'regions.create': z.strictObject({ body: requestRegionCreateRequest }),
	'regions.update': z
		.strictObject({
			regionId: z.union([z.string().min(1), z.number().int()]),
			body: requestRegionPatchRequest,
		})
		.refine(
			(v) => !['enabled'].some((key) => v.body && Object.hasOwn(v.body, key)),
			{ message: 'Use regions.changeAvailability to change enabled' },
		),
	'regions.delete': z.strictObject({
		regionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'dataplanes.update': z.strictObject({
		dataplaneId: z.union([z.string().min(1), z.number().int()]),
		body: requestDataplanePatchRequest,
	}),
	'dataplanes.delete': z.strictObject({
		dataplaneId: z.union([z.string().min(1), z.number().int()]),
	}),
	'workspaces.listDeclarativeSourceDefinitions': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'workspaces.createDeclarativeSourceDefinition': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateDeclarativeSourceDefinitionRequest,
	}),
	'workspaces.getDeclarativeSourceDefinition': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		definitionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'workspaces.updateDeclarativeSourceDefinition': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		definitionId: z.union([z.string().min(1), z.number().int()]),
		body: requestUpdateDeclarativeSourceDefinitionRequest,
	}),
	'workspaces.deleteDeclarativeSourceDefinition': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		definitionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'workspaces.listSourceDefinitions': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'workspaces.createSourceDefinition': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateDefinitionRequest,
	}),
	'workspaces.getSourceDefinition': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		definitionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'workspaces.updateSourceDefinition': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		definitionId: z.union([z.string().min(1), z.number().int()]),
		body: requestUpdateDefinitionRequest,
	}),
	'workspaces.deleteSourceDefinition': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		definitionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'workspaces.listDestinationDefinitions': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'workspaces.createDestinationDefinition': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateDefinitionRequest,
	}),
	'workspaces.getDestinationDefinition': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		definitionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'workspaces.updateDestinationDefinition': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		definitionId: z.union([z.string().min(1), z.number().int()]),
		body: requestUpdateDefinitionRequest,
	}),
	'workspaces.deleteDestinationDefinition': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		definitionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'sources.create': z.strictObject({ body: requestSourceCreateRequest }),
	'sources.update': z.strictObject({
		sourceId: z.union([z.string().min(1), z.number().int()]),
		body: requestSourcePatchRequest,
	}),
	'sources.delete': z.strictObject({
		sourceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'destinations.create': z.strictObject({
		body: requestDestinationCreateRequest,
	}),
	'destinations.delete': z.strictObject({
		destinationId: z.union([z.string().min(1), z.number().int()]),
	}),
	'destinations.update': z.strictObject({
		destinationId: z.union([z.string().min(1), z.number().int()]),
		body: requestDestinationPatchRequest,
	}),
	'connections.create': z.strictObject({
		body: requestConnectionCreateRequest,
	}),
	'connections.update': z.strictObject({
		connectionId: z.union([z.string().min(1), z.number().int()]),
		body: requestConnectionPatchRequest,
	}),
	'connections.delete': z.strictObject({
		connectionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'streams.getProperties': z.strictObject({
		sourceId: z.union([z.string().min(1), z.number().int()]),
		destinationId: z.union([z.string().min(1), z.number().int()]).optional(),
		ignoreCache: z.boolean().optional(),
	}),
	'workspaces.create': z
		.strictObject({ body: requestWorkspaceCreateRequest })
		.refine(
			(v) =>
				!['notifications'].some((key) => v.body && Object.hasOwn(v.body, key)),
			{
				message:
					'Use workspaces.createWithNotifications to change notifications',
			},
		),
	'workspaces.update': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestWorkspaceUpdateRequest,
	}),
	'workspaces.delete': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
	}),
	'workspaces.createOrUpdateWorkspaceOAuthCredentials': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		body: requestWorkspaceOAuthCredentialsRequest,
	}),
	'workspaces.deleteOAuthCredentials': z.strictObject({
		workspaceId: z.union([z.string().min(1), z.number().int()]),
		actorType: z.string().min(1),
		name: z.string().min(1),
	}),
	'permissions.update': z.strictObject({
		permissionId: z.union([z.string().min(1), z.number().int()]),
		body: requestPermissionUpdateRequest,
	}),
	'permissions.delete': z.strictObject({
		permissionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'permissions.create': z.strictObject({
		body: requestPermissionCreateRequest,
	}),
	'organizations.createOrUpdateOrganizationOAuthCredentials': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
		body: requestOrganizationOAuthCredentialsRequest,
	}),
	'organizations.deleteOAuthCredentials': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
		actorType: z.string().min(1),
		name: z.string().min(1),
	}),
	'groups.create': z.strictObject({ body: requestGroupCreateRequest }),
	'groups.update': z.strictObject({
		groupId: z.union([z.string().min(1), z.number().int()]),
		body: requestGroupUpdateRequest,
	}),
	'groups.delete': z.strictObject({
		groupId: z.union([z.string().min(1), z.number().int()]),
	}),
	'groups.addMember': z.strictObject({
		groupId: z.union([z.string().min(1), z.number().int()]),
		body: requestGroupMemberAddRequest,
	}),
	'groups.removeMember': z.strictObject({
		groupId: z.union([z.string().min(1), z.number().int()]),
		userId: z.union([z.string().min(1), z.number().int()]),
	}),
	'groups.createPermission': z.strictObject({
		groupId: z.union([z.string().min(1), z.number().int()]),
		body: requestGroupPermissionCreateRequest.refine(
			(v) =>
				(v.workspaceId != null) !== (v.organizationId != null) &&
				!(
					Object.hasOwn(v, 'workspaceId') && Object.hasOwn(v, 'organizationId')
				),
			{ message: 'Choose one permission scope', path: ['workspaceId'] },
		),
	}),
	'groups.deletePermission': z.strictObject({
		groupId: z.union([z.string().min(1), z.number().int()]),
		permissionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'tags.create': z.strictObject({ body: requestTagCreateRequest }),
	'tags.delete': z.strictObject({
		tagId: z.union([z.string().min(1), z.number().int()]),
	}),
	'tags.update': z.strictObject({
		tagId: z.union([z.string().min(1), z.number().int()]),
		body: requestTagPatchRequest,
	}),
	'embedded.listOrganizationsByUser': z.strictObject({}),
	'regions.changeAvailability': z.strictObject({
		regionId: z.union([z.string().min(1), z.number().int()]),
		body: requestRegionPatchRequest,
	}),
	'workspaces.createWithNotifications': z.strictObject({
		body: requestWorkspaceCreateRequest,
	}),
};
export const airbyteEndpointOutputSchemas = {
	'workspaces.list': modelWorkspacesResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every(
						(name) =>
							Array.isArray(Reflect.get(v, name)) ||
							(Reflect.get(v, name) != null &&
								typeof Reflect.get(v, name) === 'object'),
					)),
			'Missing required collection',
		),
	'jobs.list': modelJobsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'data') != null,
			'Missing data list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'jobs.get': modelJobResponse,
	'regions.list': modelRegionsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'data') != null,
			'Missing data list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'regions.get': modelRegionResponse,
	'dataplanes.list': modelDataplanesResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'data') != null,
			'Missing data list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'dataplanes.get': modelDataplaneResponse,
	'connectorDefinitions.list': modelConnectorDefinitionsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'data') != null,
			'Missing data list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'sources.list': modelSourcesResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every(
						(name) =>
							Array.isArray(Reflect.get(v, name)) ||
							(Reflect.get(v, name) != null &&
								typeof Reflect.get(v, name) === 'object'),
					)),
			'Missing required collection',
		),
	'sources.get': modelSourceResponse,
	'destinations.list': modelDestinationsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every(
						(name) =>
							Array.isArray(Reflect.get(v, name)) ||
							(Reflect.get(v, name) != null &&
								typeof Reflect.get(v, name) === 'object'),
					)),
			'Missing required collection',
		),
	'destinations.get': modelDestinationResponse,
	'connections.list': modelConnectionsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'data') != null,
			'Missing data list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'connections.get': modelConnectionResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['tags'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'workspaces.get': modelWorkspaceResponse,
	'permissions.get': modelPermissionResponse,
	'permissions.list': modelPermissionsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'data') != null,
			'Missing data list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.listForUser': modelOrganizationsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'data') != null,
			'Missing data list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'users.listWithinAnOrganization': modelUsersResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'data') != null,
			'Missing data list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'groups.list': modelGroupsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'data') != null,
			'Missing data list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'groups.get': modelGroupResponse,
	'groups.listMembers': modelGroupMembersResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'data') != null,
			'Missing data list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'groups.listPermissions': modelGroupPermissionsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'data') != null,
			'Missing data list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'tags.list': modelTagsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'data') != null,
			'Missing data list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'tags.get': modelTagResponse,
	'jobs.create': modelJobResponse.refine(
		(v) =>
			v != null && typeof v === 'object' && Reflect.get(v, 'jobId') != null,
		'Missing job or run identifier',
	),
	'jobs.cancel': modelJobResponse,
	'regions.create': z.union([
		responseRegionResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'regions.update': responseRegionResponse,
	'regions.delete': responseRegionResponse,
	'dataplanes.update': responseDataplaneResponse,
	'dataplanes.delete': responseDataplaneResponse,
	'workspaces.listDeclarativeSourceDefinitions':
		responseDeclarativeSourceDefinitionsResponse
			.refine(
				(value) =>
					value !== null &&
					typeof value === 'object' &&
					Reflect.get(value, 'data') != null,
				'Missing data list',
			)
			.refine(
				(v) =>
					v === null ||
					(typeof v === 'object' &&
						['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
				'Missing required collection',
			),
	'workspaces.createDeclarativeSourceDefinition': z.union([
		responseDeclarativeSourceDefinitionResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'workspaces.getDeclarativeSourceDefinition':
		responseDeclarativeSourceDefinitionResponse,
	'workspaces.updateDeclarativeSourceDefinition':
		responseDeclarativeSourceDefinitionResponse,
	'workspaces.deleteDeclarativeSourceDefinition':
		responseDeclarativeSourceDefinitionResponse,
	'workspaces.listSourceDefinitions': responseDefinitionsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'data') != null,
			'Missing data list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'workspaces.createSourceDefinition': z.union([
		responseDefinitionResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'workspaces.getSourceDefinition': responseDefinitionResponse,
	'workspaces.updateSourceDefinition': responseDefinitionResponse,
	'workspaces.deleteSourceDefinition': responseDefinitionResponse,
	'workspaces.listDestinationDefinitions': responseDefinitionsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'data') != null,
			'Missing data list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['data'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'workspaces.createDestinationDefinition': z.union([
		responseDefinitionResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'workspaces.getDestinationDefinition': responseDefinitionResponse,
	'workspaces.updateDestinationDefinition': responseDefinitionResponse,
	'workspaces.deleteDestinationDefinition': responseDefinitionResponse,
	'sources.create': responseSourceResponse,
	'sources.update': responseSourceResponse,
	'sources.delete': z.null(),
	'destinations.create': responseDestinationResponse,
	'destinations.delete': z.null(),
	'destinations.update': responseDestinationResponse,
	'connections.create': z.union([
		responseConnectionResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'connections.update': responseConnectionResponse,
	'connections.delete': z.null(),
	'streams.getProperties': z.array(jsonObject),
	'workspaces.create': responseWorkspaceResponse,
	'workspaces.update': responseWorkspaceResponse,
	'workspaces.delete': z.null(),
	'workspaces.createOrUpdateWorkspaceOAuthCredentials': z.null(),
	'workspaces.deleteOAuthCredentials': z.null(),
	'permissions.update': responsePermissionResponse,
	'permissions.delete': z.null(),
	'permissions.create': z.union([
		responsePermissionResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'organizations.createOrUpdateOrganizationOAuthCredentials': z.null(),
	'organizations.deleteOAuthCredentials': z.null(),
	'groups.create': z.union([
		responseGroupResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'groups.update': responseGroupResponse,
	'groups.delete': z.null(),
	'groups.addMember': z.union([
		responseGroupMemberResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'groups.removeMember': z.null(),
	'groups.createPermission': z.union([
		responseGroupPermissionResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'groups.deletePermission': z.null(),
	'tags.create': responseTagResponse,
	'tags.delete': z.null(),
	'tags.update': responseTagResponse,
	'embedded.listOrganizationsByUser': responseEmbeddedOrganizationsList
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['organizations'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'regions.changeAvailability': responseRegionResponse,
	'workspaces.createWithNotifications': z.union([
		responseWorkspaceResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
};
