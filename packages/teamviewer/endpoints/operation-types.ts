// Generated from TeamViewer's OpenAPI spec (https://webapi.teamviewer.com/api/v1/docs/swagger-ui-init.js,
// fetched 2026-12-11); teamviewer-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. The runtime projects the reviewed response fields from the manifest.

export type TeamViewerJsonValue =
	| null
	| boolean
	| number
	| string
	| TeamViewerJsonValue[]
	| { [key: string]: TeamViewerJsonValue | undefined };

export const TEAMVIEWER_OPERATION_IDS = [
	'account.ping',
	'company.get',
	'contactGroups.get',
	'contactGroups.list',
	'customFieldDefinitions.create',
	'customFieldDefinitions.delete',
	'customFieldDefinitions.list',
	'customFieldDefinitions.update',
	'inventory.getHardware',
	'inventory.getSoftware',
	'managedDevices.get',
	'managedDevices.list',
	'managedDevices.listCompany',
	'managedDevices.listGroups',
	'managedDevices.updateDescription',
	'managedGroups.create',
	'managedGroups.delete',
	'managedGroups.get',
	'managedGroups.list',
	'managedGroups.listCompany',
	'managedGroups.listDevices',
	'managedGroups.listPendingDevices',
	'managedGroups.rename',
	'userGroups.get',
	'userGroups.list',
] as const;

export type TeamViewerOperationId = (typeof TEAMVIEWER_OPERATION_IDS)[number];

export type TeamViewerCoreUtilsDateTimeUtc = string;

export type TeamViewerSystemNullable1CoreUtilsDateTimeUtcCoreVersion1000CultureNeutralPublicKeyTokenNull =
	{
		_underlyingValue?: string | null;
	};

/** Model of the company's data */
export type TeamViewerTeamViewerRoleWebApiModelsCompanyCompanyResponse = {
	/** The id of the company. */
	companyId?: number | null;
	/** The name of the company. */
	companyName?: string | null;
	createdAt?: TeamViewerSystemNullable1CoreUtilsDateTimeUtcCoreVersion1000CultureNeutralPublicKeyTokenNull | null;
};

/** Represents a company-level device custom field definition (the field schema shared across the whole company). */
export type TeamViewerTeamViewerRoleWebApiModelsCustomFieldsCustomFieldDefinitionModel =
	{
		/** The unique identifier of the custom field definition. This is the same value referenced as fieldKeyId when setting or deleting a custom field value on a device. */
		fieldKeyId?: string | null;
		/** The name (key) of the custom field. */
		fieldKey?: string | null;
		/** The type of the custom field (currently only "string"). */
		fieldType?: string | null;
		/** The optional description of the custom field. */
		description?: string | null;
		createdAt?: TeamViewerCoreUtilsDateTimeUtc | null;
		updatedAt?: TeamViewerCoreUtilsDateTimeUtc | null;
	};

export type TeamViewerTeamViewerRoleWebApiModelsGetAllGroupsResponse = {
	groups?: Array<TeamViewerTeamViewerRoleWebApiModelsGetGroupResponse> | null;
};

export type TeamViewerTeamViewerRoleWebApiModelsGetGroupResponse = {
	id?: string | null;
	name?: string | null;
	permissions?: string | null;
	policy_id?: string | null;
};

/** Generic paged list response */
export type TeamViewerTeamViewerRoleWebApiModelsListResponse1TeamViewerRoleWebApiModelsCustomFieldsCustomFieldDefinitionModelTeamViewerRoleWebApiVersion1000CultureNeutralPublicKeyTokenNull =
	{
		/** The pagination token used to display the current page of resources. If null, this is the first page. */
		currentPaginationToken?: string | null;
		/** The pagination token that can be used to fetch the next page of resources. If null, this is the last page. */
		nextPaginationToken?: string | null;
		/** Items of the current page. */
		resources?: Array<TeamViewerTeamViewerRoleWebApiModelsCustomFieldsCustomFieldDefinitionModel> | null;
	};

/** Generic paged list response */
export type TeamViewerTeamViewerRoleWebApiModelsListResponse1TeamViewerRoleWebApiModelsManagedDeviceV2ManagedDeviceModelTeamViewerRoleWebApiVersion1000CultureNeutralPublicKeyTokenNull =
	{
		/** The pagination token used to display the current page of resources. If null, this is the first page. */
		currentPaginationToken?: string | null;
		/** The pagination token that can be used to fetch the next page of resources. If null, this is the last page. */
		nextPaginationToken?: string | null;
		/** Items of the current page. */
		resources?: Array<TeamViewerTeamViewerRoleWebApiModelsManagedDeviceV2ManagedDeviceModel> | null;
	};

/** Generic paged list response */
export type TeamViewerTeamViewerRoleWebApiModelsListResponse1TeamViewerRoleWebApiModelsManagedDeviceV2ManagedGroupModelTeamViewerRoleWebApiVersion1000CultureNeutralPublicKeyTokenNull =
	{
		/** The pagination token used to display the current page of resources. If null, this is the first page. */
		currentPaginationToken?: string | null;
		/** The pagination token that can be used to fetch the next page of resources. If null, this is the last page. */
		nextPaginationToken?: string | null;
		/** Items of the current page. */
		resources?: Array<TeamViewerTeamViewerRoleWebApiModelsManagedDeviceV2ManagedGroupModel> | null;
	};

/** Generic paged list response */
export type TeamViewerTeamViewerRoleWebApiModelsListResponse1TeamViewerRoleWebApiModelsManagedDeviceV2PendingManagedDeviceModelTeamViewerRoleWebApiVersion1000CultureNeutralPublicKeyTokenNull =
	{
		/** The pagination token used to display the current page of resources. If null, this is the first page. */
		currentPaginationToken?: string | null;
		/** The pagination token that can be used to fetch the next page of resources. If null, this is the last page. */
		nextPaginationToken?: string | null;
		/** Items of the current page. */
		resources?: Array<TeamViewerTeamViewerRoleWebApiModelsManagedDeviceV2PendingManagedDeviceModel> | null;
	};

/** Generic paged list response */
export type TeamViewerTeamViewerRoleWebApiModelsListResponse1TeamViewerRoleWebApiModelsUserGroupsUserGroupModelTeamViewerRoleWebApiVersion1000CultureNeutralPublicKeyTokenNull =
	{
		/** The pagination token used to display the current page of resources. If null, this is the first page. */
		currentPaginationToken?: string | null;
		/** The pagination token that can be used to fetch the next page of resources. If null, this is the last page. */
		nextPaginationToken?: string | null;
		/** Items of the current page. */
		resources?: Array<TeamViewerTeamViewerRoleWebApiModelsUserGroupsUserGroupModel> | null;
	};

export type TeamViewerTeamViewerRoleWebApiModelsManagedDeviceV2ManagedDeviceDetailModel =
	{
		/** TeamViewer policy identifier. Not set, if no policy is assigned to the device. */
		teamviewerPolicyId?: string | null;
		/** The managed group chain ID from which the policy is inherited. Only set when the policy is inherited from a group. */
		inheritedPolicyGroupId?: string | null;
		/** TeamViewerClient Verion */
		teamViewerVersion?: string | null;
		/** Identifier of the device in the Managed Devices system. */
		id?: string | null;
		/** The TeamViewer identifier of the device. */
		teamviewerId?: (number | string) | null;
		/** Display name of the device. */
		name?: string | null;
		/** Online status of the device. */
		isOnline?: boolean | null;
		/** LastSeen time of the offline device. Will be set only for offline devices */
		last_seen?: string | null;
	};

export type TeamViewerTeamViewerRoleWebApiModelsManagedDeviceV2ManagedDeviceModel =
	{
		/** Identifier of the device in the Managed Devices system. */
		id?: string | null;
		/** The TeamViewer identifier of the device. */
		teamviewerId?: (number | string) | null;
		/** Display name of the device. */
		name?: string | null;
		/** Online status of the device. */
		isOnline?: boolean | null;
		/** LastSeen time of the offline device. Will be set only for offline devices */
		last_seen?: string | null;
	};

export type TeamViewerTeamViewerRoleWebApiModelsManagedDeviceV2ManagedGroupModel =
	{
		/** Identifier of the Managed Group. */
		id?: string | null;
		/** Display name of the Managed Group. */
		name?: string | null;
	};

export type TeamViewerTeamViewerRoleWebApiModelsManagedDeviceV2PendingManagedDeviceModel =
	{
		/** The type of pending operation on the device. */
		pendingOperation?: number | null;
		/** Identifier of the device in the Managed Devices system. */
		id?: string | null;
		/** The TeamViewer identifier of the device. */
		teamviewerId?: (number | string) | null;
		/** Display name of the device. */
		name?: string | null;
		/** Online status of the device. */
		isOnline?: boolean | null;
		/** LastSeen time of the offline device. Will be set only for offline devices */
		last_seen?: string | null;
	};

export type TeamViewerTeamViewerRoleWebApiModelsMonitoringGetDeviceHardwareResponse =
	{
		/** A TeamViewer identifier. Use a decimal string for values beyond the safe JavaScript integer range. */
		teamviewer_id?: (number | string) | null;
		device_name?: string | null;
		group_name?: string | null;
		items?: Array<TeamViewerTeamViewerRoleWebApiModelsMonitoringHardwareItem> | null;
	};

export type TeamViewerTeamViewerRoleWebApiModelsMonitoringGetDeviceSoftwareResponse =
	{
		/** A TeamViewer identifier. Use a decimal string for values beyond the safe JavaScript integer range. */
		teamviewer_id?: (number | string) | null;
		device_name?: string | null;
		group_name?: string | null;
		items?: Array<TeamViewerTeamViewerRoleWebApiModelsMonitoringSoftwareItem> | null;
	};

export type TeamViewerTeamViewerRoleWebApiModelsMonitoringHardwareItem = {
	name?: string | null;
	type?: number | null;
	details?: string | null;
	manufacturer?: string | null;
};

export type TeamViewerTeamViewerRoleWebApiModelsMonitoringSoftwareItem = {
	Id?: string | null;
	type?: number | null;
	name?: string | null;
	version?: string | null;
	modified_date?: string | null;
};

export type TeamViewerTeamViewerRoleWebApiModelsPingResponse = {
	token_valid?: boolean | null;
};

/** A user group. */
export type TeamViewerTeamViewerRoleWebApiModelsUserGroupsUserGroupModel = {
	/** Identifier of the user group. */
	id?: (number | string) | null;
	/** Display name of the user group. */
	name?: string | null;
	/** Creation source type of user group. (1 - API, 2 - UI, 3 - SCIM) */
	creationSourceType?: number | null;
	/** Linked default TeamViewer License id */
	defaultTeamViewerLicenseId?: string | null;
};

export type TeamViewerOperationInputs = {
	'account.ping': Record<string, never>;
	'company.get': Record<string, never>;
	'contactGroups.get': {
		/** GroupId of group */
		id: string;
	};
	'contactGroups.list': {
		/** Name of the group */
		name?: string;
		/** Is group shared or not */
		shared?: boolean;
		/** Is name should match completely or not */
		shouldMatchFullName?: boolean;
	};
	'customFieldDefinitions.create': {
		/** The name (key) of the custom field. Required. */
		fieldKey: string;
		/** The optional description of the custom field. */
		description?: string;
	};
	'customFieldDefinitions.delete': {
		/** The unique identifier of the custom field definition. */
		id: string;
	};
	'customFieldDefinitions.list': Record<string, never>;
	'customFieldDefinitions.update': {
		/** The unique identifier of the custom field definition. */
		id: string;
		/** The name (key) of the custom field. Required. */
		fieldKey: string;
		/** The optional description of the custom field. */
		description?: string;
	};
	'inventory.getHardware': {
		/** A TeamViewer identifier. Use a decimal string for values beyond the safe JavaScript integer range. */
		deviceId: number | string;
	};
	'inventory.getSoftware': {
		/** A TeamViewer identifier. Use a decimal string for values beyond the safe JavaScript integer range. */
		deviceId: number | string;
	};
	'managedDevices.get': {
		/** The management ID of the device. */
		id: string;
	};
	'managedDevices.list': {
		/** Used for pagination. To fetch the next batch of result items, provide the value received as "nextPaginationToken" from the previous call. Will fetch the first page if not given. */
		paginationToken?: string;
	};
	'managedDevices.listCompany': {
		/** Used for pagination. To fetch the next page of result items, provide the value received as "nextPaginationToken" from the previous call. Will fetch the first page if not given. */
		paginationToken?: string;
	};
	'managedDevices.listGroups': {
		/** The management ID of the device. */
		id: string;
	};
	'managedDevices.updateDescription': {
		/** The management ID of the device. */
		id: string;
		deviceDescription: string;
	};
	'managedGroups.create': {
		/** Name of the managed group to create. */
		name: string;
	};
	'managedGroups.delete': {
		/** The managed group ID. */
		id: string;
	};
	'managedGroups.get': {
		/** The managed group ID. */
		id: string;
	};
	'managedGroups.list': {
		/** Used for pagination. To fetch the next batch of result items, provide the value received as "nextPaginationToken" from the previous call. Will fetch the first page if not given. */
		paginationToken?: string;
	};
	'managedGroups.listCompany': {
		/** Used for pagination. To fetch the next batch of result items, provide the value received as "nextPaginationToken" from the previous call. Will fetch the first page if not given. */
		paginationToken?: string;
	};
	'managedGroups.listDevices': {
		/** The managed group ID. */
		id: string;
		/** Used for pagination. To fetch the next batch of result items, provide the value received as "nextPaginationToken" from the previous call. Will fetch the first page if not given. */
		paginationToken?: string;
	};
	'managedGroups.listPendingDevices': {
		/** The managed group ID. */
		id: string;
		/** Used for pagination. To fetch the next batch of result items, provide the value received as "nextPaginationToken" from the previous call. Will fetch the first page if not given. */
		paginationToken?: string;
	};
	'managedGroups.rename': {
		/** The managed group ID. */
		id: string;
		name: string;
	};
	'userGroups.get': {
		/** The user group identifier */
		groupId: number | string;
	};
	'userGroups.list': {
		/** Used for pagination. To fetch the next batch of result items, provide the value received as "nextPaginationToken" from the previous call. Will fetch the first page if not given. */
		paginationToken?: string;
		/** Optionally limit the number of items returned per page. If not given, the default page size is used. */
		limit?: number;
	};
};

type TeamViewerProviderOutputs = {
	'account.ping': TeamViewerTeamViewerRoleWebApiModelsPingResponse;
	'company.get': TeamViewerTeamViewerRoleWebApiModelsCompanyCompanyResponse;
	'contactGroups.get': TeamViewerTeamViewerRoleWebApiModelsGetGroupResponse;
	'contactGroups.list': TeamViewerTeamViewerRoleWebApiModelsGetAllGroupsResponse;
	'customFieldDefinitions.create': TeamViewerTeamViewerRoleWebApiModelsCustomFieldsCustomFieldDefinitionModel;
	'customFieldDefinitions.delete': {
		/** TeamViewer accepted the call; it answered with no body. */
		success: true;
	};
	'customFieldDefinitions.list': TeamViewerTeamViewerRoleWebApiModelsListResponse1TeamViewerRoleWebApiModelsCustomFieldsCustomFieldDefinitionModelTeamViewerRoleWebApiVersion1000CultureNeutralPublicKeyTokenNull;
	'customFieldDefinitions.update': TeamViewerTeamViewerRoleWebApiModelsCustomFieldsCustomFieldDefinitionModel;
	'inventory.getHardware': TeamViewerTeamViewerRoleWebApiModelsMonitoringGetDeviceHardwareResponse;
	'inventory.getSoftware': TeamViewerTeamViewerRoleWebApiModelsMonitoringGetDeviceSoftwareResponse;
	'managedDevices.get': TeamViewerTeamViewerRoleWebApiModelsManagedDeviceV2ManagedDeviceDetailModel;
	'managedDevices.list': TeamViewerTeamViewerRoleWebApiModelsListResponse1TeamViewerRoleWebApiModelsManagedDeviceV2ManagedDeviceModelTeamViewerRoleWebApiVersion1000CultureNeutralPublicKeyTokenNull;
	'managedDevices.listCompany': TeamViewerTeamViewerRoleWebApiModelsListResponse1TeamViewerRoleWebApiModelsManagedDeviceV2ManagedDeviceModelTeamViewerRoleWebApiVersion1000CultureNeutralPublicKeyTokenNull;
	'managedDevices.listGroups': TeamViewerTeamViewerRoleWebApiModelsListResponse1TeamViewerRoleWebApiModelsManagedDeviceV2ManagedGroupModelTeamViewerRoleWebApiVersion1000CultureNeutralPublicKeyTokenNull;
	'managedDevices.updateDescription': {
		/** TeamViewer accepted the call; it answered with no body. */
		success: true;
	};
	'managedGroups.create': TeamViewerTeamViewerRoleWebApiModelsManagedDeviceV2ManagedGroupModel;
	'managedGroups.delete': {
		/** TeamViewer accepted the call; it answered with no body. */
		success: true;
	};
	'managedGroups.get': TeamViewerTeamViewerRoleWebApiModelsManagedDeviceV2ManagedGroupModel;
	'managedGroups.list': TeamViewerTeamViewerRoleWebApiModelsListResponse1TeamViewerRoleWebApiModelsManagedDeviceV2ManagedGroupModelTeamViewerRoleWebApiVersion1000CultureNeutralPublicKeyTokenNull;
	'managedGroups.listCompany': TeamViewerTeamViewerRoleWebApiModelsListResponse1TeamViewerRoleWebApiModelsManagedDeviceV2ManagedGroupModelTeamViewerRoleWebApiVersion1000CultureNeutralPublicKeyTokenNull;
	'managedGroups.listDevices': TeamViewerTeamViewerRoleWebApiModelsListResponse1TeamViewerRoleWebApiModelsManagedDeviceV2ManagedDeviceModelTeamViewerRoleWebApiVersion1000CultureNeutralPublicKeyTokenNull;
	'managedGroups.listPendingDevices': TeamViewerTeamViewerRoleWebApiModelsListResponse1TeamViewerRoleWebApiModelsManagedDeviceV2PendingManagedDeviceModelTeamViewerRoleWebApiVersion1000CultureNeutralPublicKeyTokenNull;
	'managedGroups.rename': TeamViewerTeamViewerRoleWebApiModelsManagedDeviceV2ManagedGroupModel;
	'userGroups.get': TeamViewerTeamViewerRoleWebApiModelsUserGroupsUserGroupModel;
	'userGroups.list': TeamViewerTeamViewerRoleWebApiModelsListResponse1TeamViewerRoleWebApiModelsUserGroupsUserGroupModelTeamViewerRoleWebApiVersion1000CultureNeutralPublicKeyTokenNull;
};

export type TeamViewerOperationOutputs = {
	[Id in keyof TeamViewerProviderOutputs]:
		| TeamViewerProviderOutputs[Id]
		| { ok: true; status: number };
};
