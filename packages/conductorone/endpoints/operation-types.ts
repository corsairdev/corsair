// Generated from Conductorone's OpenAPI spec (https://www.c1.ai/api/openapi.yaml,
// fetched 2026-12-12); conductorone-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { writeOperationIds } from './manifest';

export type ConductoroneJsonValue =
	| null
	| boolean
	| number
	| string
	| ConductoroneJsonValue[]
	| { [key: string]: ConductoroneJsonValue | undefined };

export const CONDUCTORONE_OPERATION_IDS = [
	'appUsers.list',
	'appUsers.listAppUsersForUser',
	'appUsers.search',
	'appUsers.update',
	'apps.create',
	'apps.delete',
	'apps.get',
	'apps.list',
	'apps.search',
	'apps.update',
	'catalogs.create',
	'catalogs.delete',
	'catalogs.get',
	'catalogs.list',
	'catalogs.listAllEntitlementIdsPerApp',
	'catalogs.listEntitlementsForAccess',
	'catalogs.listEntitlementsPerCatalog',
	'catalogs.searchEntitlements',
	'catalogs.update',
	'entitlements.create',
	'entitlements.delete',
	'entitlements.get',
	'entitlements.list',
	'entitlements.listForAppResource',
	'entitlements.listForAppUser',
	'entitlements.search',
	'entitlements.searchAppEntitlementsForAppUser',
	'entitlements.searchGrants',
	'entitlements.update',
	'resourceTypes.create',
	'resourceTypes.delete',
	'resourceTypes.get',
	'resourceTypes.list',
	'resourceTypes.update',
	'resources.create',
	'resources.delete',
	'resources.get',
	'resources.list',
	'resources.search',
	'resources.update',
	'systemLogs.list',
	'tasks.get',
	'tasks.listAudits',
	'tasks.search',
	'users.get',
	'users.getUserProfileTypes',
	'users.list',
	'users.search',
] as const;

export type ConductoroneOperationId =
	(typeof CONDUCTORONE_OPERATION_IDS)[number];

/** AgentTrait carries metadata for AI-agent resources surfaced in the Inventory. */
export type ConductoroneC1ApiAppV1AgentTraitInput = {
	/** The C1 app user ID of the service-account identity this agent authenticates as. Empty if the backing identity has not yet been resolved. */
	identityAppUserId?: string;
	/** The agent's lifecycle status (READY, DISABLED, DELETED). */
	status?:
		| 'AGENT_STATUS_UNSPECIFIED'
		| 'AGENT_STATUS_READY'
		| 'AGENT_STATUS_DISABLED'
		| 'AGENT_STATUS_DELETED';
};

/** Matches entitlements whose annotations contain `key` with exactly `value`. */
export type ConductoroneC1ApiAppV1AnnotationMatchInput = {
	/** The key field. */
	key?: string;
	/** The full value pattern is enforced server-side by pkg/annotations where criteria are saved. */
	value?: string;
};

/** The App object provides all of the details for an app, as well as some configuration. */
export type ConductoroneC1ApiAppV1AppInput = {
	/** How this app models access. Derived during uplift from the app's resource type traits. Sparse ACL feature. */
	accessModel?:
		| 'APP_ACCESS_MODEL_UNSPECIFIED'
		| 'APP_ACCESS_MODEL_CLASSIC'
		| 'APP_ACCESS_MODEL_HYBRID'
		| 'APP_ACCESS_MODEL_SPARSE';
	/** Key/value metadata. Up to 16 entries; keys 1-128 chars; values 0-256 chars; URL-safe ASCII. Keys starting with `c1/` are reserved. Updates have PATCH semantics: keys absent from the request are preserved; an empty value deletes the key. Well-known keys: `managed_by`, `iac_workspace`,… */
	annotations?: Record<string, string>;
	appUserMapper?: ConductoroneC1ApiAppV1AppUserMapperInput | null;
	/** The ID of the Certify Policy associated with this App. */
	certifyPolicyId?: string;
	/** The connectorVersion field. */
	connectorVersion?: number;
	/** The ID for the default request catalog for this app. */
	defaultRequestCatalogId?: string;
	/** The app's description. */
	description?: string;
	/** The app's display name. */
	displayName?: string;
	/** When enabled, resource ownership is sourced from the connector. */
	enableConnectorSourcedOwnership?: boolean;
	/** When true, entitlements in this app default their description to their resource's description from the connector. Entitlements whose description was manually edited keep that text. */
	entitlementsUseResourceDescription?: boolean;
	/** The ID of the Grant Policy associated with this App. */
	grantPolicyId?: string;
	/** The URL of an icon to display for the app. */
	iconUrl?: string;
	/** The identityMatching field. */
	identityMatching?:
		| 'APP_USER_IDENTITY_MATCHING_UNSPECIFIED'
		| 'APP_USER_IDENTITY_MATCHING_STRICT'
		| 'APP_USER_IDENTITY_MATCHING_DISPLAY_NAME'
		| 'APP_USER_IDENTITY_MATCHING_CUSTOM';
	/** If you add instructions here, they will be shown to users in the access request form when requesting access for this app. */
	instructions?: string;
	/** The isManuallyManaged field. */
	isManuallyManaged?: boolean;
	/** An HTTPS URL that users with access to the app can open from the app catalog to sign in to the app. Returned only to app owners and system owners. */
	loginUrl?: string;
	/** When true, the app catalog shows login_url to users who currently have access to the app. Defaults to false. Returned only to app owners and system owners. */
	loginUrlVisible?: boolean;
	matchBatonRef?: ConductoroneC1ApiAppV1AppMatchBatonRefInput | null;
	/** The cost of an app per-seat, so that total cost can be calculated by the grant count. Must be between 0 and 1,000,000 (USD per seat per month). On update, -1 resets the cost to its default. */
	monthlyCostUsd?: number;
	/** When enabled, revoking a grant also revokes the grants that source it. */
	revokeGrantSources?: boolean;
	/** The ID of the Revoke Policy associated with this App. */
	revokePolicyId?: string;
	/** The strictAccessEntitlementProvisioning field. */
	strictAccessEntitlementProvisioning?: boolean;
};

/** The app entitlement represents one permission in a downstream App (SAAS) that can be granted. For example, GitHub Read vs GitHub Write. This message contains a oneof named max_grant_duration. Only a single field of the following list may be set at a time: - durationUnset - durationGrant */
export type ConductoroneC1ApiAppV1AppEntitlementInput = {
	/** The alias of the app entitlement used by Cone. Also exact-match queryable. */
	alias?: string;
	/** Bounded key/value metadata bag for IaC marking and customer tags. See .rfcs/object-annotations.md §2. Limits: ≤16 entries; keys 1–128 chars matching ^[A-Za-z][A-Za-z0-9._/-]{0,127}$; values 0–256 chars URL-safe ASCII; total serialized ≤ 4096 bytes. Keys matching ^c1/ are reserved. Well-known… */
	annotations?: Record<string, string>;
	/** The ID of the app that is associated with the app entitlement. */
	appId?: string;
	/** The ID of the app resource that is associated with the app entitlement */
	appResourceId?: string;
	/** The ID of the app resource type that is associated with the app entitlement */
	appResourceTypeId?: string;
	/** The ID of the policy that will be used for certify tickets related to the app entitlement. */
	certifyPolicyId?: string;
	/** The IDs of different compliance frameworks associated with this app entitlement ex (SOX, HIPAA, PCI, etc.) */
	complianceFrameworkValueIds?: Array<string> | null;
	/** Flag to indicate if app-level access request defaults have been applied to the entitlement */
	defaultValuesApplied?: boolean;
	deprovisionerPolicy?: ConductoroneC1ApiPolicyV1ProvisionPolicyInput | null;
	/** The description of the app entitlement. */
	description?: string;
	/** The display name of the app entitlement. */
	displayName?: string;
	durationGrant?: string | null;
	durationUnset?: Record<string, ConductoroneJsonValue> | null;
	/** This enables tasks to be created in an emergency and use a selected emergency access policy. */
	emergencyGrantEnabled?: boolean;
	/** The ID of the policy that will be used for emergency access grant tasks. */
	emergencyGrantPolicyId?: string;
	/** The ID of the policy that will be used for grant tickets related to the app entitlement. */
	grantPolicyId?: string;
	/** Flag to indicate if the app entitlement is manually managed. */
	isManuallyManaged?: boolean;
	/** An identifier used to match this entitlement to a connector-synced entitlement during sync. */
	matchBatonId?: string;
	/** Flag to indicate if the app-level access request settings have been overridden for the entitlement */
	overrideAccessRequestsDefaults?: boolean;
	provisionerPolicy?: ConductoroneC1ApiPolicyV1ProvisionPolicyInput | null;
	/** The purpose of this entitlement (e.g., assignment, permission, ownership). */
	purpose?:
		| 'APP_ENTITLEMENT_PURPOSE_VALUE_UNSPECIFIED'
		| 'APP_ENTITLEMENT_PURPOSE_VALUE_ASSIGNMENT'
		| 'APP_ENTITLEMENT_PURPOSE_VALUE_PERMISSION'
		| 'APP_ENTITLEMENT_PURPOSE_VALUE_OWNERSHIP';
	/** The ID of the request schema associated with this app entitlement. */
	requestSchemaId?: string;
	/** The ID of the policy that will be used for revoke tickets related to the app entitlement */
	revokePolicyId?: string;
	/** The ID of the risk level assigned to this entitlement. */
	riskLevelValueId?: string;
	/** The slug is displayed as an oval next to the name in the frontend of C1, it tells you what permission the entitlement grants. See https://www.conductorone.com/docs/product/admin/entitlements/ */
	slug?: string;
	/** Map to tell us which connector the entitlement came from. */
	sourceConnectorIds?: Record<string, string>;
	userEditedMask?: string | null;
};

/** The app entitlement expand mask allows the user to get additional information when getting responses containing app entitlement views. */
export type ConductoroneC1ApiAppV1AppEntitlementExpandMaskInput = {
	/** Array of strings to describe which items to expand on the return value. Can be any combination of "*", "app_id", "app_resource_type_id", or "app_resource_id". */
	paths?: Array<string> | null;
};

/** The AppEntitlementRef message. */
export type ConductoroneC1ApiAppV1AppEntitlementRefInput = {
	/** The appId field. */
	appId?: string;
	/** The id field. */
	id?: string;
};

/** AppMatchBatonRef identifies the connector application that should adopt a manually-created application during uplift. */
export type ConductoroneC1ApiAppV1AppMatchBatonRefInput = {
	/** Application that owns the connector. */
	appId: string;
	/** Connector that discovers the application. */
	connectorId: string;
	/** Canonical connector-v2 application resource ID in `<resource_type>::<resource_id>` form (for example, `app::0oa123`). */
	externalId: string;
};

/** The app resource message is a single resource that can have entitlements. This message contains a oneof named metadata. Only a single field of the following list may be set at a time: - secretTrait */
export type ConductoroneC1ApiAppV1AppResourceInput = {
	/** The access config ID for this resource. May be empty. Must be one of the builtin access config IDs or empty. */
	accessConfigId?: string;
	agentTrait?: ConductoroneC1ApiAppV1AgentTraitInput | null;
	/** Bounded key/value metadata bag for IaC marking and customer tags. See .rfcs/object-annotations.md §2. Limits: ≤16 entries; keys 1–128 chars matching ^[A-Za-z][A-Za-z0-9._/-]{0,127}$; values 0–256 chars URL-safe ASCII; total serialized ≤ 4096 bytes. Keys matching ^c1/ are reserved. Well-known… */
	annotations?: Record<string, string>;
	/** The app that this resource belongs to. */
	appId?: string;
	/** The resource type that this resource is. */
	appResourceTypeId?: string;
	/** A custom description that can be set for a resource. */
	customDescription?: string;
	/** The description set for the resource. */
	description?: string;
	/** The display name for this resource. */
	displayName?: string;
	/** The number of grants to this resource. */
	grantCount?: string;
	/** The id of the resource. */
	id?: string;
	/** The matchBatonId field. */
	matchBatonId?: string;
	/** The parent resource id, if this resource is a child of another resource. */
	parentAppResourceId?: string;
	/** The parent resource type id, if this resource is a child of another resource. */
	parentAppResourceTypeId?: string;
	secretTrait?: ConductoroneC1ApiAppV1SecretTraitInput | null;
};

/** The app resource expand mask lets you get information about related objects from the request. */
export type ConductoroneC1ApiAppV1AppResourceExpandMaskInput = {
	/** The app resource expanded fields. May be any combination of "*", "app_id", "app_resource_type_id", "parent_app_resource_type_id", and "parent_app_resource_id". */
	paths?: Array<string> | null;
};

/** A reference to a specific app resource by its composite key. */
export type ConductoroneC1ApiAppV1AppResourceRefInput = {
	/** The ID of the app that owns the resource. */
	appId?: string;
	/** The ID of the resource type that classifies this resource. */
	appResourceTypeId?: string;
	/** The unique ID of the app resource. */
	id?: string;
};

/** The AppResourceType is referenced by an app entitlement defining its resource types. Commonly things like Group or Role. */
export type ConductoroneC1ApiAppV1AppResourceTypeInput = {
	/** The display name of the app resource type. */
	displayName?: string;
	/** Associated trait ids */
	traitIds?: Array<string> | null;
};

/** Application User that represents an account in the application. */
export type ConductoroneC1ApiAppV1AppUserInput = {
	/** The appplication user type. Type can be user, system or service. */
	appUserType?:
		| 'APP_USER_TYPE_UNSPECIFIED'
		| 'APP_USER_TYPE_USER'
		| 'APP_USER_TYPE_SERVICE_ACCOUNT'
		| 'APP_USER_TYPE_SYSTEM_ACCOUNT';
	status?: ConductoroneC1ApiAppV1AppUserStatusInput | null;
};

/** The AppUserExpandMask message contains a list of paths to expand in the response. */
export type ConductoroneC1ApiAppV1AppUserExpandMaskInput = {
	/** The paths to expand in the response. May be any combination of "*", "identity_user_id", "app_id", and "last_usage". */
	paths?: Array<string> | null;
};

/** AppUserMapper configures custom account mapping for uplift. */
export type ConductoroneC1ApiAppV1AppUserMapperInput = {
	/** Ordered list of match cases. Each case defines a pair of CEL key extractors. */
	mappingCases?: Array<ConductoroneC1ApiAppV1AppUserMapperMatchCaseInput> | null;
};

/** AppUserMapperMatchCase defines a single matching rule for uplift account mapping. */
export type ConductoroneC1ApiAppV1AppUserMapperMatchCaseInput = {
	/** CEL expression evaluated against an AppUser to produce match key(s). */
	appUserKeyCel?: string;
	/** CEL expression evaluated against a User to produce match key(s). */
	userKeyCel?: string;
};

/** The AppUserRef message. */
export type ConductoroneC1ApiAppV1AppUserRefInput = {
	/** The ID of the application. */
	appId?: string;
	/** The ID of the app user. */
	id?: string;
};

/** The satus of the applicaiton user. */
export type ConductoroneC1ApiAppV1AppUserStatusInput = Record<
	string,
	ConductoroneJsonValue
>;

/** Matches a top-level resource profile key. Scalar text matches an equal scalar or list member; JSON numbers and booleans match their typed equivalents; JSON arrays require the stored list to contain every element. */
export type ConductoroneC1ApiAppV1ResourceProfileMatchInput = {
	/** The key field. */
	key?: string;
	/** The value field. */
	value?: string;
};

/** Pairs a resource type with the app that defines it. A resource type id (and even its display name) is only unique within its app -- some system-wide types like Credential reuse the same id across every app -- so this is the only way to select one unambiguously. Deliberately not… */
export type ConductoroneC1ApiAppV1ResourceTypeRefInput = {
	/** The appId field. */
	appId?: string;
	/** The id field. */
	id?: string;
};

/** The SecretTrait message. */
export type ConductoroneC1ApiAppV1SecretTraitInput = {
	/** The AppUser id that created this credential. Read-only; resolved from the model during uplift. Distinct from identity_app_user_id (the holder) and from the resource's Owner (a separate assignment, not part of this message). */
	createdByAppUserId?: string;
	/** Platform-specific credential subtype detail, finer than credential_type (e.g. "GCP service-account key"). Read-only; translated from the model. */
	credentialDetail?: string;
	/** The identityAppUserId field. */
	identityAppUserId?: string;
	lastUsedAt?: string | null;
	secretCreatedAt?: string | null;
	secretExpiresAt?: string | null;
};

/** This provision step indicates that account lifecycle action should be called to provision this entitlement. */
export type ConductoroneC1ApiPolicyV1ActionProvisionInput = {
	/** The actionName field. */
	actionName?: string;
	/** The appId field. */
	appId?: string;
	/** The connectorId field. */
	connectorId?: string;
	/** The displayName field. */
	displayName?: string;
};

/** AppOwnerProvisioner resolves to app owners. */
export type ConductoroneC1ApiPolicyV1AppOwnerProvisionerInput = {
	/** Whether the provisioner can reassign the task. */
	allowReassignment?: boolean;
	/** Fallback user IDs if no app owners are found. */
	fallbackUserIds?: Array<string> | null;
};

/** Indicates that a connector should perform the provisioning. This object has no fields. This message contains a oneof named provision_type. Only a single field of the following list may be set at a time: - defaultBehavior - account - deleteAccount */
export type ConductoroneC1ApiPolicyV1ConnectorProvisionInput = {
	account?: ConductoroneC1ApiPolicyV1ConnectorProvisionAccountProvisionInput | null;
	defaultBehavior?: ConductoroneC1ApiPolicyV1ConnectorProvisionDefaultBehaviorInput | null;
	deleteAccount?: ConductoroneC1ApiPolicyV1ConnectorProvisionDeleteAccountInput | null;
};

/** The AccountProvision message. This message contains a oneof named storage_type. Only a single field of the following list may be set at a time: - saveToVault - doNotSave */
export type ConductoroneC1ApiPolicyV1ConnectorProvisionAccountProvisionInput = {
	config?: Record<string, ConductoroneJsonValue> | null;
	/** The connectorId field. */
	connectorId?: string;
	doNotSave?: ConductoroneC1ApiPolicyV1ConnectorProvisionDoNotSaveInput | null;
	saveToVault?: ConductoroneC1ApiPolicyV1ConnectorProvisionSaveToVaultInput | null;
	/** The schemaId field. */
	schemaId?: string;
};

/** The DefaultBehavior message. */
export type ConductoroneC1ApiPolicyV1ConnectorProvisionDefaultBehaviorInput = {
	/** this checks if the entitlement is enabled by provisioning in a specific connector this can happen automatically and doesn't need any extra info */
	connectorId?: string;
};

/** The DeleteAccount message. */
export type ConductoroneC1ApiPolicyV1ConnectorProvisionDeleteAccountInput = {
	/** The connectorId field. */
	connectorId?: string;
};

/** The DoNotSave message. */
export type ConductoroneC1ApiPolicyV1ConnectorProvisionDoNotSaveInput = Record<
	string,
	ConductoroneJsonValue
>;

/** The SaveToVault message. */
export type ConductoroneC1ApiPolicyV1ConnectorProvisionSaveToVaultInput = {
	/** The vaultIds field. */
	vaultIds?: Array<string> | null;
};

/** This provision step indicates that we should delegate provisioning to the configuration of another app entitlement. This app entitlement does not have to be one from the same app, but MUST be configured as a proxy binding leading into this entitlement. */
export type ConductoroneC1ApiPolicyV1DelegatedProvisionInput = {
	/** The AppID of the entitlement to delegate provisioning to. */
	appId?: string;
	/** The ID of the entitlement we are delegating provisioning to. */
	entitlementId?: string;
	/** No longer supported; create an app entitlement proxy binding instead. Ignored when creating an app entitlement, and always returned as false. */
	implicit?: boolean;
};

/** This provision step is fulfilled by a Latchkey member device producing an MLS Welcome for the recipient. It has no assignee and no instructions because the step is not human-actionable. */
export type ConductoroneC1ApiPolicyV1DevicePlacementProvisionInput = {
	/** The vaultBoundaryId field. */
	vaultBoundaryId?: string;
};

/** EntitlementOwnerProvisioner resolves to entitlement owners. */
export type ConductoroneC1ApiPolicyV1EntitlementOwnerProvisionerInput = {
	/** Whether the provisioner can reassign the task. */
	allowReassignment?: boolean;
	/** Fallback user IDs if no entitlement owners are found. */
	fallbackUserIds?: Array<string> | null;
};

/** ExpressionProvisioner evaluates CEL expressions to determine provisioners. */
export type ConductoroneC1ApiPolicyV1ExpressionProvisionerInput = {
	/** Whether the provisioner can reassign the task. */
	allowReassignment?: boolean;
	/** The CEL expressions to evaluate. */
	expressions?: Array<string> | null;
	/** Fallback user IDs if expression evaluation yields no users. */
	fallbackUserIds?: Array<string> | null;
};

/** This provision step indicates that we should check an external ticket to provision this entitlement */
export type ConductoroneC1ApiPolicyV1ExternalTicketProvisionInput = {
	/** The appId field. */
	appId?: string;
	/** The connectorId field. */
	connectorId?: string;
	/** The externalTicketProvisionerConfigId field. */
	externalTicketProvisionerConfigId?: string;
	/** This field indicates a text body of instructions for the provisioner to indicate. */
	instructions?: string;
};

/** GroupProvisioner resolves to members of a specific group. */
export type ConductoroneC1ApiPolicyV1GroupProvisionerInput = {
	/** Whether the provisioner can reassign the task. */
	allowReassignment?: boolean;
	/** The app group ID (entitlement ID). */
	appGroupId?: string;
	/** The app ID containing the group. */
	appId?: string;
	/** Fallback user IDs if no group members are found. */
	fallbackUserIds?: Array<string> | null;
};

/** ManagerProvisioner resolves to the user's manager. */
export type ConductoroneC1ApiPolicyV1ManagerProvisionerInput = {
	/** Whether the provisioner can reassign the task. */
	allowReassignment?: boolean;
	/** Fallback user IDs if no manager is found. */
	fallbackUserIds?: Array<string> | null;
};

/** Manual provisioning indicates that a human must intervene for the provisioning of this step. */
export type ConductoroneC1ApiPolicyV1ManualProvisionInput = {
	assignee?: ConductoroneC1ApiPolicyV1ProvisionerAssignmentInput | null;
	/** This field indicates a text body of instructions for the provisioner to indicate. */
	instructions?: string;
	/** An array of users that are required to provision during this step. Deprecated: Use assignee field instead for dynamic provisioner assignment. */
	userIds?: Array<string> | null;
};

/** MultiStep indicates that this provision step has multiple steps to process. */
export type ConductoroneC1ApiPolicyV1MultiStepInput = {
	/** The array of provision steps to process. */
	provisionSteps?: Array<ConductoroneC1ApiPolicyV1ProvisionPolicyInput> | null;
};

/** The PolicyRef message. */
export type ConductoroneC1ApiPolicyV1PolicyRefInput = {
	/** The id field. */
	id?: string;
};

/** ProvisionPolicy is a oneOf that indicates how a provision step should be processed. This message contains a oneof named typ. Only a single field of the following list may be set at a time: - connector - manual - delegated - webhook - multiStep - externalTicket - unconfigured - action -… */
export type ConductoroneC1ApiPolicyV1ProvisionPolicyInput = {
	action?: ConductoroneC1ApiPolicyV1ActionProvisionInput | null;
	connector?: ConductoroneC1ApiPolicyV1ConnectorProvisionInput | null;
	delegated?: ConductoroneC1ApiPolicyV1DelegatedProvisionInput | null;
	devicePlacement?: ConductoroneC1ApiPolicyV1DevicePlacementProvisionInput | null;
	externalTicket?: ConductoroneC1ApiPolicyV1ExternalTicketProvisionInput | null;
	manual?: ConductoroneC1ApiPolicyV1ManualProvisionInput | null;
	multiStep?: ConductoroneC1ApiPolicyV1MultiStepInput | null;
	unconfigured?: ConductoroneC1ApiPolicyV1UnconfiguredProvisionInput | null;
	webhook?: ConductoroneC1ApiPolicyV1WebhookProvisionInput | null;
};

/** ProvisionerAssignment defines how a provisioner is dynamically assigned. This message contains a oneof named typ. Only a single field of the following list may be set at a time: - users - appOwners - group - manager - expression - entitlementOwners */
export type ConductoroneC1ApiPolicyV1ProvisionerAssignmentInput = {
	appOwners?: ConductoroneC1ApiPolicyV1AppOwnerProvisionerInput | null;
	entitlementOwners?: ConductoroneC1ApiPolicyV1EntitlementOwnerProvisionerInput | null;
	expression?: ConductoroneC1ApiPolicyV1ExpressionProvisionerInput | null;
	group?: ConductoroneC1ApiPolicyV1GroupProvisionerInput | null;
	manager?: ConductoroneC1ApiPolicyV1ManagerProvisionerInput | null;
	users?: ConductoroneC1ApiPolicyV1UserProvisionerInput | null;
};

/** The UnconfiguredProvision message. */
export type ConductoroneC1ApiPolicyV1UnconfiguredProvisionInput = Record<
	string,
	ConductoroneJsonValue
>;

/** UserProvisioner assigns specific users as provisioners. */
export type ConductoroneC1ApiPolicyV1UserProvisionerInput = {
	/** Whether the provisioner can reassign the task. */
	allowReassignment?: boolean;
	/** The user IDs to assign as provisioners. */
	userIds?: Array<string> | null;
};

/** This provision step indicates that a webhook should be called to provision this entitlement. */
export type ConductoroneC1ApiPolicyV1WebhookProvisionInput = {
	/** The ID of the webhook to call for provisioning. */
	webhookId?: string;
};

/** The RequestCatalog is used for managing which entitlements are requestable, and who can request them. */
export type ConductoroneC1ApiRequestcatalogV1RequestCatalogInput = {
	/** An array of app entitlements that, if the user has, can view the contents of this catalog. */
	accessEntitlements?: Array<ConductoroneC1ApiAppV1AppEntitlementInput> | null;
	/** Bounded key/value metadata bag for IaC marking and customer tags. See .rfcs/object-annotations.md §2. Limits: ≤16 entries; keys 1–128 chars matching ^[A-Za-z][A-Za-z0-9._/-]{0,127}$; values 0–256 chars URL-safe ASCII; total serialized ≤ 4096 bytes. Keys matching ^c1/ are reserved. Well-known… */
	annotations?: Record<string, string>;
	/** The id of the user this request catalog was created by. */
	createdByUserId?: string;
	/** The description of the request catalog. */
	description?: string;
	/** The display name of the request catalog. */
	displayName?: string;
	/** Defines how to handle the request policies of the entitlements in the catalog during enrollment. */
	enrollmentBehavior?:
		| 'REQUEST_CATALOG_ENROLLMENT_BEHAVIOR_UNSPECIFIED'
		| 'REQUEST_CATALOG_ENROLLMENT_BEHAVIOR_BYPASS_ENTITLEMENT_REQUEST_POLICY'
		| 'REQUEST_CATALOG_ENROLLMENT_BEHAVIOR_ENFORCE_ENTITLEMENT_REQUEST_POLICY';
	/** The id of the request catalog. */
	id?: string;
	/** Whether or not this catalog is published. */
	published?: boolean;
	/** Whether all the entitlements in the catalog can be requests at once. Your tenant must have the bundles feature to use this. */
	requestBundle?: boolean;
	/** The type of this access profile: CATALOG (shown as Catalog in the UI), BUNDLE (Role), or CATALOG_AND_BUNDLE (Hybrid). UNSPECIFIED means the profile has not been assigned a type yet; it behaves as Hybrid. To change the type, call Update with "type" in the update mask and send CATALOG, BUNDLE, or… */
	type?:
		| 'REQUEST_CATALOG_TYPE_UNSPECIFIED'
		| 'REQUEST_CATALOG_TYPE_CATALOG'
		| 'REQUEST_CATALOG_TYPE_PROFILE'
		| 'REQUEST_CATALOG_TYPE_CATALOG_AND_BUNDLE'
		| 'REQUEST_CATALOG_TYPE_BUNDLE';
	/** Defines how to handle the revocation of the entitlements in the catalog during unenrollment. */
	unenrollmentBehavior?:
		| 'REQUEST_CATALOG_UNENROLLMENT_BEHAVIOR_UNSPECIFIED'
		| 'REQUEST_CATALOG_UNENROLLMENT_BEHAVIOR_LEAVE_ACCESS_AS_IS'
		| 'REQUEST_CATALOG_UNENROLLMENT_BEHAVIOR_REVOKE_ALL'
		| 'REQUEST_CATALOG_UNENROLLMENT_BEHAVIOR_REVOKE_UNJUSTIFIED';
	/** Defines how to handle the revoke policies of the entitlements in the catalog during unenrollment. */
	unenrollmentEntitlementBehavior?:
		| 'REQUEST_CATALOG_UNENROLLMENT_ENTITLEMENT_BEHAVIOR_UNSPECIFIED'
		| 'REQUEST_CATALOG_UNENROLLMENT_ENTITLEMENT_BEHAVIOR_BYPASS'
		| 'REQUEST_CATALOG_UNENROLLMENT_ENTITLEMENT_BEHAVIOR_ENFORCE';
	/** If this is true, the access entitlement requirement is ignored. */
	visibleToEveryone?: boolean;
};

/** The RequestCatalogExpandMask includes the paths in the catalog view to expand in the return value of this call. */
export type ConductoroneC1ApiRequestcatalogV1RequestCatalogExpandMaskInput = {
	/** An array of paths to be expanded in the response. May be any combination of "*", "created_by_user_id", and "access_entitlements". */
	paths?: Array<string> | null;
};

/** A component of the profile's definition. This message contains a oneof named detail. Only a single field of the following list may be set at a time: - composition - membershipCriteria */
export type ConductoroneC1ApiTaskV1AccessProfileComponentReviewSubjectInput = {
	composition?: ConductoroneC1ApiTaskV1AccessProfileCompositionReviewItemInput | null;
	membershipCriteria?: ConductoroneC1ApiTaskV1AccessProfileMembershipCriteriaReviewItemInput | null;
	profile?: ConductoroneC1ApiTaskV1AccessProfileRefInput | null;
};

/** One component of an access profile's definition that an action task changes. This message contains a oneof named component. Only a single field of the following list may be set at a time: - compositionEntitlement - membershipRule - membershipEntitlement */
export type ConductoroneC1ApiTaskV1AccessProfileComponentTargetInput = {
	accessProfile?: ConductoroneC1ApiTaskV1AccessProfileRefInput | null;
	compositionEntitlement?: ConductoroneC1ApiAppV1AppEntitlementRefInput | null;
	membershipEntitlement?: ConductoroneC1ApiAppV1AppEntitlementRefInput | null;
	membershipRule?: ConductoroneC1ApiTaskV1AccessProfileMembershipRuleInput | null;
};

/** The AccessProfileCompositionReviewItem message. This message contains a oneof named component. Only a single field of the following list may be set at a time: - entitlement */
export type ConductoroneC1ApiTaskV1AccessProfileCompositionReviewItemInput = {
	entitlement?: ConductoroneC1ApiAppV1AppEntitlementRefInput | null;
};

/** The AccessProfileMembershipCriteriaReviewItem message. This message contains a oneof named criterion. Only a single field of the following list may be set at a time: - membershipCel - membershipEntitlement */
export type ConductoroneC1ApiTaskV1AccessProfileMembershipCriteriaReviewItemInput =
	{
		membershipEntitlement?: ConductoroneC1ApiAppV1AppEntitlementRefInput | null;
	};

/** The AccessProfileMembershipRule message. */
export type ConductoroneC1ApiTaskV1AccessProfileMembershipRuleInput = Record<
	string,
	ConductoroneJsonValue
>;

/** References an access profile (request catalog) by ID. */
export type ConductoroneC1ApiTaskV1AccessProfileRefInput = {
	/** The id field. */
	id?: string;
};

/** ActionInstance is the API mirror of the internal immutable snapshot of an Action captured on a TaskTypeAction at ticket-creation time. This message contains a oneof named target_ref. Only a single field of the following list may be set at a time: - batonResourceActionRef - connectorActionRef */
export type ConductoroneC1ApiTaskV1ActionInstanceInput = {
	batonResourceActionRef?: ConductoroneC1ApiTaskV1BatonResourceActionRefInput | null;
	connectorActionRef?: ConductoroneC1ApiTaskV1ConnectorActionRefInput | null;
};

/** BatonResourceActionRef describes dispatch to a connector resource-create action (for example, a group template that creates a group in the connected application). */
export type ConductoroneC1ApiTaskV1BatonResourceActionRefInput = Record<
	string,
	ConductoroneJsonValue
>;

/** ConnectorActionRef describes dispatch through a connector's built-in GrantManagerService Grant / Revoke RPC — i.e. the default connector operation, used for synthesized tickets like scope-role requests. */
export type ConductoroneC1ApiTaskV1ConnectorActionRefInput = Record<
	string,
	ConductoroneJsonValue
>;

/** CredentialIssueTarget describes one approved credential request: who receives the credential, the terms asked for, and the offering it came from. */
export type ConductoroneC1ApiTaskV1CredentialIssueTargetInput = Record<
	string,
	ConductoroneJsonValue
>;

/** Access held by an account or resource principal. This message contains a oneof named principal. Only a single field of the following list may be set at a time: - appUser - resource */
export type ConductoroneC1ApiTaskV1EntitlementAccessReviewSubjectInput = {
	appUser?: ConductoroneC1ApiAppV1AppUserRefInput | null;
	entitlement?: ConductoroneC1ApiAppV1AppEntitlementRefInput | null;
	resource?: ConductoroneC1ApiAppV1AppResourceRefInput | null;
};

/** The finding an inert TYPE_MANUAL action ticket remediates. */
export type ConductoroneC1ApiTaskV1FindingTargetInput = Record<
	string,
	ConductoroneJsonValue
>;

/** The GatedToolCallTarget message. */
export type ConductoroneC1ApiTaskV1GatedToolCallTargetInput = Record<
	string,
	ConductoroneJsonValue
>;

/** The explicitly stored item under review. Legacy tasks may have no subject. This message contains a oneof named kind. Only a single field of the following list may be set at a time: - entitlementAccess - profileComponent */
export type ConductoroneC1ApiTaskV1ReviewSubjectInput = {
	entitlementAccess?: ConductoroneC1ApiTaskV1EntitlementAccessReviewSubjectInput | null;
	profileComponent?: ConductoroneC1ApiTaskV1AccessProfileComponentReviewSubjectInput | null;
};

/** Scope-role variant of TaskTypeAction.target_object. The UI uses the embedded identifiers to build links and title strings without a separate Action fetch. */
export type ConductoroneC1ApiTaskV1ScopeRoleInput = Record<
	string,
	ConductoroneJsonValue
>;

/** The TaskActionSource message indicates what created an action task. This message contains a oneof named origin. Only a single field of the following list may be set at a time: - review */
export type ConductoroneC1ApiTaskV1TaskActionSourceInput = {
	review?: ConductoroneC1ApiTaskV1TaskActionSourceReviewInput | null;
};

/** The TaskActionSourceReview message tracks which access review decision created the action task. */
export type ConductoroneC1ApiTaskV1TaskActionSourceReviewInput = Record<
	string,
	ConductoroneJsonValue
>;

/** The TaskAuditViewRef message. */
export type ConductoroneC1ApiTaskV1TaskAuditViewRefInput = {
	/** The ID of the audit event. */
	id?: string;
};

/** The task expand mask is an array of strings that specifes the related objects the requester wishes to have returned when making a request where the expand mask is part of the input. Use '*' to view all possible responses. */
export type ConductoroneC1ApiTaskV1TaskExpandMaskInput = {
	/** A list of paths to expand in the response. May be any combination of "*", "access_review_id", "user_id", "created_by_user_id", "app_id", "app_user_id", "app_entitlement_ids", "step_approver_ids", "approver_ids", "identity_user_id", "insight_ids", "app_user_last_usage",… */
	paths?: Array<string> | null;
};

/** The TaskGrantSource message tracks which external URL was the source of the specificed grant ticket. */
export type ConductoroneC1ApiTaskV1TaskGrantSourceInput = {
	/** The ID of the conversation that created this ticket */
	conversationId?: string;
	/** The external url source of the grant ticket. */
	externalUrl?: string;
	/** The integration id for the source of tickets. */
	integrationId?: string;
	/** Whether the grant task is an extension task. */
	isExtension?: boolean;
	/** the request id for the grant ticket if the source is external */
	requestId?: string;
};

/** This object references a task by ID. */
export type ConductoroneC1ApiTaskV1TaskRefInput = {
	/** The ID of the referenced Task */
	id?: string;
};

/** The TaskRevokeSource message indicates the source of the revoke task is one of expired, nonUsage, request, or review. This message contains a oneof named origin. Only a single field of the following list may be set at a time: - review - request - expired - nonUsage */
export type ConductoroneC1ApiTaskV1TaskRevokeSourceInput = {
	expired?: ConductoroneC1ApiTaskV1TaskRevokeSourceExpiredInput | null;
	nonUsage?: ConductoroneC1ApiTaskV1TaskRevokeSourceNonUsageInput | null;
	request?: ConductoroneC1ApiTaskV1TaskRevokeSourceRequestInput | null;
	review?: ConductoroneC1ApiTaskV1TaskRevokeSourceReviewInput | null;
};

/** The TaskRevokeSourceExpired message indicates that the source of the revoke task is due to a grant expiring. */
export type ConductoroneC1ApiTaskV1TaskRevokeSourceExpiredInput = {
	expiredAt?: string | null;
};

/** The TaskRevokeSourceNonUsage message indicates that the source of the revoke task is due to the grant not being used. */
export type ConductoroneC1ApiTaskV1TaskRevokeSourceNonUsageInput = {
	expiresAt?: string | null;
	lastLogin?: string | null;
};

/** The TaskRevokeSourceRequest message indicates that the source of the revoke task was a request. */
export type ConductoroneC1ApiTaskV1TaskRevokeSourceRequestInput = {
	/** The ID of the user who initiated the revoke request. */
	requestUserId?: string;
};

/** The TaskRevokeSourceReview message tracks which access review was the source of the specificed revoke ticket. */
export type ConductoroneC1ApiTaskV1TaskRevokeSourceReviewInput = {
	/** The ID of the access review associated with the revoke task. */
	accessReviewId?: string;
	/** The ID of the certify ticket that was denied and created this revoke task. */
	certTicketId?: string;
};

/** Task Type provides configuration for the type of task: certify, grant, or revoke This message contains a oneof named task_type. Only a single field of the following list may be set at a time: - grant - revoke - certify - offboarding - action - finding */
export type ConductoroneC1ApiTaskV1TaskTypeInput = {
	action?: ConductoroneC1ApiTaskV1TaskTypeActionInput | null;
	certify?: ConductoroneC1ApiTaskV1TaskTypeCertifyInput | null;
	finding?: ConductoroneC1ApiTaskV1TaskTypeFindingInput | null;
	grant?: ConductoroneC1ApiTaskV1TaskTypeGrantInput | null;
	offboarding?: ConductoroneC1ApiTaskV1TaskTypeOffboardingInput | null;
	revoke?: ConductoroneC1ApiTaskV1TaskTypeRevokeInput | null;
};

/** The TaskTypeAction message. This message contains a oneof named target_object. Only a single field of the following list may be set at a time: - scopeRole - toolCall - finding - credentialIssue - accessProfileComponent */
export type ConductoroneC1ApiTaskV1TaskTypeActionInput = {
	accessProfileComponent?: ConductoroneC1ApiTaskV1AccessProfileComponentTargetInput | null;
	actionInstance?: ConductoroneC1ApiTaskV1ActionInstanceInput | null;
	credentialIssue?: ConductoroneC1ApiTaskV1CredentialIssueTargetInput | null;
	finding?: ConductoroneC1ApiTaskV1FindingTargetInput | null;
	scopeRole?: ConductoroneC1ApiTaskV1ScopeRoleInput | null;
	source?: ConductoroneC1ApiTaskV1TaskActionSourceInput | null;
	toolCall?: ConductoroneC1ApiTaskV1GatedToolCallTargetInput | null;
};

/** The TaskTypeCertify message indicates that a task is a certify task and all related details. This message contains a oneof named principal. Only a single field of the following list may be set at a time: - resource */
export type ConductoroneC1ApiTaskV1TaskTypeCertifyInput = {
	resource?: ConductoroneC1ApiAppV1AppResourceRefInput | null;
	reviewSubject?: ConductoroneC1ApiTaskV1ReviewSubjectInput | null;
};

/** The TaskTypeFinding message. */
export type ConductoroneC1ApiTaskV1TaskTypeFindingInput = Record<
	string,
	ConductoroneJsonValue
>;

/** The TaskTypeGrant message indicates that a task is a grant task and all related details. */
export type ConductoroneC1ApiTaskV1TaskTypeGrantInput = {
	source?: ConductoroneC1ApiTaskV1TaskGrantSourceInput | null;
};

/** The TaskTypeOffboarding message. */
export type ConductoroneC1ApiTaskV1TaskTypeOffboardingInput = Record<
	string,
	ConductoroneJsonValue
>;

/** The TaskTypeRevoke message indicates that a task is a revoke task and all related details. This message contains a oneof named principal. Only a single field of the following list may be set at a time: - resource */
export type ConductoroneC1ApiTaskV1TaskTypeRevokeInput = {
	resource?: ConductoroneC1ApiAppV1AppResourceRefInput | null;
	source?: ConductoroneC1ApiTaskV1TaskRevokeSourceInput | null;
};

/** The user expand mask is used to indicate which related objects should be expanded in the response. The supported paths are 'role_ids', 'manager_ids', 'delegated_user_id', 'directory_ids', and '*'. */
export type ConductoroneC1ApiUserV1UserExpandMaskInput = {
	/** An array of paths to be expanded in the response. */
	paths?: Array<string> | null;
};

/** A reference to a user. */
export type ConductoroneC1ApiUserV1UserRefInput = {
	/** The id of the user. */
	id?: string;
};

/** AgentTrait carries metadata for AI-agent resources surfaced in the Inventory. */
export type ConductoroneC1ApiAppV1AgentTrait = {
	/** The C1 app user ID of the service-account identity this agent authenticates as. Empty if the backing identity has not yet been resolved. */
	identityAppUserId?: string | null;
	/** The agent's lifecycle status (READY, DISABLED, DELETED). */
	status?: string | null;
};

/** The App object provides all of the details for an app, as well as some configuration. */
export type ConductoroneC1ApiAppV1App = {
	/** How this app models access. Derived during uplift from the app's resource type traits. Sparse ACL feature. */
	accessModel?: string | null;
	/** Key/value metadata. Up to 16 entries; keys 1-128 chars; values 0-256 chars; URL-safe ASCII. Keys starting with `c1/` are reserved. Updates have PATCH semantics: keys absent from the request are preserved; an empty value deletes the key. Well-known keys: `managed_by`, `iac_workspace`,… */
	annotations?: Record<string, string> | null;
	/** The ID of the Account named by AccountName. */
	appAccountId?: string | null;
	/** The AccountName of the app. For example, AWS is AccountID, Github is Org Name, and Okta is Okta Subdomain. */
	appAccountName?: string | null;
	/** The owners of the app. */
	appOwners?: Array<ConductoroneC1ApiUserV1User> | null;
	appUserMapper?: ConductoroneC1ApiAppV1AppUserMapper | null;
	/** The ID of the Certify Policy associated with this App. */
	certifyPolicyId?: string | null;
	/** The connectorVersion field. */
	connectorVersion?: number | null;
	createdAt?: string | null;
	/** The ID for the default request catalog for this app. */
	defaultRequestCatalogId?: string | null;
	deletedAt?: string | null;
	/** The app's description. */
	description?: string | null;
	/** The app's display name. */
	displayName?: string | null;
	/** When enabled, resource ownership is sourced from the connector. */
	enableConnectorSourcedOwnership?: boolean | null;
	/** When true, entitlements in this app default their description to their resource's description from the connector. Entitlements whose description was manually edited keep that text. */
	entitlementsUseResourceDescription?: boolean | null;
	fieldMask?: string | null;
	/** The ID of the Grant Policy associated with this App. */
	grantPolicyId?: string | null;
	/** The URL of an icon to display for the app. */
	iconUrl?: string | null;
	/** The ID of the app. */
	id?: string | null;
	/** The identityMatching field. */
	identityMatching?: string | null;
	/** If you add instructions here, they will be shown to users in the access request form when requesting access for this app. */
	instructions?: string | null;
	/** Specifies if the app is a directory. */
	isDirectory?: boolean | null;
	/** The isManuallyManaged field. */
	isManuallyManaged?: boolean | null;
	/** An HTTPS URL that users with access to the app can open from the app catalog to sign in to the app. Returned only to app owners and system owners. */
	loginUrl?: string | null;
	/** When true, the app catalog shows login_url to users who currently have access to the app. Defaults to false. Returned only to app owners and system owners. */
	loginUrlVisible?: boolean | null;
	/** The URL of a logo to display for the app. */
	logoUri?: string | null;
	matchBatonRef?: ConductoroneC1ApiAppV1AppMatchBatonRef | null;
	/** The cost of an app per-seat, so that total cost can be calculated by the grant count. Must be between 0 and 1,000,000 (USD per seat per month). On update, -1 resets the cost to its default. */
	monthlyCostUsd?: number | null;
	/** The ID of the app that created this app, if any. */
	parentAppId?: string | null;
	/** When enabled, revoking a grant also revokes the grants that source it. */
	revokeGrantSources?: boolean | null;
	/** The ID of the Revoke Policy associated with this App. */
	revokePolicyId?: string | null;
	/** The strictAccessEntitlementProvisioning field. */
	strictAccessEntitlementProvisioning?: boolean | null;
	updatedAt?: string | null;
	/** The number of users with grants to this app. */
	userCount?: string | null;
};

/** The app entitlement represents one permission in a downstream App (SAAS) that can be granted. For example, GitHub Read vs GitHub Write. This message contains a oneof named max_grant_duration. Only a single field of the following list may be set at a time: - durationUnset - durationGrant */
export type ConductoroneC1ApiAppV1AppEntitlement = {
	/** The alias of the app entitlement used by Cone. Also exact-match queryable. */
	alias?: string | null;
	/** Bounded key/value metadata bag for IaC marking and customer tags. See .rfcs/object-annotations.md §2. Limits: ≤16 entries; keys 1–128 chars matching ^[A-Za-z][A-Za-z0-9._/-]{0,127}$; values 0–256 chars URL-safe ASCII; total serialized ≤ 4096 bytes. Keys matching ^c1/ are reserved. Well-known… */
	annotations?: Record<string, string> | null;
	/** The ID of the app that is associated with the app entitlement. */
	appId?: string | null;
	/** The ID of the app resource that is associated with the app entitlement */
	appResourceId?: string | null;
	/** The ID of the app resource type that is associated with the app entitlement */
	appResourceTypeId?: string | null;
	/** The ID of the policy that will be used for certify tickets related to the app entitlement. */
	certifyPolicyId?: string | null;
	/** The IDs of different compliance frameworks associated with this app entitlement ex (SOX, HIPAA, PCI, etc.) */
	complianceFrameworkValueIds?: Array<string> | null;
	createdAt?: string | null;
	/** Flag to indicate if app-level access request defaults have been applied to the entitlement */
	defaultValuesApplied?: boolean | null;
	deletedAt?: string | null;
	deprovisionerPolicy?: ConductoroneC1ApiPolicyV1ProvisionPolicy | null;
	/** The description of the app entitlement. */
	description?: string | null;
	/** The display name of the app entitlement. */
	displayName?: string | null;
	durationGrant?: string | null;
	durationUnset?: Record<string, ConductoroneJsonValue> | null;
	/** This enables tasks to be created in an emergency and use a selected emergency access policy. */
	emergencyGrantEnabled?: boolean | null;
	/** The ID of the policy that will be used for emergency access grant tasks. */
	emergencyGrantPolicyId?: string | null;
	/** The upstream product's native external ID for this entitlement (e.g. an Okta group ID). Populated from the connector's external ID during sync. */
	externalId?: string | null;
	/** The amount of grants open for this entitlement */
	grantCount?: string | null;
	/** The ID of the policy that will be used for grant tickets related to the app entitlement. */
	grantPolicyId?: string | null;
	/** The unique ID for the App Entitlement. */
	id?: string | null;
	/** Flag to indicate whether automation (for adding users to entitlement based on rules) has been enabled. */
	isAutomationEnabled?: boolean | null;
	/** Flag to indicate if the app entitlement is manually managed. */
	isManuallyManaged?: boolean | null;
	/** An identifier used to match this entitlement to a connector-synced entitlement during sync. */
	matchBatonId?: string | null;
	/** Flag to indicate if the app-level access request settings have been overridden for the entitlement */
	overrideAccessRequestsDefaults?: boolean | null;
	provisionerPolicy?: ConductoroneC1ApiPolicyV1ProvisionPolicy | null;
	/** The purpose of this entitlement (e.g., assignment, permission, ownership). */
	purpose?: string | null;
	/** The ID of the request schema associated with this app entitlement. */
	requestSchemaId?: string | null;
	/** The ID of the policy that will be used for revoke tickets related to the app entitlement */
	revokePolicyId?: string | null;
	/** The ID of the risk level assigned to this entitlement. */
	riskLevelValueId?: string | null;
	/** The slug is displayed as an oval next to the name in the frontend of C1, it tells you what permission the entitlement grants. See https://www.conductorone.com/docs/product/admin/entitlements/ */
	slug?: string | null;
	/** Map to tell us which connector the entitlement came from. */
	sourceConnectorIds?: Record<string, string> | null;
	/** This field indicates if this is a system builtin entitlement. */
	systemBuiltin?: boolean | null;
	updatedAt?: string | null;
	userEditedMask?: string | null;
};

/** The AppEntitlementRef message. */
export type ConductoroneC1ApiAppV1AppEntitlementRef = {
	/** The appId field. */
	appId?: string | null;
	/** The id field. */
	id?: string | null;
};

/** The AppEntitlementSearchServiceSearchGrantsResponse message. */
export type ConductoroneC1ApiAppV1AppEntitlementSearchServiceSearchGrantsResponse =
	{
		/** The expanded field. */
		expanded?: Array<{
			/** The type of the serialized message. */
			'@type'?: string | null;
		}> | null;
		/** The list field. */
		list?: Array<ConductoroneC1ApiAppV1AppEntitlementWithUserBinding> | null;
		/** The nextPageToken field. */
		nextPageToken?: string | null;
	};

/** The AppEntitlementSearchServiceSearchResponse message. */
export type ConductoroneC1ApiAppV1AppEntitlementSearchServiceSearchResponse = {
	/** List of related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
	facets?: ConductoroneC1ApiSearchV1Facets | null;
	/** List of app entitlement view objects. */
	list?: Array<ConductoroneC1ApiAppV1AppEntitlementView> | null;
	/** The nextPageToken is shown for the next page if the number of results is larger than the max page size. The server returns one page of results and the nextPageToken until all results are retreived. To retrieve the next page, use the same request and append the cursor field accepted by the operation with the value of… */
	nextPageToken?: string | null;
};

/** The AppEntitlementUserBinding represents the relationship that gives an app user access to an app entitlement */
export type ConductoroneC1ApiAppV1AppEntitlementUserBinding = {
	/** The ID of the app entitlement that the app user has access to */
	appEntitlementId?: string | null;
	/** The ID of the app associated with the app entitlement */
	appId?: string | null;
	/** The ID of the app user that has access to the app entitlement */
	appUserId?: string | null;
	createdAt?: string | null;
	deletedAt?: string | null;
	deprovisionAt?: string | null;
	/** The grantSources field. */
	grantSources?: Array<ConductoroneC1ApiAppV1AppEntitlementRef> | null;
};

/** The AppEntitlementUserView (aka grant view) describes the relationship between an app user and an entitlement. They have more recently been referred to as grants. */
export type ConductoroneC1ApiAppV1AppEntitlementUserView = {
	/** The ID of the app entitlement that the app user has access to. */
	appEntitlementId?: string | null;
	appEntitlementUserBindingCreatedAt?: string | null;
	appEntitlementUserBindingDeprovisionAt?: string | null;
	/** The ID of the app associated with the grant. */
	appId?: string | null;
	appUser?: ConductoroneC1ApiAppV1AppUserView | null;
	/** The ID of the app user that has access to the app entitlement. */
	appUserId?: string | null;
	/** List of sources for the grant, ie. groups, roles, etc. */
	grantSources?: Array<ConductoroneC1ApiAppV1AppEntitlementRef> | null;
	/** The originating ticket ID for the grant (e.g. from a request ticket). */
	originatingTicketId?: string | null;
};

/** The app entitlement view contains the serialized app entitlement and paths to objects referenced by the app entitlement. */
export type ConductoroneC1ApiAppV1AppEntitlementView = {
	appEntitlement?: ConductoroneC1ApiAppV1AppEntitlement | null;
	/** JSONPATH expression indicating the location of the App object in the array. */
	appPath?: string | null;
	/** JSONPATH expression indicating the location of the App Resource Type object in the expanded array. */
	appResourcePath?: string | null;
	/** JSONPATH expression indicating the location of the App Resource object in the array. */
	appResourceTypePath?: string | null;
	objectPermissions?: ConductoroneC1ApiIamV1ActorObjectPermissions | null;
};

/** The AppEntitlementWithUserBinding message. */
export type ConductoroneC1ApiAppV1AppEntitlementWithUserBinding = {
	appEntitlementUserBinding?: ConductoroneC1ApiAppV1AppEntitlementUserView | null;
	entitlement?: ConductoroneC1ApiAppV1AppEntitlementView | null;
};

/** AppMatchBatonRef identifies the connector application that should adopt a manually-created application during uplift. */
export type ConductoroneC1ApiAppV1AppMatchBatonRef = {
	/** Application that owns the connector. */
	appId?: string | null;
	/** Connector that discovers the application. */
	connectorId?: string | null;
	/** Canonical connector-v2 application resource ID in `<resource_type>::<resource_id>` form (for example, `app::0oa123`). */
	externalId?: string | null;
};

/** The app resource message is a single resource that can have entitlements. This message contains a oneof named metadata. Only a single field of the following list may be set at a time: - secretTrait */
export type ConductoroneC1ApiAppV1AppResource = {
	/** The access config ID for this resource. May be empty. Must be one of the builtin access config IDs or empty. */
	accessConfigId?: string | null;
	agentTrait?: ConductoroneC1ApiAppV1AgentTrait | null;
	/** Bounded key/value metadata bag for IaC marking and customer tags. See .rfcs/object-annotations.md §2. Limits: ≤16 entries; keys 1–128 chars matching ^[A-Za-z][A-Za-z0-9._/-]{0,127}$; values 0–256 chars URL-safe ASCII; total serialized ≤ 4096 bytes. Keys matching ^c1/ are reserved. Well-known… */
	annotations?: Record<string, string> | null;
	/** The app that this resource belongs to. */
	appId?: string | null;
	/** The resource type that this resource is. */
	appResourceTypeId?: string | null;
	createdAt?: string | null;
	/** A custom description that can be set for a resource. */
	customDescription?: string | null;
	deletedAt?: string | null;
	/** The description set for the resource. */
	description?: string | null;
	/** The display name for this resource. */
	displayName?: string | null;
	/** The upstream product's native external ID for this resource (e.g. an Okta group ID). Populated from the connector's external ID during sync. */
	externalId?: string | null;
	/** The number of grants to this resource. */
	grantCount?: string | null;
	/** The id of the resource. */
	id?: string | null;
	/** Whether the resource was created manually in ConductorOne rather than synced from a connector. Only manually created resources can be deleted in ConductorOne. */
	isManuallyManaged?: boolean | null;
	/** The matchBatonId field. */
	matchBatonId?: string | null;
	/** Axis-2 detail refining nhi_type (e.g. "aws.role.lambda"). Read-only; translated from the model. */
	nhiDetail?: string | null;
	/** The NHI classification (K3 spine) for this resource. Populated for non-human-identity resources; UNSPECIFIED for everything else. Mirrors agent_trait: read-only and translated from the model enum at the API boundary. */
	nhiType?: string | null;
	/** The parent resource id, if this resource is a child of another resource. */
	parentAppResourceId?: string | null;
	/** The parent resource type id, if this resource is a child of another resource. */
	parentAppResourceTypeId?: string | null;
	profile?: Record<string, ConductoroneJsonValue> | null;
	secretTrait?: ConductoroneC1ApiAppV1SecretTrait | null;
	updatedAt?: string | null;
};

/** A reference to a specific app resource by its composite key. */
export type ConductoroneC1ApiAppV1AppResourceRef = {
	/** The ID of the app that owns the resource. */
	appId?: string | null;
	/** The ID of the resource type that classifies this resource. */
	appResourceTypeId?: string | null;
	/** The unique ID of the app resource. */
	id?: string | null;
};

/** The app resource service get response contains the app resource view and array of expanded items indicated by the request's expand mask. */
export type ConductoroneC1ApiAppV1AppResourceServiceGetResponse = {
	appResourceView?: ConductoroneC1ApiAppV1AppResourceView | null;
	/** List of serialized related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
};

/** The AppResourceServiceListResponse message contains a list of results and a nextPageToken if applicable. */
export type ConductoroneC1ApiAppV1AppResourceServiceListResponse = {
	/** List of serialized related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
	/** The list of results containing up to X results, where X is the page size defined in the request. */
	list?: Array<ConductoroneC1ApiAppV1AppResourceView> | null;
	/** The nextPageToken is shown for the next page if the number of results is larger than the max page size. The server returns one page of results and the nextPageToken until all results are retreived. To retrieve the next page, use the same request and append the cursor field accepted by the operation with the value of… */
	nextPageToken?: string | null;
};

/** The response message for updating an app resource. */
export type ConductoroneC1ApiAppV1AppResourceServiceUpdateResponse = {
	appResourceView?: ConductoroneC1ApiAppV1AppResourceView | null;
	/** List of serialized related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
};

/** The AppResourceType is referenced by an app entitlement defining its resource types. Commonly things like Group or Role. */
export type ConductoroneC1ApiAppV1AppResourceType = {
	/** The ID of the app that is associated with the app resource type */
	appId?: string | null;
	createdAt?: string | null;
	deletedAt?: string | null;
	/** The display name of the app resource type. */
	displayName?: string | null;
	/** The unique ID for the app resource type. */
	id?: string | null;
	/** Associated trait ids */
	traitIds?: Array<string> | null;
	updatedAt?: string | null;
};

/** The AppResourceTypeServiceGetResponse contains an expanded array containing the expanded values indicated by the expand mask in the request and an app resource type view containing the resource type and JSONPATHs indicating which objects are where in the expand mask. */
export type ConductoroneC1ApiAppV1AppResourceTypeServiceGetResponse = {
	appResourceTypeView?: ConductoroneC1ApiAppV1AppResourceTypeView | null;
	/** List of serialized related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
};

/** The AppResourceTypeServiceListResponse message contains a list of results and a nextPageToken if applicable. */
export type ConductoroneC1ApiAppV1AppResourceTypeServiceListResponse = {
	/** List of serialized related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
	/** The list of results containing up to X results, where X is the page size defined in the request. */
	list?: Array<ConductoroneC1ApiAppV1AppResourceTypeView> | null;
	/** The nextPageToken is shown for the next page if the number of results is larger than the max page size. The server returns one page of results and the nextPageToken until all results are retreived. To retrieve the next page, use the same request and append the cursor field accepted by the operation with the value of… */
	nextPageToken?: string | null;
};

/** The AppResourceTypeView message. */
export type ConductoroneC1ApiAppV1AppResourceTypeView = {
	/** JSONPATH expression indicating the location of the App object in the array */
	appPath?: string | null;
	appResourceType?: ConductoroneC1ApiAppV1AppResourceType | null;
};

/** The app resource view returns an app resource with paths for items in the expand mask filled in when this response is returned and a request expand mask has "*" or "app_id" or "resource_type_id". */
export type ConductoroneC1ApiAppV1AppResourceView = {
	/** JSONPATH expression indicating the location of the App object in the array */
	appPath?: string | null;
	appResource?: ConductoroneC1ApiAppV1AppResource | null;
	objectPermissions?: ConductoroneC1ApiIamV1ActorObjectPermissions | null;
	/** JSONPATH expression indicating the location of the Parent Resource object in the array */
	parentResourcePath?: string | null;
	/** JSONPATH expression indicating the location of the Parent Resource Type object in the array */
	parentResourceTypePath?: string | null;
	/** JSONPATH expression indicating the location of the Resource Type object in the array */
	resourceTypePath?: string | null;
};

/** Application User that represents an account in the application. */
export type ConductoroneC1ApiAppV1AppUser = {
	/** AI-agent lifecycle status when this app user carries the agent trait. UNSPECIFIED marks a non-agent account. Read-only; translated from the model's agent_trait at the API boundary. */
	agentStatus?: string | null;
	/** The ID of the application. */
	appId?: string | null;
	/** The appplication user type. Type can be user, system or service. */
	appUserType?: string | null;
	createdAt?: string | null;
	deletedAt?: string | null;
	/** The display name of the application user. */
	displayName?: string | null;
	/** The email field of the application user. */
	email?: string | null;
	/** The emails field of the application user. */
	emails?: Array<string> | null;
	/** The employee IDs field of the application user. */
	employeeIds?: Array<string> | null;
	/** A unique idenditfier of the application user. */
	id?: string | null;
	/** The conductor one user ID of the account owner. */
	identityUserId?: string | null;
	/** The isExternal field. */
	isExternal?: boolean | null;
	/** Axis-2 detail refining nhi_type (e.g. "aws.role.lambda"). Read-only. */
	nhiDetail?: string | null;
	/** NHI classification when this app user carries the non-human-identity trait. Read-only; translated from the model's nhi_trait at the API boundary. */
	nhiType?: string | null;
	profile?: Record<string, ConductoroneJsonValue> | null;
	/** The connectors and other applications this account has records from, with each record's ID: the application's connectors first, then other applications, each sorted by ID. Reasons aren't included here; ListSources returns each record with the reason it's on the account. */
	sources?: Array<ConductoroneC1ApiAppV1AppUserSource> | null;
	status?: ConductoroneC1ApiAppV1AppUserStatus | null;
	updatedAt?: string | null;
	/** The username field of the application user. */
	username?: string | null;
	/** The usernames field of the application user. */
	usernames?: Array<string> | null;
};

/** AppUserMapper configures custom account mapping for uplift. */
export type ConductoroneC1ApiAppV1AppUserMapper = {
	/** The app this mapper belongs to. */
	appId?: string | null;
	/** Ordered list of match cases. Each case defines a pair of CEL key extractors. */
	mappingCases?: Array<ConductoroneC1ApiAppV1AppUserMapperMatchCase> | null;
};

/** AppUserMapperMatchCase defines a single matching rule for uplift account mapping. */
export type ConductoroneC1ApiAppV1AppUserMapperMatchCase = {
	/** The app this match case belongs to. */
	appId?: string | null;
	/** CEL expression evaluated against an AppUser to produce match key(s). */
	appUserKeyCel?: string | null;
	/** The ordered index of this match case within the mapper. */
	caseIndex?: number | null;
	/** CEL expression evaluated against a User to produce match key(s). */
	userKeyCel?: string | null;
};

/** A rule that matches when both CEL expressions produce the same key. Each expression reads the variable `account` and returns a string or a list of strings; an empty key never matches. */
export type ConductoroneC1ApiAppV1AppUserMergeCelRule = {
	/** Optional. What the rule is for. Empty in AppUserSourceReasonRuleMatch. */
	description?: string | null;
	/** The rule's name, shown in the rules list. Unique among the app's rules, ignoring case. Empty for rules saved before names existed. In AppUserSourceReasonRuleMatch, the name the rule had when it matched; empty for matches recorded before names were recorded. */
	displayName?: string | null;
	/** The expression evaluated against each existing account. Required. */
	existingAppUserKeyCel?: string | null;
	/** The expression evaluated against the incoming account record. */
	incomingKeyCel?: string | null;
};

/** The AppUserRef message. */
export type ConductoroneC1ApiAppV1AppUserRef = {
	/** The ID of the application. */
	appId?: string | null;
	/** The ID of the app user. */
	id?: string | null;
};

/** The response message for listing app users. */
export type ConductoroneC1ApiAppV1AppUserServiceListResponse = {
	/** List of serialized related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
	/** The list of app user results. */
	list?: Array<ConductoroneC1ApiAppV1AppUserView> | null;
	/** The token for fetching the next page of results. */
	nextPageToken?: string | null;
};

/** The AppUserServiceSearchResponse message. */
export type ConductoroneC1ApiAppV1AppUserServiceSearchResponse = {
	/** List of related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
	/** The list of results containing up to X results, where X is the page size defined in the request. */
	list?: Array<ConductoroneC1ApiAppV1AppUserView> | null;
	/** The nextPageToken is shown for the next page if the number of results is larger than the max page size. The server returns one page of results and the nextPageToken until all results are retrieved. To retrieve the next page, use the same request and append the cursor field accepted by the operation with the value of… */
	nextPageToken?: string | null;
};

/** The AppUserServiceUpdateResponse message. */
export type ConductoroneC1ApiAppV1AppUserServiceUpdateResponse = {
	appUserView?: ConductoroneC1ApiAppV1AppUserView | null;
	/** The expanded field. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
};

/** One record that makes up an account. */
export type ConductoroneC1ApiAppV1AppUserSource = {
	/** Where the record came from. */
	kind?: string | null;
	reason?: ConductoroneC1ApiAppV1AppUserSourceReason | null;
	/** The record's ID in its source. For a connector record, this is the connector's resource ID without its resource type. */
	recordId?: string | null;
	/** For a connector record, the connector resource type of the record, such as "user". Empty for an external record. */
	resourceTypeId?: string | null;
	/** For a connector record, the ID of the connector. For an external record, the ID of the application the record came from. */
	sourceId?: string | null;
};

/** Why a record is on its account. This message contains a oneof named reason. Only a single field of the following list may be set at a time: - created - ruleMatch - merged - legacy - resourceIdMatch */
export type ConductoroneC1ApiAppV1AppUserSourceReason = {
	created?: ConductoroneC1ApiAppV1AppUserSourceReasonCreated | null;
	legacy?: ConductoroneC1ApiAppV1AppUserSourceReasonLegacy | null;
	merged?: ConductoroneC1ApiAppV1AppUserSourceReasonMerged | null;
	placedAt?: string | null;
	resourceIdMatch?: ConductoroneC1ApiAppV1AppUserSourceReasonResourceIdMatch | null;
	ruleMatch?: ConductoroneC1ApiAppV1AppUserSourceReasonRuleMatch | null;
};

/** The AppUserSourceReasonCreated message is empty: the account was created from the record. */
export type ConductoroneC1ApiAppV1AppUserSourceReasonCreated = Record<
	string,
	ConductoroneJsonValue
>;

/** The AppUserSourceReasonLegacy message is empty: no reason was recorded when the record was placed. */
export type ConductoroneC1ApiAppV1AppUserSourceReasonLegacy = Record<
	string,
	ConductoroneJsonValue
>;

/** The merge that moved a record onto its account. */
export type ConductoroneC1ApiAppV1AppUserSourceReasonMerged = {
	/** The ID of the user who confirmed the merge. */
	actorUserId?: string | null;
	/** The ID of the merge's record in the merge history. */
	mergeRecordId?: string | null;
	/** The ID of the merge batch the merge belonged to. */
	planId?: string | null;
	/** The ID of the account the record was moved off. */
	previousAppUserId?: string | null;
};

/** The connector resource ID that joined a record to its account. */
export type ConductoroneC1ApiAppV1AppUserSourceReasonResourceIdMatch = {
	/** The connector resource ID shared with a record already on the account. */
	resourceId?: string | null;
};

/** The account merge rule that matched a record to its account. This message contains a oneof named rule. Only a single field of the following list may be set at a time: - builtin - cel */
export type ConductoroneC1ApiAppV1AppUserSourceReasonRuleMatch = {
	/** The built-in rule that matched. This field is part of the `rule` oneof. See the documentation for `c1.api.app.v1.AppUserSourceReasonRuleMatch` for more details. */
	builtin?: string | null;
	cel?: ConductoroneC1ApiAppV1AppUserMergeCelRule | null;
	/** The field of the incoming record that produced the value, when known. */
	matchedField?: string | null;
	/** The value both sides produced. */
	matchedKey?: string | null;
	/** The ID of the rule that matched. */
	ruleId?: string | null;
	/** The rule_set_version in force when the record was matched. */
	ruleSetVersion?: string | null;
};

/** The satus of the applicaiton user. */
export type ConductoroneC1ApiAppV1AppUserStatus = {
	/** The details of applicaiton user status. */
	details?: string | null;
	/** The application user status field. */
	status?: string | null;
};

/** The AppUserView contains an app user as well as paths for apps, identity users, and last usage in expanded arrays. */
export type ConductoroneC1ApiAppV1AppUserView = {
	/** JSONPATH expression indicating where the app is expanded in expanded arrays indicated in the request. */
	appPath?: string | null;
	appUser?: ConductoroneC1ApiAppV1AppUser | null;
	/** JSONPATH expression indicating where the identity user is expanded in expanded arrays indicated in the request. */
	identityUserPath?: string | null;
	/** JSONPATH expression indicating where the last usage information is expanded in expanded arrays indicated in the request. */
	lastUsagePath?: string | null;
};

/** The response message for listing app users correlated to a specific C1 user. */
export type ConductoroneC1ApiAppV1AppUsersForUserServiceListResponse = {
	/** List of serialized related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
	/** The list of app user results. */
	list?: Array<ConductoroneC1ApiAppV1AppUserView> | null;
	/** The token for fetching the next page of results. */
	nextPageToken?: string | null;
};

/** The ConnectorActionEffect message. */
export type ConductoroneC1ApiAppV1ConnectorActionEffect = {
	/** The appEntitlementId field. */
	appEntitlementId?: string | null;
	/** The appId field. */
	appId?: string | null;
	/** The appUserId field. */
	appUserId?: string | null;
	/** The connectorActionId field. */
	connectorActionId?: string | null;
	/** The connectorEntitlementId field. */
	connectorEntitlementId?: string | null;
	/** The connectorGrantId field. */
	connectorGrantId?: string | null;
	/** The connectorId field. */
	connectorId?: string | null;
	/** The effectSource field. */
	effectSource?: string | null;
	/** The effectType field. */
	effectType?: string | null;
	/** The exclusionGroupId field. */
	exclusionGroupId?: string | null;
	/** The replacedConnectorGrantId field. */
	replacedConnectorGrantId?: string | null;
	/** The unresolvedReason field. */
	unresolvedReason?: string | null;
};

/** The CreateAppEntitlementResponse message. */
export type ConductoroneC1ApiAppV1CreateAppEntitlementResponse = {
	appEntitlementView?: ConductoroneC1ApiAppV1AppEntitlementView | null;
	/** The expanded field. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
};

/** CreateAppResponse contains the newly created application. */
export type ConductoroneC1ApiAppV1CreateAppResponse = {
	app?: ConductoroneC1ApiAppV1App | null;
};

/** The response message for creating a manually managed app resource. */
export type ConductoroneC1ApiAppV1CreateManuallyManagedAppResourceResponse = {
	appResource?: ConductoroneC1ApiAppV1AppResource | null;
};

/** The response message for creating a manually managed resource type. */
export type ConductoroneC1ApiAppV1CreateManuallyManagedResourceTypeResponse = {
	appResourceType?: ConductoroneC1ApiAppV1AppResourceType | null;
	/** List of serialized related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
};

/** The DeleteAppEntitlementResponse message. */
export type ConductoroneC1ApiAppV1DeleteAppEntitlementResponse = Record<
	string,
	ConductoroneJsonValue
>;

/** Empty response body. Status code indicates success. */
export type ConductoroneC1ApiAppV1DeleteAppResponse = Record<
	string,
	ConductoroneJsonValue
>;

/** The empty response message for deleting a manually managed app resource. */
export type ConductoroneC1ApiAppV1DeleteManuallyManagedAppResourceResponse =
	Record<string, ConductoroneJsonValue>;

/** The empty response message for deleting a manually managed resource type. */
export type ConductoroneC1ApiAppV1DeleteManuallyManagedResourceTypeResponse =
	Record<string, ConductoroneJsonValue>;

/** The get app entitlement response returns an entitlement view containing paths in the expanded array for the objects expanded as indicated by the expand mask in the request. */
export type ConductoroneC1ApiAppV1GetAppEntitlementResponse = {
	appEntitlementView?: ConductoroneC1ApiAppV1AppEntitlementView | null;
	/** List of serialized related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
};

/** The GetAppResponse message contains the details of the requested app in the app field. */
export type ConductoroneC1ApiAppV1GetAppResponse = {
	app?: ConductoroneC1ApiAppV1App | null;
};

/** The ListAppEntitlementsResponse message contains a list of results and a nextPageToken if applicable. */
export type ConductoroneC1ApiAppV1ListAppEntitlementsResponse = {
	/** List of related objects */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
	/** The list of results containing up to X results, where X is the page size defined in the request. */
	list?: Array<ConductoroneC1ApiAppV1AppEntitlementView> | null;
	/** The nextPageToken is shown for the next page if the number of results is larger than the max page size. The server returns one page of results and the nextPageToken until all results are retreived. To retrieve the next page, use the same request and append the cursor field accepted by the operation with the value of… */
	nextPageToken?: string | null;
};

/** The ListAppsResponse message contains a list of results and a nextPageToken if applicable. */
export type ConductoroneC1ApiAppV1ListAppsResponse = {
	/** The list of results containing up to X results, where X is the page size defined in the request. */
	list?: Array<ConductoroneC1ApiAppV1App> | null;
	/** The nextPageToken is shown for the next page if the number of results is larger than the max page size. The server returns one page of results and the nextPageToken until all results are retreived. To retrieve the next page, use the same request and append the cursor field accepted by the operation with the value of… */
	nextPageToken?: string | null;
};

export type ConductoroneC1ApiAppV1SecretAgingFilterInput = {
	lastUsedAfter?: string | null;
	lastUsedBefore?: string | null;
	secretCreatedAfter?: string | null;
	secretCreatedBefore?: string | null;
	secretExpiresAfter?: string | null;
	secretExpiresBefore?: string | null;
};
export type ConductoroneC1ApiAppV1SearchAppResourcesResponse = {
	expanded?: Array<Record<string, ConductoroneJsonValue>> | null;
	list?: Array<ConductoroneC1ApiAppV1AppResourceView> | null;
	nextPageToken?: string | null;
};

/** The SearchAppsResponse message contains a list of results and a nextPageToken if applicable. */
export type ConductoroneC1ApiAppV1SearchAppsResponse = {
	/** The list of results containing up to X results, where X is the page size defined in the request. */
	list?: Array<ConductoroneC1ApiAppV1App> | null;
	/** The nextPageToken is shown for the next page if the number of results is larger than the max page size. The server returns one page of results and the nextPageToken until all results are retreived. To retrieve the next page, use the same request and append the cursor field accepted by the operation with the value of… */
	nextPageToken?: string | null;
};

/** The SecretTrait message. */
export type ConductoroneC1ApiAppV1SecretTrait = {
	/** The AppUser id that created this credential. Read-only; resolved from the model during uplift. Distinct from identity_app_user_id (the holder) and from the resource's Owner (a separate assignment, not part of this message). */
	createdByAppUserId?: string | null;
	/** Platform-specific credential subtype detail, finer than credential_type (e.g. "GCP service-account key"). Read-only; translated from the model. */
	credentialDetail?: string | null;
	/** The identityAppUserId field. */
	identityAppUserId?: string | null;
	lastUsedAt?: string | null;
	secretCreatedAt?: string | null;
	secretExpiresAt?: string | null;
};

/** The TaskAuditCancelledResult message. */
export type ConductoroneC1ApiAppV1TaskAuditCancelledResult = {
	/** Human-readable reason the action was cancelled. Already populated on the model-side CanceledResult (e.g., "action is invalid - ticket is closed"); this surfaces it to the UI. */
	cancelReason?: string | null;
};

/** The TaskAuditErrorResult message. */
export type ConductoroneC1ApiAppV1TaskAuditErrorResult = {
	/** TODO(pquerna): expand */
	errorCount?: string | null;
	/** The errorReason field. */
	errorReason?: string | null;
};

/** The TaskAuditPendingResult message. */
export type ConductoroneC1ApiAppV1TaskAuditPendingResult = {
	/** Human-readable explanation of why the action is pending. Rendered in the ticket audit log so admins can see what the action is waiting on (e.g., "GitHub org invite sent. User must accept the invitation before team membership can be granted."). Naming mirrors TaskAuditErrorResult.error_reason and… */
	pendingReason?: string | null;
};

/** The TaskAuditSuccessResult message. */
export type ConductoroneC1ApiAppV1TaskAuditSuccessResult = {
	/** The annotations field. */
	annotations?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
	/** The effects field. */
	effects?: Array<ConductoroneC1ApiAppV1ConnectorActionEffect> | null;
	/** Optional human-readable note about the successful action. Rendered in the ticket audit log when present (e.g., "Account already existed; no change made." for the AlreadyExistsResult path). Naming mirrors TaskAuditErrorResult.error_reason and TaskAuditCancelledResult.cancel_reason for consistency. */
	successReason?: string | null;
};

/** The UpdateAppEntitlementResponse message. */
export type ConductoroneC1ApiAppV1UpdateAppEntitlementResponse = {
	appEntitlementView?: ConductoroneC1ApiAppV1AppEntitlementView | null;
	/** List of related objects */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
};

/** Returns the updated app's new values. */
export type ConductoroneC1ApiAppV1UpdateAppResponse = {
	app?: ConductoroneC1ApiAppV1App | null;
};

/** The response message for updating a manually managed resource type. */
export type ConductoroneC1ApiAppV1UpdateManuallyManagedResourceTypeResponse = {
	appResourceType?: ConductoroneC1ApiAppV1AppResourceType | null;
	/** List of serialized related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
};

/** ActorObjectPermissions describes which actions the calling user is permitted to perform on an object, as determined by policy. */
export type ConductoroneC1ApiAuthorizationV1ActorObjectPermissions = {
	/** The delete field. */
	delete?: boolean | null;
	/** The edit field. */
	edit?: boolean | null;
	/** The extra field. */
	extra?: Record<string, boolean> | null;
	/** The read field. */
	read?: boolean | null;
};

/** The AdminProviderConfig message. */
export type ConductoroneC1ApiFormV1AdminProviderConfig = {
	/** The defaultValueCel field. */
	defaultValueCel?: string | null;
	/** The showToUser field. */
	showToUser?: boolean | null;
};

/** The AppResourceFilter message. */
export type ConductoroneC1ApiFormV1AppResourceFilter = {
	/** The appId field. */
	appId?: string | null;
	/** The resourceTypeId field. */
	resourceTypeId?: string | null;
};

/** The AppUserFilter message. */
export type ConductoroneC1ApiFormV1AppUserFilter = {
	/** The appId field. */
	appId?: string | null;
};

/** The AtLeastOne message. */
export type ConductoroneC1ApiFormV1AtLeastOne = Record<
	string,
	ConductoroneJsonValue
>;

/** The BoolField message. This message contains a oneof named view. Only a single field of the following list may be set at a time: - checkboxField - toggleField */
export type ConductoroneC1ApiFormV1BoolField = {
	checkboxField?: ConductoroneC1ApiFormV1CheckboxField | null;
	/** The defaultValue field. */
	defaultValue?: boolean | null;
	rules?: ConductoroneValidateBoolRules | null;
	toggleField?: ConductoroneC1ApiFormV1ToggleField | null;
};

/** C1UserFilter is used to configure a picker for selecting ConductorOne users. This is distinct from AppUserFilter which selects accounts within a connected app. */
export type ConductoroneC1ApiFormV1C1UserFilter = {
	/** Remove these users from the selectable set, after user_ids is applied. */
	excludeUserIds?: Array<string> | null;
	/** Make deactivated and deleted users selectable. Defaults to enabled-only. */
	includeDeactivated?: boolean | null;
	/** Restrict the selectable set to these users. Empty means every user is selectable. Capped at the number of refs SearchUsers accepts in one request. */
	userIds?: Array<string> | null;
};

/** The CheckboxField message. */
export type ConductoroneC1ApiFormV1CheckboxField = Record<
	string,
	ConductoroneJsonValue
>;

/** The ChipsField message. */
export type ConductoroneC1ApiFormV1ChipsField = Record<
	string,
	ConductoroneJsonValue
>;

/** DateField renders a date picker. The value is an ISO-8601 calendar date ("YYYY-MM-DD") stored in the enclosing StringField's string value. */
export type ConductoroneC1ApiFormV1DateField = {
	/** Default the field to the render date when the StringField has no default_value. */
	defaultToToday?: boolean | null;
	/** Latest selectable date, inclusive, as "YYYY-MM-DD". Empty means unbounded. */
	maxDate?: string | null;
	/** Latest selectable date expressed as an offset in days from the date the form is rendered; negative is in the past. Set this to 365 to cap a date at one year out. When both are set, the earlier of this and max_date applies. Enforcement is one day slack in each direction: the picker anchors today… */
	maxDaysFromToday?: number | null;
	/** Earliest selectable date, inclusive, as "YYYY-MM-DD". Empty means unbounded. */
	minDate?: string | null;
	/** Earliest selectable date expressed as an offset in days from the date the form is rendered; negative is in the past. Prefer this over min_date for a rolling window, which would otherwise go stale. When both are set, the later of the two applies. */
	minDaysFromToday?: number | null;
};

/** Dependency is satisfied when field_name is filled and, if values is set, equals one of them */
export type ConductoroneC1ApiFormV1Dependency = {
	/** The fieldName field. */
	fieldName?: string | null;
	/** Empty means the field only needs to be filled */
	values?: Array<string> | null;
};

/** DependentOn means the fields in field_names are only valid if every dependency is satisfied */
export type ConductoroneC1ApiFormV1DependentOn = {
	/** The fields that must all be satisfied for the primary field_names to be valid */
	dependencies?: Array<ConductoroneC1ApiFormV1Dependency> | null;
	/** Deprecated: use dependencies. Each name is read as a presence-only dependency. */
	dependencyFieldNames?: Array<string> | null;
};

/** A field is a single input meant to collect a piece of data from a user This message contains a oneof named type. Only a single field of the following list may be set at a time: - stringField - boolField - stringSliceField - int64Field - fileField - oauth2Field - stringMapField This message… */
export type ConductoroneC1ApiFormV1Field = {
	adminConfig?: ConductoroneC1ApiFormV1AdminProviderConfig | null;
	boolField?: ConductoroneC1ApiFormV1BoolField | null;
	/** The description field. */
	description?: string | null;
	/** The displayName field. */
	displayName?: string | null;
	fileField?: ConductoroneC1ApiFormV1FileField | null;
	int64Field?: ConductoroneC1ApiFormV1Int64Field | null;
	/** The name field. */
	name?: string | null;
	oauth2Field?: ConductoroneC1ApiFormV1Oauth2Field | null;
	/** When true, this field is displayed to the user but cannot be edited. */
	readOnly?: boolean | null;
	/** The required field. */
	required?: boolean | null;
	sharedConfig?: ConductoroneC1ApiFormV1SharedProviderConfig | null;
	stringField?: ConductoroneC1ApiFormV1StringField | null;
	stringMapField?: ConductoroneC1ApiFormV1StringMapField | null;
	stringSliceField?: ConductoroneC1ApiFormV1StringSliceField | null;
	userConfig?: ConductoroneC1ApiFormV1UserProviderConfig | null;
};

/** The FieldGroup message. */
export type ConductoroneC1ApiFormV1FieldGroup = {
	/** The default field. */
	default?: boolean | null;
	/** The displayName field. */
	displayName?: string | null;
	/** The fields field. */
	fields?: Array<string> | null;
	/** The helpText field. */
	helpText?: string | null;
	/** The name field. */
	name?: string | null;
};

/** FieldRelationships can be used during form validation, or they can represent information that is necessary to when it comes to visually rendering the form This message contains a oneof named kind. Only a single field of the following list may be set at a time: - requiredTogether - atLeastOne -… */
export type ConductoroneC1ApiFormV1FieldRelationship = {
	atLeastOne?: ConductoroneC1ApiFormV1AtLeastOne | null;
	dependentOn?: ConductoroneC1ApiFormV1DependentOn | null;
	/** The names of the fields that share this relationship */
	fieldNames?: Array<string> | null;
	mutuallyExclusive?: ConductoroneC1ApiFormV1MutuallyExclusive | null;
	requiredTogether?: ConductoroneC1ApiFormV1RequiredTogether | null;
};

/** The FileField message. This message contains a oneof named view. Only a single field of the following list may be set at a time: - fileInputField */
export type ConductoroneC1ApiFormV1FileField = {
	/** The acceptedFileTypes field. */
	acceptedFileTypes?: Array<string> | null;
	fileInputField?: ConductoroneC1ApiFormV1FileInputField | null;
	/** The maxFileSize field. */
	maxFileSize?: string | null;
};

/** The FileInputField message. */
export type ConductoroneC1ApiFormV1FileInputField = Record<
	string,
	ConductoroneJsonValue
>;

/** A form is a collection of fields to be filled out by a user */
export type ConductoroneC1ApiFormV1Form = {
	/** The description field. */
	description?: string | null;
	/** The displayName field. */
	displayName?: string | null;
	/** The fieldGroups field. */
	fieldGroups?: Array<ConductoroneC1ApiFormV1FieldGroup> | null;
	/** The fieldRelationships field. */
	fieldRelationships?: Array<ConductoroneC1ApiFormV1FieldRelationship> | null;
	/** The fields field. */
	fields?: Array<ConductoroneC1ApiFormV1Field> | null;
	/** The id field. */
	id?: string | null;
};

/** The Int64Field message. This message contains a oneof named view. Only a single field of the following list may be set at a time: - numberField */
export type ConductoroneC1ApiFormV1Int64Field = {
	/** The defaultValue field. */
	defaultValue?: string | null;
	numberField?: ConductoroneC1ApiFormV1NumberField | null;
	/** The placeholder field. */
	placeholder?: string | null;
	rules?: ConductoroneValidateInt64Rules | null;
};

/** The MultiSelectField message. */
export type ConductoroneC1ApiFormV1MultiSelectField = {
	/** The options field. */
	options?: Array<ConductoroneC1ApiFormV1SelectOption> | null;
};

/** The MutuallyExclusive message. */
export type ConductoroneC1ApiFormV1MutuallyExclusive = Record<
	string,
	ConductoroneJsonValue
>;

/** The NumberField message. */
export type ConductoroneC1ApiFormV1NumberField = {
	/** The maxValue field. */
	maxValue?: string | null;
	/** The minValue field. */
	minValue?: string | null;
	/** The step field. */
	step?: string | null;
};

/** The Oauth2Field message. This message contains a oneof named view. Only a single field of the following list may be set at a time: - oauth2FieldView */
export type ConductoroneC1ApiFormV1Oauth2Field = {
	oauth2FieldView?: ConductoroneC1ApiFormV1Oauth2FieldView | null;
};

/** The Oauth2FieldView message. */
export type ConductoroneC1ApiFormV1Oauth2FieldView = Record<
	string,
	ConductoroneJsonValue
>;

/** The PasswordField message. */
export type ConductoroneC1ApiFormV1PasswordField = {
	/** Render the masked input as a multiline textarea, for secrets that span lines such as a PEM-encoded key. */
	multiline?: boolean | null;
};

/** The PickerField message. This message contains a oneof named type. Only a single field of the following list may be set at a time: - appUserPicker - resourcePicker - c1UserPicker */
export type ConductoroneC1ApiFormV1PickerField = {
	appUserPicker?: ConductoroneC1ApiFormV1AppUserFilter | null;
	c1UserPicker?: ConductoroneC1ApiFormV1C1UserFilter | null;
	resourcePicker?: ConductoroneC1ApiFormV1AppResourceFilter | null;
};

/** The RequiredTogether message. */
export type ConductoroneC1ApiFormV1RequiredTogether = Record<
	string,
	ConductoroneJsonValue
>;

/** The SelectField message. */
export type ConductoroneC1ApiFormV1SelectField = {
	/** The options field. */
	options?: Array<ConductoroneC1ApiFormV1SelectOption> | null;
	/** The type field. */
	type?: string | null;
};

/** The SelectOption message. */
export type ConductoroneC1ApiFormV1SelectOption = {
	/** Used for type BUTTONS */
	description?: string | null;
	/** The displayName field. */
	displayName?: string | null;
	/** The value field. */
	value?: string | null;
};

/** The SharedProviderConfig message. */
export type ConductoroneC1ApiFormV1SharedProviderConfig = {
	/** The defaultValueCel field. */
	defaultValueCel?: string | null;
	/** The inputTransformationCel field. */
	inputTransformationCel?: string | null;
	/** The lockDefaultValues field. */
	lockDefaultValues?: boolean | null;
};

/** The StringField message. This message contains a oneof named view. Only a single field of the following list may be set at a time: - textField - passwordField - selectField - pickerField - dateField */
export type ConductoroneC1ApiFormV1StringField = {
	dateField?: ConductoroneC1ApiFormV1DateField | null;
	/** The defaultValue field. */
	defaultValue?: string | null;
	passwordField?: ConductoroneC1ApiFormV1PasswordField | null;
	pickerField?: ConductoroneC1ApiFormV1PickerField | null;
	/** The placeholder field. */
	placeholder?: string | null;
	/** Shown when the value does not match rules.pattern. Empty uses the default message. */
	regexErrorMessage?: string | null;
	rules?: ConductoroneValidateStringRules | null;
	selectField?: ConductoroneC1ApiFormV1SelectField | null;
	textField?: ConductoroneC1ApiFormV1TextField | null;
};

/** The StringMapField message. */
export type ConductoroneC1ApiFormV1StringMapField = {
	/** The defaultValue field. */
	defaultValue?: Record<string, string> | null;
	rules?: ConductoroneC1ApiFormV1StringMapRules | null;
	/** If secret, the map's values are write-only and rendered masked. Keys stay readable. */
	secret?: boolean | null;
};

/** The StringMapRules message. */
export type ConductoroneC1ApiFormV1StringMapRules = {
	/** The isRequired field. */
	isRequired?: boolean | null;
	/** The validateEmpty field. */
	validateEmpty?: boolean | null;
};

/** The StringSliceField message. This message contains a oneof named view. Only a single field of the following list may be set at a time: - chipsField - multiSelectField - pickerField */
export type ConductoroneC1ApiFormV1StringSliceField = {
	chipsField?: ConductoroneC1ApiFormV1ChipsField | null;
	/** The defaultValues field. */
	defaultValues?: Array<string> | null;
	multiSelectField?: ConductoroneC1ApiFormV1MultiSelectField | null;
	pickerField?: ConductoroneC1ApiFormV1PickerField | null;
	/** The placeholder field. */
	placeholder?: string | null;
	rules?: ConductoroneValidateRepeatedRules | null;
};

/** The TextField message. */
export type ConductoroneC1ApiFormV1TextField = {
	/** The multiline field. */
	multiline?: boolean | null;
	/** Static text displayed as an end adornment (e.g. ".example.com" for domain fields). */
	suffix?: string | null;
};

/** The ToggleField message. */
export type ConductoroneC1ApiFormV1ToggleField = Record<
	string,
	ConductoroneJsonValue
>;

/** The UserProviderConfig message. */
export type ConductoroneC1ApiFormV1UserProviderConfig = {
	/** The inputTransformationCel field. */
	inputTransformationCel?: string | null;
};

/** Legacy: do not use for new objects. Retained only for the existing AppResource / AppEntitlement / access-review consumers, which will migrate to c1.api.authorization.v1.ActorObjectPermissions in IGA-2331. New object views should reference c1.api.authorization.v1.ActorObjectPermissions instead. */
export type ConductoroneC1ApiIamV1ActorObjectPermissions = {
	/** The delete field. */
	delete?: boolean | null;
	/** The edit field. */
	edit?: boolean | null;
	/** The extra field. */
	extra?: Record<string, boolean> | null;
	/** The read field. */
	read?: boolean | null;
};

/** This policy step indicates that a ticket should have an approved outcome. This is a terminal approval state and is used to explicitly define the end of approval steps. */
export type ConductoroneC1ApiPolicyV1Accept = {
	/** An optional message to include in the comments when a task is automatically accepted. */
	acceptMessage?: string | null;
};

/** This policy step indicates that a ticket should have an approved outcome. This is a terminal approval state and is used to explicitly define the end of approval steps. The instance is just a marker for it being copied into an active policy. */
export type ConductoroneC1ApiPolicyV1AcceptInstance = {
	/** An optional message to include in the comments when a task is automatically accepted. */
	acceptMessage?: string | null;
};

/** The AccessProfileOwnerApproval message. */
export type ConductoroneC1ApiPolicyV1AccessProfileOwnerApproval = Record<
	string,
	ConductoroneJsonValue
>;

/** The Action message. This message contains a oneof named target. Only a single field of the following list may be set at a time: - automation - batonResourceAction - clientIdApproval */
export type ConductoroneC1ApiPolicyV1Action = {
	automation?: ConductoroneC1ApiPolicyV1ActionTargetAutomation | null;
	batonResourceAction?: ConductoroneC1ApiPolicyV1ActionTargetBatonResourceAction | null;
	clientIdApproval?: ConductoroneC1ApiPolicyV1ActionTargetClientIdApproval | null;
};

/** The ActionInstance message. This message contains a oneof named target_instance. Only a single field of the following list may be set at a time: - automation - batonResourceActionInstance - clientIdApprovalInstance This message contains a oneof named outcome. Only a single field of the following… */
export type ConductoroneC1ApiPolicyV1ActionInstance = {
	action?: ConductoroneC1ApiPolicyV1Action | null;
	automation?: ConductoroneC1ApiPolicyV1ActionTargetAutomationInstance | null;
	batonResourceActionInstance?: ConductoroneC1ApiPolicyV1ActionTargetBatonResourceActionInstance | null;
	cancelled?: ConductoroneC1ApiPolicyV1ActionOutcomeCancelled | null;
	clientIdApprovalInstance?: ConductoroneC1ApiPolicyV1ActionTargetClientIdApprovalInstance | null;
	denied?: ConductoroneC1ApiPolicyV1ActionOutcomeDenied | null;
	error?: ConductoroneC1ApiPolicyV1ActionOutcomeError | null;
	/** The current state of the action execution. */
	state?: string | null;
	success?: ConductoroneC1ApiPolicyV1ActionOutcomeSuccess | null;
};

/** The ActionOutcomeCancelled message. */
export type ConductoroneC1ApiPolicyV1ActionOutcomeCancelled = {
	outcomeTime?: string | null;
};

/** The ActionOutcomeDenied message. */
export type ConductoroneC1ApiPolicyV1ActionOutcomeDenied = {
	outcomeTime?: string | null;
};

/** The ActionOutcomeError message. */
export type ConductoroneC1ApiPolicyV1ActionOutcomeError = {
	/** The errorCode field. */
	errorCode?: string | null;
	/** The errorMessage field. */
	errorMessage?: string | null;
	outcomeTime?: string | null;
};

/** The ActionOutcomeSuccess message. */
export type ConductoroneC1ApiPolicyV1ActionOutcomeSuccess = {
	outcomeTime?: string | null;
};

/** This provision step indicates that account lifecycle action should be called to provision this entitlement. */
export type ConductoroneC1ApiPolicyV1ActionProvision = {
	/** The actionName field. */
	actionName?: string | null;
	/** The appId field. */
	appId?: string | null;
	/** The connectorId field. */
	connectorId?: string | null;
	/** The displayName field. */
	displayName?: string | null;
};

/** ActionTargetAutomation targets automation templates for policy actions. */
export type ConductoroneC1ApiPolicyV1ActionTargetAutomation = {
	/** The automationTemplateId field. */
	automationTemplateId?: string | null;
};

/** The ActionTargetAutomationInstance message. */
export type ConductoroneC1ApiPolicyV1ActionTargetAutomationInstance = {
	/** The automationExecutionId field. */
	automationExecutionId?: string | null;
};

/** ActionTargetResource targets resource actions for policy actions. */
export type ConductoroneC1ApiPolicyV1ActionTargetBatonResourceAction = {
	/** The batonResourceActionId field. */
	batonResourceActionId?: string | null;
};

/** The ActionTargetBatonResourceActionInstance message. */
export type ConductoroneC1ApiPolicyV1ActionTargetBatonResourceActionInstance = {
	/** The batonActionInvocationId field. */
	batonActionInvocationId?: string | null;
	/** The created resource has unconfirmed requested effects. */
	partialResult?: boolean | null;
	/** The unaddedMemberCount field. */
	unaddedMemberCount?: number | null;
};

/** ActionTargetClientIdApproval targets administrator review of an external OAuth client registration (CIMD or DCR) for policy actions. */
export type ConductoroneC1ApiPolicyV1ActionTargetClientIdApproval = Record<
	string,
	ConductoroneJsonValue
>;

/** ActionTargetClientIdApprovalInstance carries the registration key of the external OAuth client that is being reviewed. */
export type ConductoroneC1ApiPolicyV1ActionTargetClientIdApprovalInstance = {
	/** The clientIdUrl field. */
	clientIdUrl?: string | null;
};

/** The agent to assign the task to. */
export type ConductoroneC1ApiPolicyV1AgentApproval = {
	/** The action to take if the agent fails to approve, deny, or reassign the task. */
	agentFailureAction?: string | null;
	/** The mode of the agent, full control, change policy only, or comment only. */
	agentMode?: string | null;
	/** Deprecated: agent steps are evaluated by the system; no agent user is selected. Retained so pre-migration policies still validate. */
	agentUserId?: string | null;
	/** Instructions for the agent. */
	instructions?: string | null;
	/** The allow list of policy IDs to re-route the task to. */
	policyIds?: Array<string> | null;
	/** The users to reassign the task to if the agent failure action is reassign to users. */
	reassignToUserIds?: Array<string> | null;
};

/** This object references an app entitlement's ID and AppID. */
export type ConductoroneC1ApiPolicyV1AppEntitlementReference = {
	/** The ID of the Entitlement. */
	appEntitlementId?: string | null;
	/** The ID of the App this entitlement belongs to. */
	appId?: string | null;
};

/** The AppGroupApproval object provides the configuration for setting a group as the approvers of an approval policy step. */
export type ConductoroneC1ApiPolicyV1AppGroupApproval = {
	/** Configuration to allow self approval if the target user is a member of the group during this step. */
	allowSelfApproval?: boolean | null;
	/** The ID of the group specified for approval. */
	appGroupId?: string | null;
	/** The ID of the app that contains the group specified for approval. */
	appId?: string | null;
	/** Configuration to allow a fallback if the group is empty. */
	fallback?: boolean | null;
	/** Configuration to specify which groups to fallback to if fallback is enabled and the group is empty. */
	fallbackGroupIds?: Array<ConductoroneC1ApiPolicyV1AppEntitlementReference> | null;
	/** Configuration to specific which users to fallback to if fallback is enabled and the group is empty. */
	fallbackUserIds?: Array<string> | null;
	/** Configuration to enable fallback for group fallback. */
	isGroupFallbackEnabled?: boolean | null;
	/** Configuration to require distinct approvers across approval steps of a rule. */
	requireDistinctApprovers?: boolean | null;
};

/** App owner approval provides the configuration for an approval step when the app owner is the target. */
export type ConductoroneC1ApiPolicyV1AppOwnerApproval = {
	/** Configuration that allows a user to self approve if they are an app owner during this approval step. */
	allowSelfApproval?: boolean | null;
	/** Configuration to require distinct approvers across approval steps of a rule. */
	requireDistinctApprovers?: boolean | null;
};

/** AppOwnerProvisioner resolves to app owners. */
export type ConductoroneC1ApiPolicyV1AppOwnerProvisioner = {
	/** Whether the provisioner can reassign the task. */
	allowReassignment?: boolean | null;
	/** Fallback user IDs if no app owners are found. */
	fallbackUserIds?: Array<string> | null;
};

/** The Approval message. This message contains a oneof named typ. Only a single field of the following list may be set at a time: - users - manager - appOwners - group - self - entitlementOwners - expression - webhook - resourceOwners - agent - accessProfileOwners */
export type ConductoroneC1ApiPolicyV1Approval = {
	accessProfileOwners?: ConductoroneC1ApiPolicyV1AccessProfileOwnerApproval | null;
	agent?: ConductoroneC1ApiPolicyV1AgentApproval | null;
	/** Whether ticket delegation is allowed for this step. */
	allowDelegation?: boolean | null;
	/** Configuration to allow reassignment by reviewers during this step. */
	allowReassignment?: boolean | null;
	/** List of users for whom this step can be reassigned. */
	allowedReassignees?: Array<string> | null;
	appOwners?: ConductoroneC1ApiPolicyV1AppOwnerApproval | null;
	/** A field indicating whether this step is assigned. */
	assigned?: boolean | null;
	entitlementOwners?: ConductoroneC1ApiPolicyV1EntitlementOwnerApproval | null;
	escalation?: ConductoroneC1ApiPolicyV1Escalation | null;
	/** Whether escalation is enabled for this step. */
	escalationEnabled?: boolean | null;
	expression?: ConductoroneC1ApiPolicyV1ExpressionApproval | null;
	group?: ConductoroneC1ApiPolicyV1AppGroupApproval | null;
	manager?: ConductoroneC1ApiPolicyV1ManagerApproval | null;
	/** Configuration to require a reason when approving this step. */
	requireApprovalReason?: boolean | null;
	/** Configuration to require a reason when denying this step. */
	requireDenialReason?: boolean | null;
	/** Configuration to require a reason when reassigning this step. */
	requireReassignmentReason?: boolean | null;
	/** The ID of a step-up authentication provider that will be required for approvals on this step. If set, approvers must complete the step-up authentication flow before they can approve. */
	requiresStepUpProviderId?: string | null;
	resourceOwners?: ConductoroneC1ApiPolicyV1ResourceOwnerApproval | null;
	self?: ConductoroneC1ApiPolicyV1SelfApproval | null;
	users?: ConductoroneC1ApiPolicyV1UserApproval | null;
	webhook?: ConductoroneC1ApiPolicyV1WebhookApproval | null;
};

/** The approval instance object describes the way a policy step should be approved as well as its outcomes and state. This message contains a oneof named outcome. Only a single field of the following list may be set at a time: - approved - denied - reassigned - restarted - reassignedByError - skipped */
export type ConductoroneC1ApiPolicyV1ApprovalInstance = {
	approval?: ConductoroneC1ApiPolicyV1Approval | null;
	approved?: ConductoroneC1ApiPolicyV1ApprovedAction | null;
	assignedAt?: string | null;
	denied?: ConductoroneC1ApiPolicyV1DeniedAction | null;
	escalationInstance?: ConductoroneC1ApiPolicyV1EscalationInstance | null;
	reassigned?: ConductoroneC1ApiPolicyV1ReassignedAction | null;
	reassignedByError?: ConductoroneC1ApiPolicyV1ReassignedByErrorAction | null;
	restarted?: ConductoroneC1ApiPolicyV1RestartAction | null;
	skipped?: ConductoroneC1ApiPolicyV1SkippedAction | null;
	/** The state of the approval instance */
	state?: string | null;
};

/** The approved action indicates that the approvalinstance had an outcome of approved. */
export type ConductoroneC1ApiPolicyV1ApprovedAction = {
	approvedAt?: string | null;
	/** The entitlements that were approved. This will only ever be a list of one entitlement. */
	entitlements?: Array<ConductoroneC1ApiPolicyV1AppEntitlementReference> | null;
	/** The ID of the step-up transaction that was used for this approval, if step-up was required. */
	stepUpTransactionId?: string | null;
	/** The UserID that approved this step. */
	userId?: string | null;
};

/** The outcome of a provision instance that is cancelled. */
export type ConductoroneC1ApiPolicyV1CancelledAction = {
	cancelledAt?: string | null;
	/** The userID, usually the system, that cancells a provision instance. */
	cancelledByUserId?: string | null;
};

/** The outcome of a provision instance that has been completed succesfully. */
export type ConductoroneC1ApiPolicyV1CompletedAction = {
	completedAt?: string | null;
	/** The list of entitlements that were provisioned. This is leftover from an older design, and is only ever going to be a single entitlement. */
	entitlements?: Array<ConductoroneC1ApiPolicyV1AppEntitlementReference> | null;
	/** The UserID of who completed provisioning. For connector provisioning this is the system user id, for manual provisioning this is who clicked "provision complete" */
	userId?: string | null;
};

/** Indicates that a connector should perform the provisioning. This object has no fields. This message contains a oneof named provision_type. Only a single field of the following list may be set at a time: - defaultBehavior - account - deleteAccount */
export type ConductoroneC1ApiPolicyV1ConnectorProvision = {
	account?: ConductoroneC1ApiPolicyV1ConnectorProvisionAccountProvision | null;
	defaultBehavior?: ConductoroneC1ApiPolicyV1ConnectorProvisionDefaultBehavior | null;
	deleteAccount?: ConductoroneC1ApiPolicyV1ConnectorProvisionDeleteAccount | null;
};

/** The AccountProvision message. This message contains a oneof named storage_type. Only a single field of the following list may be set at a time: - saveToVault - doNotSave */
export type ConductoroneC1ApiPolicyV1ConnectorProvisionAccountProvision = {
	config?: Record<string, ConductoroneJsonValue> | null;
	/** The connectorId field. */
	connectorId?: string | null;
	doNotSave?: ConductoroneC1ApiPolicyV1ConnectorProvisionDoNotSave | null;
	saveToVault?: ConductoroneC1ApiPolicyV1ConnectorProvisionSaveToVault | null;
	/** The schemaId field. */
	schemaId?: string | null;
};

/** The DefaultBehavior message. */
export type ConductoroneC1ApiPolicyV1ConnectorProvisionDefaultBehavior = {
	/** this checks if the entitlement is enabled by provisioning in a specific connector this can happen automatically and doesn't need any extra info */
	connectorId?: string | null;
};

/** The DeleteAccount message. */
export type ConductoroneC1ApiPolicyV1ConnectorProvisionDeleteAccount = {
	/** The connectorId field. */
	connectorId?: string | null;
};

/** The DoNotSave message. */
export type ConductoroneC1ApiPolicyV1ConnectorProvisionDoNotSave = Record<
	string,
	ConductoroneJsonValue
>;

/** The SaveToVault message. */
export type ConductoroneC1ApiPolicyV1ConnectorProvisionSaveToVault = {
	/** The vaultIds field. */
	vaultIds?: Array<string> | null;
};

/** This provision step indicates that we should delegate provisioning to the configuration of another app entitlement. This app entitlement does not have to be one from the same app, but MUST be configured as a proxy binding leading into this entitlement. */
export type ConductoroneC1ApiPolicyV1DelegatedProvision = {
	/** The AppID of the entitlement to delegate provisioning to. */
	appId?: string | null;
	/** The ID of the entitlement we are delegating provisioning to. */
	entitlementId?: string | null;
	/** No longer supported; create an app entitlement proxy binding instead. Ignored when creating an app entitlement, and always returned as false. */
	implicit?: boolean | null;
};

/** The denied action indicates that the c1.api.policy.v1.ApprovalInstance had an outcome of denied. */
export type ConductoroneC1ApiPolicyV1DeniedAction = {
	deniedAt?: string | null;
	/** The UserID that denied this step. */
	userId?: string | null;
};

/** This provision step is fulfilled by a Latchkey member device producing an MLS Welcome for the recipient. It has no assignee and no instructions because the step is not human-actionable. */
export type ConductoroneC1ApiPolicyV1DevicePlacementProvision = {
	/** The vaultBoundaryId field. */
	vaultBoundaryId?: string | null;
};

/** The entitlement owner approval allows configuration of the approval step when the target approvers are the entitlement owners. */
export type ConductoroneC1ApiPolicyV1EntitlementOwnerApproval = {
	/** Configuration to allow self approval if the target user is an entitlement owner during this step. */
	allowSelfApproval?: boolean | null;
	/** Configuration to allow a fallback if the entitlement owner cannot be identified. */
	fallback?: boolean | null;
	/** Configuration to specify which groups to fallback to if fallback is enabled and the entitlement owner cannot be identified. */
	fallbackGroupIds?: Array<ConductoroneC1ApiPolicyV1AppEntitlementReference> | null;
	/** Configuration to specific which users to fallback to if fallback is enabled and the entitlement owner cannot be identified. */
	fallbackUserIds?: Array<string> | null;
	/** Configuration to enable fallback for group fallback. */
	isGroupFallbackEnabled?: boolean | null;
	/** Configuration to require distinct approvers across approval steps of a rule. */
	requireDistinctApprovers?: boolean | null;
};

/** EntitlementOwnerProvisioner resolves to entitlement owners. */
export type ConductoroneC1ApiPolicyV1EntitlementOwnerProvisioner = {
	/** Whether the provisioner can reassign the task. */
	allowReassignment?: boolean | null;
	/** Fallback user IDs if no entitlement owners are found. */
	fallbackUserIds?: Array<string> | null;
};

/** The outcome of a provision instance that has errored. */
export type ConductoroneC1ApiPolicyV1ErroredAction = {
	/** The description of a provision instance that has errored. */
	description?: string | null;
	/** The error code of a provision instance that has errored. This is only PEC-1 for now, but more will be added in the future. */
	errorCode?: string | null;
	erroredAt?: string | null;
};

/** The Escalation message. This message contains a oneof named escalation_policy. Only a single field of the following list may be set at a time: - replacePolicy - reassignToApprovers - cancelTicket - skipStep */
export type ConductoroneC1ApiPolicyV1Escalation = {
	cancelTicket?: ConductoroneC1ApiPolicyV1EscalationCancelTicket | null;
	/** The escalationComment field. */
	escalationComment?: string | null;
	/** The expiration field. */
	expiration?: string | null;
	reassignToApprovers?: ConductoroneC1ApiPolicyV1EscalationReassignToApprovers | null;
	replacePolicy?: ConductoroneC1ApiPolicyV1EscalationReplacePolicy | null;
	skipStep?: ConductoroneC1ApiPolicyV1EscalationSkipStep | null;
};

/** The CancelTicket message. */
export type ConductoroneC1ApiPolicyV1EscalationCancelTicket = Record<
	string,
	ConductoroneJsonValue
>;

/** The ReassignToApprovers message. */
export type ConductoroneC1ApiPolicyV1EscalationReassignToApprovers = {
	/** The approverIds field. */
	approverIds?: Array<string> | null;
};

/** The ReplacePolicy message. */
export type ConductoroneC1ApiPolicyV1EscalationReplacePolicy = {
	/** The policyId field. */
	policyId?: string | null;
};

/** The SkipStep message. */
export type ConductoroneC1ApiPolicyV1EscalationSkipStep = Record<
	string,
	ConductoroneJsonValue
>;

/** The EscalationInstance message. This message contains a oneof named escalation_policy. Only a single field of the following list may be set at a time: - replacePolicy - reassignToApprovers - cancelTicket - skipStep */
export type ConductoroneC1ApiPolicyV1EscalationInstance = {
	/** The alreadyEscalated field. */
	alreadyEscalated?: boolean | null;
	cancelTicket?: ConductoroneC1ApiPolicyV1EscalationInstanceCancelTicket | null;
	/** The escalationComment field. */
	escalationComment?: string | null;
	expiresAt?: string | null;
	reassignToApprovers?: ConductoroneC1ApiPolicyV1EscalationInstanceReassignToApprovers | null;
	replacePolicy?: ConductoroneC1ApiPolicyV1EscalationInstanceReplacePolicy | null;
	skipStep?: ConductoroneC1ApiPolicyV1EscalationInstanceSkipStep | null;
};

/** The CancelTicket message. */
export type ConductoroneC1ApiPolicyV1EscalationInstanceCancelTicket = Record<
	string,
	ConductoroneJsonValue
>;

/** The ReassignToApprovers message. */
export type ConductoroneC1ApiPolicyV1EscalationInstanceReassignToApprovers = {
	/** The approverIds field. */
	approverIds?: Array<string> | null;
};

/** The ReplacePolicy message. */
export type ConductoroneC1ApiPolicyV1EscalationInstanceReplacePolicy = {
	/** The policyId field. */
	policyId?: string | null;
};

/** The SkipStep message. */
export type ConductoroneC1ApiPolicyV1EscalationInstanceSkipStep = Record<
	string,
	ConductoroneJsonValue
>;

/** The ExpressionApproval message. */
export type ConductoroneC1ApiPolicyV1ExpressionApproval = {
	/** Configuration to allow self approval of if the user is specified and also the target of the ticket. */
	allowSelfApproval?: boolean | null;
	/** The assignedUserIds field. */
	assignedUserIds?: Array<string> | null;
	/** Array of dynamic expressions to determine the approvers. The first expression to return a non-empty list of users will be used. */
	expressions?: Array<string> | null;
	/** Configuration to allow a fallback if the expression does not return a valid list of users. */
	fallback?: boolean | null;
	/** Configuration to specify which groups to fallback to if fallback is enabled and the expression does not return a valid list of users. */
	fallbackGroupIds?: Array<ConductoroneC1ApiPolicyV1AppEntitlementReference> | null;
	/** Configuration to specific which users to fallback to if and the expression does not return a valid list of users. */
	fallbackUserIds?: Array<string> | null;
	/** Configuration to enable fallback for group fallback. */
	isGroupFallbackEnabled?: boolean | null;
	/** Configuration to require distinct approvers across approval steps of a rule. */
	requireDistinctApprovers?: boolean | null;
};

/** ExpressionProvisioner evaluates CEL expressions to determine provisioners. */
export type ConductoroneC1ApiPolicyV1ExpressionProvisioner = {
	/** Whether the provisioner can reassign the task. */
	allowReassignment?: boolean | null;
	/** The CEL expressions to evaluate. */
	expressions?: Array<string> | null;
	/** Fallback user IDs if expression evaluation yields no users. */
	fallbackUserIds?: Array<string> | null;
};

/** This provision step indicates that we should check an external ticket to provision this entitlement */
export type ConductoroneC1ApiPolicyV1ExternalTicketProvision = {
	/** The appId field. */
	appId?: string | null;
	/** The connectorId field. */
	connectorId?: string | null;
	/** The externalTicketProvisionerConfigId field. */
	externalTicketProvisionerConfigId?: string | null;
	/** This field indicates a text body of instructions for the provisioner to indicate. */
	instructions?: string | null;
};

/** The Form message. */
export type ConductoroneC1ApiPolicyV1Form = {
	form?: ConductoroneC1ApiFormV1Form | null;
};

/** The FormCompletedAction message. */
export type ConductoroneC1ApiPolicyV1FormCompletedAction = {
	completedAt?: string | null;
	/** The userId field. */
	userId?: string | null;
};

/** The FormInstance message. This message contains a oneof named outcome. Only a single field of the following list may be set at a time: - completed - restarted - reassigned - skipped */
export type ConductoroneC1ApiPolicyV1FormInstance = {
	completed?: ConductoroneC1ApiPolicyV1FormCompletedAction | null;
	data?: Record<string, ConductoroneJsonValue> | null;
	form?: ConductoroneC1ApiFormV1Form | null;
	reassigned?: ConductoroneC1ApiPolicyV1ReassignedAction | null;
	restarted?: ConductoroneC1ApiPolicyV1RestartAction | null;
	skipped?: ConductoroneC1ApiPolicyV1SkippedAction | null;
	/** The state field. */
	state?: string | null;
};

/** GroupProvisioner resolves to members of a specific group. */
export type ConductoroneC1ApiPolicyV1GroupProvisioner = {
	/** Whether the provisioner can reassign the task. */
	allowReassignment?: boolean | null;
	/** The app group ID (entitlement ID). */
	appGroupId?: string | null;
	/** The app ID containing the group. */
	appId?: string | null;
	/** Fallback user IDs if no group members are found. */
	fallbackUserIds?: Array<string> | null;
};

/** The manager approval object provides configuration options for approval when the target of the approval is the manager of the user in the task. */
export type ConductoroneC1ApiPolicyV1ManagerApproval = {
	/** Configuration to allow self approval if the target user is their own manager. This may occur if a service account has an identity user and manager specified as the same person. */
	allowSelfApproval?: boolean | null;
	/** The array of users determined to be the manager during processing time. */
	assignedUserIds?: Array<string> | null;
	/** Configuration to allow a fallback if no manager is found. */
	fallback?: boolean | null;
	/** Configuration to specify which groups to fallback to if fallback is enabled and no manager is found. */
	fallbackGroupIds?: Array<ConductoroneC1ApiPolicyV1AppEntitlementReference> | null;
	/** Configuration to specific which users to fallback to if fallback is enabled and no manager is found. */
	fallbackUserIds?: Array<string> | null;
	/** Configuration to enable fallback for group fallback. */
	isGroupFallbackEnabled?: boolean | null;
	/** Configuration to require distinct approvers across approval steps of a rule. */
	requireDistinctApprovers?: boolean | null;
};

/** ManagerProvisioner resolves to the user's manager. */
export type ConductoroneC1ApiPolicyV1ManagerProvisioner = {
	/** Whether the provisioner can reassign the task. */
	allowReassignment?: boolean | null;
	/** Fallback user IDs if no manager is found. */
	fallbackUserIds?: Array<string> | null;
};

/** Manual provisioning indicates that a human must intervene for the provisioning of this step. */
export type ConductoroneC1ApiPolicyV1ManualProvision = {
	assignee?: ConductoroneC1ApiPolicyV1ProvisionerAssignment | null;
	/** This field indicates a text body of instructions for the provisioner to indicate. */
	instructions?: string | null;
	/** An array of users that are required to provision during this step. Deprecated: Use assignee field instead for dynamic provisioner assignment. */
	userIds?: Array<string> | null;
};

/** MultiStep indicates that this provision step has multiple steps to process. */
export type ConductoroneC1ApiPolicyV1MultiStep = {
	/** The array of provision steps to process. */
	provisionSteps?: Array<ConductoroneC1ApiPolicyV1ProvisionPolicy> | null;
};

/** A policy defines a workflow (sequence of steps) that runs when processing access requests, reviews, or revocations. Policies support conditional routing: different conditions can trigger different step sequences, with a baseline fallback. */
export type ConductoroneC1ApiPolicyV1Policy = {
	/** Key/value metadata. Up to 16 entries; keys 1-128 chars; values 0-256 chars; URL-safe ASCII. Keys starting with `c1/` are reserved. Updates have PATCH semantics: keys absent from the request are preserved; an empty value deletes the key. Well-known keys: `managed_by`, `iac_workspace`,… */
	annotations?: Record<string, string> | null;
	/** When set, the baseline defers to another policy of the same type when no rule matches, instead of the baseline entry in policy_steps (keyed by the lowercased policy_type). Mutually exclusive with that baseline entry: set one or the other, not both. The referenced policy must share this policy's… */
	baselinePolicyId?: string | null;
	createdAt?: string | null;
	deletedAt?: string | null;
	/** The description of the Policy. */
	description?: string | null;
	/** The display name of the Policy. */
	displayName?: string | null;
	/** The ID of the Policy. */
	id?: string | null;
	/** A map from string keys to step sequences. One entry is always the baseline, keyed by the lowercased policy_type (e.g., "grant", "revoke", "certify"). Additional entries have opaque keys (UUIDs) and are referenced by the rules array for conditional routing. If no conditional rules are configured,… */
	policySteps?: Record<string, ConductoroneC1ApiPolicyV1PolicySteps> | null;
	/** The type of this policy (grant, revoke, or certify). The lowercased type name (e.g., "grant") is also the key for the baseline entry in policy_steps. */
	policyType?: string | null;
	/** Ordered actions to execute after the policy completes processing. */
	postActions?: Array<ConductoroneC1ApiPolicyV1PolicyPostActions> | null;
	/** This field is no longer used. Configure delegate reassignment in the policy step instead. */
	reassignTasksToDelegates?: boolean | null;
	/** Ordered conditional routing rules. Evaluated top-to-bottom; the first matching rule selects a step sequence from policy_steps. If no rule matches (or if this array is empty), the baseline entry in policy_steps is used. The public Create and Update APIs enforce the tenant's… */
	rules?: Array<ConductoroneC1ApiPolicyV1Rule> | null;
	scope?: ConductoroneC1ApiPolicyV1PolicyScope | null;
	/** Whether this policy is a builtin system policy. Builtin system policies cannot be edited. */
	systemBuiltin?: boolean | null;
	updatedAt?: string | null;
};

/** A policy instance is an object that contains a reference to the policy it was created from, the currently executing step, the next steps, and the history of previously completed steps. */
export type ConductoroneC1ApiPolicyV1PolicyInstance = {
	current?: ConductoroneC1ApiPolicyV1PolicyStepInstance | null;
	/** An array of steps that were previously processed by the ticket with their outcomes set, in order. */
	history?: Array<ConductoroneC1ApiPolicyV1PolicyStepInstance> | null;
	/** An array of steps that will be processed by the ticket, in order. */
	next?: Array<ConductoroneC1ApiPolicyV1PolicyStep> | null;
	policy?: ConductoroneC1ApiPolicyV1Policy | null;
};

/** Actions to execute after a policy finishes processing. This message contains a oneof named action. Only a single field of the following list may be set at a time: - certifyRemediateImmediately */
export type ConductoroneC1ApiPolicyV1PolicyPostActions = {
	/** Only valid on certify policies. When true, any revocations resulting from the certification are applied immediately when the campaign task closes. This field is part of the `action` oneof. See the documentation for `c1.api.policy.v1.PolicyPostActions` for more details. */
	certifyRemediateImmediately?: boolean | null;
};

/** Scopes a policy to an app or to a single entitlement within an app. */
export type ConductoroneC1ApiPolicyV1PolicyScope = {
	/** Optional. When set, the policy is scoped to this entitlement of app_id rather than to the whole app. */
	appEntitlementId?: string | null;
	/** The ID of the app this policy is scoped to. */
	appId?: string | null;
	/** Which of the object's local-policy slots this policy occupies. Part of the scope, and immutable with it. */
	slot?: string | null;
};

/** A single step in a policy workflow. Exactly one step type is set. This message contains a oneof named step. Only a single field of the following list may be set at a time: - approval - provision - accept - reject - wait - form - action */
export type ConductoroneC1ApiPolicyV1PolicyStep = {
	accept?: ConductoroneC1ApiPolicyV1Accept | null;
	action?: ConductoroneC1ApiPolicyV1Action | null;
	approval?: ConductoroneC1ApiPolicyV1Approval | null;
	form?: ConductoroneC1ApiPolicyV1Form | null;
	provision?: ConductoroneC1ApiPolicyV1Provision | null;
	reject?: ConductoroneC1ApiPolicyV1Reject | null;
	wait?: ConductoroneC1ApiPolicyV1Wait | null;
};

/** The policy step instance includes a reference to an instance of a policy step that tracks state and has a unique ID. This message contains a oneof named instance. Only a single field of the following list may be set at a time: - approval - provision - accept - reject - wait - form - action */
export type ConductoroneC1ApiPolicyV1PolicyStepInstance = {
	accept?: ConductoroneC1ApiPolicyV1AcceptInstance | null;
	action?: ConductoroneC1ApiPolicyV1ActionInstance | null;
	approval?: ConductoroneC1ApiPolicyV1ApprovalInstance | null;
	form?: ConductoroneC1ApiPolicyV1FormInstance | null;
	/** The ID of the PolicyStepInstance. This is required by many action submission endpoints to indicate what step you're approving. */
	id?: string | null;
	/** The policy generation id refers to the version of the policy that this step was created from. */
	policyGenerationId?: string | null;
	provision?: ConductoroneC1ApiPolicyV1ProvisionInstance | null;
	reject?: ConductoroneC1ApiPolicyV1RejectInstance | null;
	/** The state of the step, which is either active or done. */
	state?: string | null;
	wait?: ConductoroneC1ApiPolicyV1WaitInstance | null;
};

/** A named sequence of steps that execute in order within a policy. */
export type ConductoroneC1ApiPolicyV1PolicySteps = {
	/** Ordered array of steps. Each step is a oneof -- exactly one step type is set per entry. Steps execute sequentially. */
	steps?: Array<ConductoroneC1ApiPolicyV1PolicyStep> | null;
};

/** The provision step references a provision policy for this step. */
export type ConductoroneC1ApiPolicyV1Provision = {
	/** A field indicating whether this step is assigned. */
	assigned?: boolean | null;
	provisionPolicy?: ConductoroneC1ApiPolicyV1ProvisionPolicy | null;
	provisionTarget?: ConductoroneC1ApiPolicyV1ProvisionTarget | null;
};

/** A provision instance describes the specific configuration of an executing provision policy step including actions taken and notification id. This message contains a oneof named outcome. Only a single field of the following list may be set at a time: - completed - cancelled - errored -… */
export type ConductoroneC1ApiPolicyV1ProvisionInstance = {
	/** This indicates the account lifecycle action id for this step. */
	batonActionInvocationId?: string | null;
	cancelled?: ConductoroneC1ApiPolicyV1CancelledAction | null;
	completed?: ConductoroneC1ApiPolicyV1CompletedAction | null;
	errored?: ConductoroneC1ApiPolicyV1ErroredAction | null;
	/** This indicates the external ticket id for this step. */
	externalTicketId?: string | null;
	/** This indicates the external ticket provisioner config id for this step. */
	externalTicketProvisionerConfigId?: string | null;
	/** This indicates the notification id for this step. */
	notificationId?: string | null;
	provision?: ConductoroneC1ApiPolicyV1Provision | null;
	reassignedByError?: ConductoroneC1ApiPolicyV1ReassignedByErrorAction | null;
	skipped?: ConductoroneC1ApiPolicyV1SkippedAction | null;
	/** This property indicates the current state of this step. */
	state?: string | null;
	waitingOn?: ConductoroneC1ApiPolicyV1ProvisionWaitingOn | null;
	/** This indicates the webhook id for this step. */
	webhookId?: string | null;
	/** This indicates the webhook instance id for this step. */
	webhookInstanceId?: string | null;
};

/** ProvisionPolicy is a oneOf that indicates how a provision step should be processed. This message contains a oneof named typ. Only a single field of the following list may be set at a time: - connector - manual - delegated - webhook - multiStep - externalTicket - unconfigured - action -… */
export type ConductoroneC1ApiPolicyV1ProvisionPolicy = {
	action?: ConductoroneC1ApiPolicyV1ActionProvision | null;
	connector?: ConductoroneC1ApiPolicyV1ConnectorProvision | null;
	delegated?: ConductoroneC1ApiPolicyV1DelegatedProvision | null;
	devicePlacement?: ConductoroneC1ApiPolicyV1DevicePlacementProvision | null;
	externalTicket?: ConductoroneC1ApiPolicyV1ExternalTicketProvision | null;
	manual?: ConductoroneC1ApiPolicyV1ManualProvision | null;
	multiStep?: ConductoroneC1ApiPolicyV1MultiStep | null;
	unconfigured?: ConductoroneC1ApiPolicyV1UnconfiguredProvision | null;
	webhook?: ConductoroneC1ApiPolicyV1WebhookProvision | null;
};

/** ProvisionTarget indicates the specific app, app entitlement, and if known, the app user and grant duration of this provision step */
export type ConductoroneC1ApiPolicyV1ProvisionTarget = {
	/** The app entitlement that should be provisioned. */
	appEntitlementId?: string | null;
	/** The app in which the entitlement should be provisioned */
	appId?: string | null;
	/** The app user that should be provisioned. May be unset if the app user is unknown */
	appUserId?: string | null;
	grantDuration?: string | null;
};

/** Describes why a provision step is paused in the WAITING state. This message contains a oneof named kind. Only a single field of the following list may be set at a time: - entitlementMerge - devicePlacement */
export type ConductoroneC1ApiPolicyV1ProvisionWaitingOn = {
	devicePlacement?: ConductoroneC1ApiPolicyV1WaitingForDevicePlacement | null;
	entitlementMerge?: ConductoroneC1ApiPolicyV1WaitingForEntitlementMerge | null;
	fallbackAt?: string | null;
	startedWaitingAt?: string | null;
};

/** ProvisionerAssignment defines how a provisioner is dynamically assigned. This message contains a oneof named typ. Only a single field of the following list may be set at a time: - users - appOwners - group - manager - expression - entitlementOwners */
export type ConductoroneC1ApiPolicyV1ProvisionerAssignment = {
	appOwners?: ConductoroneC1ApiPolicyV1AppOwnerProvisioner | null;
	entitlementOwners?: ConductoroneC1ApiPolicyV1EntitlementOwnerProvisioner | null;
	expression?: ConductoroneC1ApiPolicyV1ExpressionProvisioner | null;
	group?: ConductoroneC1ApiPolicyV1GroupProvisioner | null;
	manager?: ConductoroneC1ApiPolicyV1ManagerProvisioner | null;
	users?: ConductoroneC1ApiPolicyV1UserProvisioner | null;
};

/** The ReassignedAction object describes the outcome of a policy step that has been reassigned. */
export type ConductoroneC1ApiPolicyV1ReassignedAction = {
	/** The ID of the policy step that was created as a result of this reassignment. */
	newPolicyStepId?: string | null;
	reassignedAt?: string | null;
	/** The UserID of the person who reassigned this step. */
	userId?: string | null;
};

/** The ReassignedByErrorAction object describes the outcome of a policy step that has been reassigned because it had an error provisioning. */
export type ConductoroneC1ApiPolicyV1ReassignedByErrorAction = {
	/** The description of the error with more details on why this was reassigned. */
	description?: string | null;
	/** Additional information about the error, like http status codes or error messages from SDKs. */
	errorCode?: string | null;
	/** The UserID of the user who reassigned this due to an error. This will exclusively be the System's UserID. */
	errorUserId?: string | null;
	erroredAt?: string | null;
	/** The ID of the policy step that was created by this reassignment. */
	newPolicyStepId?: string | null;
	reassignedAt?: string | null;
};

/** This policy step indicates that a ticket should have a denied outcome. This is a terminal approval state and is used to explicitly define the end of approval steps. */
export type ConductoroneC1ApiPolicyV1Reject = {
	/** An optional message to include in the comments when a task is automatically rejected. */
	rejectMessage?: string | null;
};

/** This policy step indicates that a ticket should have a denied outcome. This is a terminal approval state and is used to explicitly define the end of approval steps. The instance is just a marker for it being copied into an active policy. */
export type ConductoroneC1ApiPolicyV1RejectInstance = {
	/** An optional message to include in the comments when a task is automatically rejected. */
	rejectMessage?: string | null;
};

/** The resource owner approval allows configuration of the approval step when the target approvers are the resource owners. */
export type ConductoroneC1ApiPolicyV1ResourceOwnerApproval = {
	/** Configuration to allow self approval if the target user is an resource owner during this step. */
	allowSelfApproval?: boolean | null;
	/** Configuration to allow a fallback if the resource owner cannot be identified. */
	fallback?: boolean | null;
	/** Configuration to specify which groups to fallback to if fallback is enabled and the resource owner cannot be identified. */
	fallbackGroupIds?: Array<ConductoroneC1ApiPolicyV1AppEntitlementReference> | null;
	/** Configuration to specific which users to fallback to if fallback is enabled and the resource owner cannot be identified. */
	fallbackUserIds?: Array<string> | null;
	/** Configuration to enable fallback for group fallback. */
	isGroupFallbackEnabled?: boolean | null;
	/** Configuration to require distinct approvers across approval steps of a rule. */
	requireDistinctApprovers?: boolean | null;
};

/** The restart action describes the outcome of policy steps for when the task was restarted. This can be applied to multiple steps since restart skips all pending next steps. */
export type ConductoroneC1ApiPolicyV1RestartAction = {
	/** The step ID that was restarted. Potentially multiple "history" steps will reference this ID to indicate by what step they were restarted. */
	oldPolicyStepId?: string | null;
	restartedAt?: string | null;
	/** The user that submitted the restart action. */
	userId?: string | null;
};

/** A conditional routing rule that maps a CEL expression to an outcome. Rules are evaluated top-to-bottom; the first matching rule's outcome determines which steps run. If the outcome is policy_key, the step sequence of that key in this policy's policy_steps map is used. If the outcome is… */
export type ConductoroneC1ApiPolicyV1Rule = {
	/** A CEL expression that is evaluated against the request context. If it returns true, the step sequence identified by the outcome is used. */
	condition?: string | null;
	/** The ID of another Policy that is evaluated recursively when this rule matches. The referenced policy must share this policy's policy_type, must not introduce a cycle, and must not push any reachable chain over depth 5. Gated by the POLICY_REFERENCES_POLICY feature flag. This field is part of the… */
	policyId?: string | null;
	/** Deprecated: prefer outcome.step_key. Still read by the request path for backward compatibility with rules persisted before the outcome oneof existed. */
	policyKey?: string | null;
	/** A key into the policy's policy_steps map identifying which step sequence to execute when this rule's condition matches. This field is part of the `outcome` oneof. See the documentation for `c1.api.policy.v1.Rule` for more details. */
	stepKey?: string | null;
};

/** The self approval object describes the configuration of a policy step that needs to be approved by the target of the request. */
export type ConductoroneC1ApiPolicyV1SelfApproval = {
	/** The array of users determined to be themselves during approval. This should only ever be one person, but is saved because it may change if the owner of an app user changes while the ticket is open. */
	assignedUserIds?: Array<string> | null;
	/** Configuration to allow a fallback if the identity user of the target app user cannot be determined. */
	fallback?: boolean | null;
	/** Configuration to specify which groups to fallback to if fallback is enabled and the identity user of the target app user cannot be determined. */
	fallbackGroupIds?: Array<ConductoroneC1ApiPolicyV1AppEntitlementReference> | null;
	/** Configuration to specific which users to fallback to if fallback is enabled and the identity user of the target app user cannot be determined. */
	fallbackUserIds?: Array<string> | null;
	/** Configuration to enable fallback for group fallback. */
	isGroupFallbackEnabled?: boolean | null;
};

/** The SkippedAction object describes the outcome of a policy step that has been skipped. */
export type ConductoroneC1ApiPolicyV1SkippedAction = {
	/** The ID of the policy step that was created as a result of this skipping. */
	newPolicyStepId?: string | null;
	skippedAt?: string | null;
	/** The UserID of the user who skipped this step. */
	userId?: string | null;
};

/** The UnconfiguredProvision message. */
export type ConductoroneC1ApiPolicyV1UnconfiguredProvision = Record<
	string,
	ConductoroneJsonValue
>;

/** The user approval object describes the approval configuration of a policy step that needs to be approved by a specific list of users. */
export type ConductoroneC1ApiPolicyV1UserApproval = {
	/** Configuration to allow self approval of if the user is specified and also the target of the ticket. */
	allowSelfApproval?: boolean | null;
	/** Configuration to require distinct approvers across approval steps of a rule. */
	requireDistinctApprovers?: boolean | null;
	/** Array of users configured for approval. */
	userIds?: Array<string> | null;
};

/** UserProvisioner assigns specific users as provisioners. */
export type ConductoroneC1ApiPolicyV1UserProvisioner = {
	/** Whether the provisioner can reassign the task. */
	allowReassignment?: boolean | null;
	/** The user IDs to assign as provisioners. */
	userIds?: Array<string> | null;
};

/** Define a Wait step for a policy to wait on a condition to be met. This message contains a oneof named until. Only a single field of the following list may be set at a time: - condition - duration - untilTime */
export type ConductoroneC1ApiPolicyV1Wait = {
	/** The comment to post on first failed check. */
	commentOnFirstWait?: string | null;
	/** The comment to post if we timeout. */
	commentOnTimeout?: string | null;
	condition?: ConductoroneC1ApiPolicyV1WaitCondition | null;
	duration?: ConductoroneC1ApiPolicyV1WaitDuration | null;
	/** The name of our condition to show on the task details page */
	name?: string | null;
	timeoutDuration?: string | null;
	untilTime?: ConductoroneC1ApiPolicyV1WaitUntilTime | null;
};

/** The WaitCondition message. */
export type ConductoroneC1ApiPolicyV1WaitCondition = {
	/** The condition that has to be true for this wait condition to continue. */
	condition?: string | null;
};

/** Used by the policy engine to describe an instantiated condition to wait on. */
export type ConductoroneC1ApiPolicyV1WaitConditionInstance = {
	/** The condition that has to be true for this wait condition instance to continue. */
	condition?: string | null;
};

/** The WaitDuration message. */
export type ConductoroneC1ApiPolicyV1WaitDuration = {
	duration?: string | null;
};

/** Used by the policy engine to describe an instantiated wait step. This message contains a oneof named until. Only a single field of the following list may be set at a time: - condition - untilTime This message contains a oneof named outcome. Only a single field of the following list may be set at… */
export type ConductoroneC1ApiPolicyV1WaitInstance = {
	/** The comment to post on first failed check. */
	commentOnFirstWait?: string | null;
	/** The comment to post if we timeout. */
	commentOnTimeout?: string | null;
	condition?: ConductoroneC1ApiPolicyV1WaitConditionInstance | null;
	/** The name field. */
	name?: string | null;
	skipped?: ConductoroneC1ApiPolicyV1SkippedAction | null;
	startedWaitingAt?: string | null;
	/** The state field. */
	state?: string | null;
	succeeded?: ConductoroneC1ApiPolicyV1WaitInstanceConditionSucceeded | null;
	timedOut?: ConductoroneC1ApiPolicyV1WaitInstanceConditionTimedOut | null;
	timeout?: string | null;
	timeoutDuration?: string | null;
	untilTime?: ConductoroneC1ApiPolicyV1WaitUntilTimeInstance | null;
};

/** The ConditionSucceeded message. */
export type ConductoroneC1ApiPolicyV1WaitInstanceConditionSucceeded = {
	succeededAt?: string | null;
};

/** The ConditionTimedOut message. */
export type ConductoroneC1ApiPolicyV1WaitInstanceConditionTimedOut = {
	timedOutAt?: string | null;
};

/** Waits until a specific time of the day (UTC) */
export type ConductoroneC1ApiPolicyV1WaitUntilTime = {
	/** The hours field. */
	hours?: number | null;
	/** The minutes field. */
	minutes?: number | null;
	/** The timezone field. */
	timezone?: string | null;
};

/** The WaitUntilTimeInstance message. */
export type ConductoroneC1ApiPolicyV1WaitUntilTimeInstance = {
	durationIfExists?: string | null;
	untilTime?: string | null;
};

/** Describes a provision step that is paused until the recipient joins the vault's MLS group. */
export type ConductoroneC1ApiPolicyV1WaitingForDevicePlacement = {
	/** The ID of the user being placed. */
	recipientUserId?: string | null;
	/** The ID of the vault boundary the recipient is being placed in. */
	vaultBoundaryId?: string | null;
};

/** Describes a provision step that is paused until the target entitlement, created ahead of connector sync with a Baton match ID, is merged with its connector-synced counterpart. */
export type ConductoroneC1ApiPolicyV1WaitingForEntitlementMerge = {
	/** The ID of the entitlement being waited on. */
	appEntitlementId?: string | null;
	/** The ID of the app the awaited entitlement belongs to. */
	appId?: string | null;
};

/** The WebhookApproval message. */
export type ConductoroneC1ApiPolicyV1WebhookApproval = {
	/** The ID of the webhook to call for approval. */
	webhookId?: string | null;
};

/** This provision step indicates that a webhook should be called to provision this entitlement. */
export type ConductoroneC1ApiPolicyV1WebhookProvision = {
	/** The ID of the webhook to call for provisioning. */
	webhookId?: string | null;
};

/** ProfileType represents a type of profile in the system */
export type ConductoroneC1ApiProfiletypeV1ProfileType = {
	/** The description field. */
	description?: string | null;
	/** Whether to display this profile type to users in profile page. Defaults to false if not set */
	displayToUser?: boolean | null;
	/** The iconUrl field. */
	iconUrl?: string | null;
	/** The id field. */
	id?: string | null;
	/** The name field. */
	name?: string | null;
	/** The priority field. */
	priority?: number | null;
	/** icon sizes */
	sizes?: Array<number> | null;
	/** Add this field to allow users to reference profile type in cel expressions */
	slug?: string | null;
};

/** The AppEntitlementWithUserBindings message represents an app entitlement and its associated user bindings. */
export type ConductoroneC1ApiRequestcatalogV1AppEntitlementWithUserBindings = {
	/** An array of AppEntitlementUserBinding objects which represent the relationships that give app users access to the specific app entitlement. */
	appEntitlementUserBindings?: Array<ConductoroneC1ApiAppV1AppEntitlementUserBinding> | null;
	entitlement?: ConductoroneC1ApiAppV1AppEntitlementView | null;
};

/** The RequestCatalog is used for managing which entitlements are requestable, and who can request them. */
export type ConductoroneC1ApiRequestcatalogV1RequestCatalog = {
	/** An array of app entitlements that, if the user has, can view the contents of this catalog. */
	accessEntitlements?: Array<ConductoroneC1ApiAppV1AppEntitlement> | null;
	/** Bounded key/value metadata bag for IaC marking and customer tags. See .rfcs/object-annotations.md §2. Limits: ≤16 entries; keys 1–128 chars matching ^[A-Za-z][A-Za-z0-9._/-]{0,127}$; values 0–256 chars URL-safe ASCII; total serialized ≤ 4096 bytes. Keys matching ^c1/ are reserved. Well-known… */
	annotations?: Record<string, string> | null;
	createdAt?: string | null;
	/** The id of the user this request catalog was created by. */
	createdByUserId?: string | null;
	deletedAt?: string | null;
	/** The description of the request catalog. */
	description?: string | null;
	/** The display name of the request catalog. */
	displayName?: string | null;
	/** Defines how to handle the request policies of the entitlements in the catalog during enrollment. */
	enrollmentBehavior?: string | null;
	/** The id of the request catalog. */
	id?: string | null;
	/** Whether or not this catalog is published. */
	published?: boolean | null;
	/** Whether all the entitlements in the catalog can be requests at once. Your tenant must have the bundles feature to use this. */
	requestBundle?: boolean | null;
	/** The type of this access profile: CATALOG (shown as Catalog in the UI), BUNDLE (Role), or CATALOG_AND_BUNDLE (Hybrid). UNSPECIFIED means the profile has not been assigned a type yet; it behaves as Hybrid. To change the type, call Update with "type" in the update mask and send CATALOG, BUNDLE, or… */
	type?: string | null;
	/** Defines how to handle the revocation of the entitlements in the catalog during unenrollment. */
	unenrollmentBehavior?: string | null;
	/** Defines how to handle the revoke policies of the entitlements in the catalog during unenrollment. */
	unenrollmentEntitlementBehavior?: string | null;
	updatedAt?: string | null;
	/** If this is true, the access entitlement requirement is ignored. */
	visibleToEveryone?: boolean | null;
};

/** Empty response with a status code indicating success. */
export type ConductoroneC1ApiRequestcatalogV1RequestCatalogManagementServiceDeleteResponse =
	Record<string, ConductoroneJsonValue>;

/** The request catalog management service get response returns a request catalog view with the expanded items in the expanded array indicated by the expand mask in the request. */
export type ConductoroneC1ApiRequestcatalogV1RequestCatalogManagementServiceGetResponse =
	{
		/** List of serialized related objects. */
		expanded?: Array<{
			/** The type of the serialized message. */
			'@type'?: string | null;
		}> | null;
		requestCatalogView?: ConductoroneC1ApiRequestcatalogV1RequestCatalogView | null;
	};

/** The response message containing all requestable entitlement references in the catalog. */
export type ConductoroneC1ApiRequestcatalogV1RequestCatalogManagementServiceListAllEntitlementIdsPerCatalogResponse =
	{
		/** The complete list of app entitlement references in this catalog. */
		refs?: Array<ConductoroneC1ApiAppV1AppEntitlementRef> | null;
	};

/** The RequestCatalogManagementServiceListEntitlementsForAccessResponse message contains a list of results and a nextPageToken if applicable. */
export type ConductoroneC1ApiRequestcatalogV1RequestCatalogManagementServiceListEntitlementsForAccessResponse =
	{
		/** List of serialized related objects. */
		expanded?: Array<{
			/** The type of the serialized message. */
			'@type'?: string | null;
		}> | null;
		/** The list of results containing up to X results, where X is the page size defined in the request. */
		list?: Array<ConductoroneC1ApiAppV1AppEntitlementView> | null;
		/** The nextPageToken is shown for the next page if the number of results is larger than the max page size. The server returns one page of results and the nextPageToken until all results are retreived. To retrieve the next page, use the same request and append the cursor field accepted by the operation with the value of… */
		nextPageToken?: string | null;
	};

/** The RequestCatalogManagementServiceListEntitlementsPerCatalogResponse message contains a list of results and a nextPageToken if applicable. */
export type ConductoroneC1ApiRequestcatalogV1RequestCatalogManagementServiceListEntitlementsPerCatalogResponse =
	{
		/** List of serialized related objects. */
		expanded?: Array<{
			/** The type of the serialized message. */
			'@type'?: string | null;
		}> | null;
		/** The list of results containing up to X results, where X is the page size defined in the request. */
		list?: Array<ConductoroneC1ApiAppV1AppEntitlementView> | null;
		/** The nextPageToken is shown for the next page if the number of results is larger than the max page size. The server returns one page of results and the nextPageToken until all results are retreived. To retrieve the next page, use the same request and append the cursor field accepted by the operation with the value of… */
		nextPageToken?: string | null;
	};

/** The RequestCatalogManagementServiceListResponse message. */
export type ConductoroneC1ApiRequestcatalogV1RequestCatalogManagementServiceListResponse =
	{
		/** List of serialized related objects. */
		expanded?: Array<{
			/** The type of the serialized message. */
			'@type'?: string | null;
		}> | null;
		/** The list of request catalogs. */
		list?: Array<ConductoroneC1ApiRequestcatalogV1RequestCatalogView> | null;
		/** The nextPageToken is shown for the next page if the number of results is larger than the max page size. The server returns one page of results and the nextPageToken until all results are retreived. To retrieve the next page, use the same request and append the cursor field accepted by the operation with the value of… */
		nextPageToken?: string | null;
	};

/** A page of matching entitlements and a continuation token when more candidates remain. */
export type ConductoroneC1ApiRequestcatalogV1RequestCatalogSearchServiceSearchEntitlementsResponse =
	{
		/** List of serialized related objects. */
		expanded?: Array<{
			/** The type of the serialized message. */
			'@type'?: string | null;
		}> | null;
		/** The list of results containing up to X results, where X is the page size defined in the request. */
		list?: Array<ConductoroneC1ApiRequestcatalogV1AppEntitlementWithUserBindings> | null;
		/** Opaque token for the next page. Pass it as page_token with the same search filters, even if list is empty. An empty token means the search is exhausted. */
		nextPageToken?: string | null;
	};

/** The request catalog view contains the serialized request catalog and paths to objects referenced by the request catalog. */
export type ConductoroneC1ApiRequestcatalogV1RequestCatalogView = {
	/** JSONPATH expression indicating the location of the access entitlement objects, that the request catalog allows users to request, in the array. */
	accessEntitlementsPath?: string | null;
	/** JSONPATH expression indicating the location of the User object, that created the request catalog, in the array. */
	createdByUserPath?: string | null;
	/** Total number of the members of the catalog */
	memberCount?: string | null;
	requestCatalog?: ConductoroneC1ApiRequestcatalogV1RequestCatalog | null;
};

/** The FacetCategory indicates a grouping of facets by type. For example, facets "OnePassword" and "Okta" would group under an "Apps" category. This message contains a oneof named item. Only a single field of the following list may be set at a time: - value - range */
export type ConductoroneC1ApiSearchV1FacetCategory = {
	/** The display name of the category. */
	displayName?: string | null;
	/** An icon for the category. */
	iconUrl?: string | null;
	/** The param that is being set when checking a facet in this category. */
	param?: string | null;
	range?: ConductoroneC1ApiSearchV1FacetRangeItem | null;
	value?: ConductoroneC1ApiSearchV1FacetValueItem | null;
};

/** The FacetRange message. */
export type ConductoroneC1ApiSearchV1FacetRange = {
	/** The count of items in the range. */
	count?: string | null;
	/** The display name of the range. */
	displayName?: string | null;
	/** The starting value of the range. */
	from?: string | null;
	/** The icon of the range. */
	iconUrl?: string | null;
	/** The ending value of the range. */
	to?: string | null;
};

/** The FacetRangeItem message. */
export type ConductoroneC1ApiSearchV1FacetRangeItem = {
	/** An array of facet ranges. */
	ranges?: Array<ConductoroneC1ApiSearchV1FacetRange> | null;
};

/** A FacetValue message contains count and value of the facet entry. */
export type ConductoroneC1ApiSearchV1FacetValue = {
	/** The count of the values in this facet. */
	count?: string | null;
	/** The name of this facet. */
	displayName?: string | null;
	/** The icon for this facet. */
	iconUrl?: string | null;
	/** The value of this facet. */
	value?: string | null;
};

/** The FacetValueItem message. */
export type ConductoroneC1ApiSearchV1FacetValueItem = {
	/** An array of facet values. */
	values?: Array<ConductoroneC1ApiSearchV1FacetValue> | null;
};

/** Indicates one value of a facet. */
export type ConductoroneC1ApiSearchV1Facets = {
	/** The count of items in this facet. */
	count?: string | null;
	/** The facet being referenced. */
	facets?: Array<ConductoroneC1ApiSearchV1FacetCategory> | null;
};

/** The SystemLogServiceListEventsResponse message. */
export type ConductoroneC1ApiSystemlogV1SystemLogServiceListEventsResponse = {
	/** List contains an array of JSON OCSF events. */
	list?: Array<Record<string, ConductoroneJsonValue>> | null;
	/** Send this value as pageToken to continue the current traversal. An empty value means there are no more pages in the traversal. */
	nextPageToken?: string | null;
	/** An opaque position to save after processing this response and send as pageToken on the next poll, including after an empty page. Unlike next_page_token, it does not indicate more results in the current traversal. This field may be absent when checkpoint polling is not available. */
	pollingCheckpoint?: string | null;
};

/** A component of the profile's definition. This message contains a oneof named detail. Only a single field of the following list may be set at a time: - composition - membershipCriteria */
export type ConductoroneC1ApiTaskV1AccessProfileComponentReviewSubject = {
	composition?: ConductoroneC1ApiTaskV1AccessProfileCompositionReviewItem | null;
	membershipCriteria?: ConductoroneC1ApiTaskV1AccessProfileMembershipCriteriaReviewItem | null;
	profile?: ConductoroneC1ApiTaskV1AccessProfileRef | null;
};

/** One component of an access profile's definition that an action task changes. This message contains a oneof named component. Only a single field of the following list may be set at a time: - compositionEntitlement - membershipRule - membershipEntitlement */
export type ConductoroneC1ApiTaskV1AccessProfileComponentTarget = {
	accessProfile?: ConductoroneC1ApiTaskV1AccessProfileRef | null;
	compositionEntitlement?: ConductoroneC1ApiAppV1AppEntitlementRef | null;
	membershipEntitlement?: ConductoroneC1ApiAppV1AppEntitlementRef | null;
	membershipRule?: ConductoroneC1ApiTaskV1AccessProfileMembershipRule | null;
};

/** The AccessProfileCompositionReviewItem message. This message contains a oneof named component. Only a single field of the following list may be set at a time: - entitlement */
export type ConductoroneC1ApiTaskV1AccessProfileCompositionReviewItem = {
	entitlement?: ConductoroneC1ApiAppV1AppEntitlementRef | null;
};

/** The AccessProfileMembershipCriteriaReviewItem message. This message contains a oneof named criterion. Only a single field of the following list may be set at a time: - membershipCel - membershipEntitlement */
export type ConductoroneC1ApiTaskV1AccessProfileMembershipCriteriaReviewItem = {
	/** The whole expression under review, without evaluation. This field is part of the `criterion` oneof. See the documentation for `c1.api.task.v1.AccessProfileMembershipCriteriaReviewItem` for more details. */
	membershipCel?: string | null;
	membershipEntitlement?: ConductoroneC1ApiAppV1AppEntitlementRef | null;
};

/** The AccessProfileMembershipRule message. */
export type ConductoroneC1ApiTaskV1AccessProfileMembershipRule = {
	/** The expression as of task creation; may be empty. */
	cel?: string | null;
};

/** References an access profile (request catalog) by ID. */
export type ConductoroneC1ApiTaskV1AccessProfileRef = {
	/** The id field. */
	id?: string | null;
};

/** ActionInstance is the API mirror of the internal immutable snapshot of an Action captured on a TaskTypeAction at ticket-creation time. This message contains a oneof named target_ref. Only a single field of the following list may be set at a time: - batonResourceActionRef - connectorActionRef */
export type ConductoroneC1ApiTaskV1ActionInstance = {
	batonResourceActionRef?: ConductoroneC1ApiTaskV1BatonResourceActionRef | null;
	connectorActionRef?: ConductoroneC1ApiTaskV1ConnectorActionRef | null;
	/** Display label at ticket-creation time. Same value as TaskTypeAction.display_name; repeated here so clients that walk the instance see a self-contained view. */
	displayName?: string | null;
	/** Instructions for completing the action manually, captured at ticket-creation time. */
	requestInstructions?: string | null;
};

/** BatonResourceActionRef describes dispatch to a connector resource-create action (for example, a group template that creates a group in the connected application). */
export type ConductoroneC1ApiTaskV1BatonResourceActionRef = {
	/** The app the resource is created in. */
	appId?: string | null;
	/** The connector-defined display name of the resource-create action. */
	batonActionDisplayName?: string | null;
	/** The connector-defined name of the resource-create action. */
	batonActionName?: string | null;
	/** The connector that executes the resource-create action. */
	connectorId?: string | null;
	/** The type of resource the action creates (for example, "group"). */
	resourceTypeId?: string | null;
};

/** ConnectorActionRef describes dispatch through a connector's built-in GrantManagerService Grant / Revoke RPC — i.e. the default connector operation, used for synthesized tickets like scope-role requests. */
export type ConductoroneC1ApiTaskV1ConnectorActionRef = {
	/** The app whose connector handles the operation. */
	appId?: string | null;
	/** The connector that will execute the Grant / Revoke. */
	connectorId?: string | null;
	/** Which connector RPC this dispatches to. */
	operation?: string | null;
};

/** CredentialIssueTarget describes one approved credential request: who receives the credential, the terms asked for, and the offering it came from. */
export type ConductoroneC1ApiTaskV1CredentialIssueTarget = {
	duration?: string | null;
	fixedArgs?: Record<string, ConductoroneJsonValue> | null;
	/** The app user tying the recipient to the connector identity. */
	identityAppUserId?: string | null;
	/** The connector-side identity the credential is minted against. */
	identityResourceId?: string | null;
	/** The user who receives the credential and may open its delivery vault. */
	identityUserId?: string | null;
	/** The offering the requester selected. */
	offeringId?: string | null;
	/** The Access Profile that published it. */
	requestCatalogId?: string | null;
	/** Provider permissions approved for this credential. */
	scopes?: Array<string> | null;
};

/** Access held by an account or resource principal. This message contains a oneof named principal. Only a single field of the following list may be set at a time: - appUser - resource */
export type ConductoroneC1ApiTaskV1EntitlementAccessReviewSubject = {
	appUser?: ConductoroneC1ApiAppV1AppUserRef | null;
	entitlement?: ConductoroneC1ApiAppV1AppEntitlementRef | null;
	resource?: ConductoroneC1ApiAppV1AppResourceRef | null;
};

/** A reference to an external source. This value is unused currently, but may be brought back. */
export type ConductoroneC1ApiTaskV1ExternalRef = {
	/** The source of the external reference. */
	externalRefSource?: string | null;
	/** The name of the external reference. */
	name?: string | null;
	/** The URL to the external reference. */
	url?: string | null;
};

/** The finding an inert TYPE_MANUAL action ticket remediates. */
export type ConductoroneC1ApiTaskV1FindingTarget = {
	/** Reference to the source finding. */
	findingId?: string | null;
	/** The finding type discriminator. */
	findingType?: string | null;
};

/** The GatedToolCallTarget message. */
export type ConductoroneC1ApiTaskV1GatedToolCallTarget = {
	/** The appEntitlementId field. */
	appEntitlementId?: string | null;
	/** The appId field. */
	appId?: string | null;
	/** The callerKind field. */
	callerKind?: string | null;
	/** The connectorId field. */
	connectorId?: string | null;
	/** The gateId field. */
	gateId?: string | null;
	/** The inputSizeBytes field. */
	inputSizeBytes?: number | null;
	/** The toolError field. */
	toolError?: string | null;
	/** The toolId field. */
	toolId?: string | null;
	toolInput?: Record<string, ConductoroneJsonValue> | null;
	/** The toolKind field. */
	toolKind?: string | null;
	/** The toolName field. */
	toolName?: string | null;
	toolOutput?:
		| (
				| string
				| number
				| Record<string, ConductoroneJsonValue>
				| Array<ConductoroneJsonValue>
				| boolean
		  )
		| null;
};

/** The explicitly stored item under review. Legacy tasks may have no subject. This message contains a oneof named kind. Only a single field of the following list may be set at a time: - entitlementAccess - profileComponent */
export type ConductoroneC1ApiTaskV1ReviewSubject = {
	entitlementAccess?: ConductoroneC1ApiTaskV1EntitlementAccessReviewSubject | null;
	profileComponent?: ConductoroneC1ApiTaskV1AccessProfileComponentReviewSubject | null;
};

/** Scope-role variant of TaskTypeAction.target_object. The UI uses the embedded identifiers to build links and title strings without a separate Action fetch. */
export type ConductoroneC1ApiTaskV1ScopeRole = {
	/** The IaaS/sparse-ACL app the (scope, role) pair lives on. */
	appId?: string | null;
	/** The appUserId field. */
	appUserId?: string | null;
	grantDuration?: string | null;
	/** The roleResourceId field. */
	roleResourceId?: string | null;
	/** The roleResourceTypeId field. */
	roleResourceTypeId?: string | null;
	/** The scopeResourceId field. */
	scopeResourceId?: string | null;
	/** The scopeResourceTypeId field. */
	scopeResourceTypeId?: string | null;
};

/** A fully-fleged task object. Includes its policy, references to external apps, its type, its processing history, and more. */
export type ConductoroneC1ApiTaskV1Task = {
	/** The actions that can be performed on the task by the current user. */
	actions?: Array<string> | null;
	/** The ID of the analysis object associated with this task created by an analysis workflow if the analysis feature is enabled for your tenant. */
	analysisId?: string | null;
	/** An array of `google.protobuf.Any` annotations with various base64-encoded data. */
	annotations?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
	/** An array of IDs belonging to Identity Users that have approved or denied any step in this task. */
	approverIds?: Array<string> | null;
	/** The count of comments. */
	commentCount?: number | null;
	createdAt?: string | null;
	/** The ID of the user that is the creator of this task. This may not always match the userId field. */
	createdByUserId?: string | null;
	data?: Record<string, ConductoroneJsonValue> | null;
	deletedAt?: string | null;
	/** The description of the task. This is also known as justification. */
	description?: string | null;
	/** The display name of the task. */
	displayName?: string | null;
	/** A field indicating whether this task was created using an emergency access flow, or escalated to emergency access. On task creation, it will also use the app entitlement's emergency policy when possible. */
	emergencyAccess?: boolean | null;
	/** An array of external references to the task. Historically that has been items like Jira task IDs. This is currently unused, but may come back in the future for integrations. */
	externalRefs?: Array<ConductoroneC1ApiTaskV1ExternalRef> | null;
	form?: ConductoroneC1ApiFormV1Form | null;
	/** The ID of the task. */
	id?: string | null;
	/** The insightIds field. */
	insightIds?: Array<string> | null;
	/** A human-usable numeric ID of a task which can be included in place of the fully qualified task id in path parmeters (but not search queries). */
	numericId?: string | null;
	/** The origin field. */
	origin?: string | null;
	policy?: ConductoroneC1ApiPolicyV1PolicyInstance | null;
	/** The policy generation id refers to the current policy's generation ID. This is changed when the policy is changed on a task. */
	policyGenerationId?: string | null;
	/** The processing state of a task as defined by the `processing_enum` */
	processing?: string | null;
	/** The recommendation field. */
	recommendation?: string | null;
	/** Ancestor entitlements that will also be revoked when this revoke task is approved. Populated at ticket creation time for inherited grant revocations. */
	revocationTargets?: Array<ConductoroneC1ApiTaskV1TaskRevocationTarget> | null;
	/** The current state of the task as defined by the `state_enum` */
	state?: string | null;
	/** An array of IDs belonging to Identity Users that are allowed to review this step in a task. */
	stepApproverIds?: Array<string> | null;
	type?: ConductoroneC1ApiTaskV1TaskType | null;
	updatedAt?: string | null;
	/** The ID of the user that is the target of this task. This may be empty if we're targeting a specific app user that has no known identity user. */
	userId?: string | null;
};

/** Represents a single action that was performed on a task. */
export type ConductoroneC1ApiTaskV1TaskAction = {
	/** The type of action that was performed. */
	actionType?: string | null;
	/** The ID of the bulk action this action belongs to, if it was part of a bulk operation. */
	bulkActionId?: string | null;
	createdAt?: string | null;
	deletedAt?: string | null;
	/** The unique ID of this action. */
	id?: string | null;
	/** The ID of the policy step this action was performed on. */
	policyStepId?: string | null;
	updatedAt?: string | null;
	/** The ID of the user who performed the action. */
	userId?: string | null;
};

/** The TaskActionSource message indicates what created an action task. This message contains a oneof named origin. Only a single field of the following list may be set at a time: - review */
export type ConductoroneC1ApiTaskV1TaskActionSource = {
	review?: ConductoroneC1ApiTaskV1TaskActionSourceReview | null;
};

/** The TaskActionSourceReview message tracks which access review decision created the action task. */
export type ConductoroneC1ApiTaskV1TaskActionSourceReview = {
	/** The ID of the access review associated with the action task. */
	accessReviewId?: string | null;
	/** The ID of the certify ticket that was denied and created this action task. */
	certTicketId?: string | null;
};

/** Why an open task cannot progress without intervention. */
export type ConductoroneC1ApiTaskV1TaskAttention = {
	attentionAt?: string | null;
	/** Why the task cannot progress. */
	cause?: string | null;
};

/** The TaskAuditAccessRequestOutcome message. */
export type ConductoroneC1ApiTaskV1TaskAuditAccessRequestOutcome = {
	/** The outcome field. */
	outcome?: string | null;
};

/** TaskAuditAccountDeleted records an account deletion reported by a connector while completing a revoke action. */
export type ConductoroneC1ApiTaskV1TaskAuditAccountDeleted = {
	/** The appId field. */
	appId?: string | null;
	/** The appUserId field. */
	appUserId?: string | null;
	/** The connectorResourceId field. */
	connectorResourceId?: string | null;
	/** The displayName field. */
	displayName?: string | null;
	/** The email field. */
	email?: string | null;
	/** The username field. */
	username?: string | null;
};

/** The TaskAuditAccountLifecycleActionCreated message. */
export type ConductoroneC1ApiTaskV1TaskAuditAccountLifecycleActionCreated = {
	/** The batonActionDisplayName field. */
	batonActionDisplayName?: string | null;
	/** The batonActionInvocationId field. */
	batonActionInvocationId?: string | null;
	/** The batonActionName field. */
	batonActionName?: string | null;
	/** The batonAppId field. */
	batonAppId?: string | null;
	/** The batonConnectorId field. */
	batonConnectorId?: string | null;
};

/** The TaskAuditAccountLifecycleActionFailed message. */
export type ConductoroneC1ApiTaskV1TaskAuditAccountLifecycleActionFailed = {
	/** The batonActionDisplayName field. */
	batonActionDisplayName?: string | null;
	/** The batonActionInvocationId field. */
	batonActionInvocationId?: string | null;
	/** The batonActionName field. */
	batonActionName?: string | null;
	/** The batonAppId field. */
	batonAppId?: string | null;
	/** The batonConnectorId field. */
	batonConnectorId?: string | null;
	/** The error field. */
	error?: string | null;
};

/** The TaskAuditActionInstanceCreated message. */
export type ConductoroneC1ApiTaskV1TaskAuditActionInstanceCreated = {
	instance?: ConductoroneC1ApiPolicyV1ActionInstance | null;
};

/** The TaskAuditActionInstanceFailed message. */
export type ConductoroneC1ApiTaskV1TaskAuditActionInstanceFailed = {
	instance?: ConductoroneC1ApiPolicyV1ActionInstance | null;
};

/** The TaskAuditActionInstanceSucceeded message. */
export type ConductoroneC1ApiTaskV1TaskAuditActionInstanceSucceeded = {
	instance?: ConductoroneC1ApiPolicyV1ActionInstance | null;
};

/** The TaskAuditActionOutcome message. */
export type ConductoroneC1ApiTaskV1TaskAuditActionOutcome = {
	/** The outcome field. */
	outcome?: string | null;
};

/** The TaskAuditActionSubmitted message. */
export type ConductoroneC1ApiTaskV1TaskAuditActionSubmitted = {
	action?: ConductoroneC1ApiTaskV1TaskAction | null;
};

/** The TaskAuditApprovalAutoAcceptedByPolicy message. */
export type ConductoroneC1ApiTaskV1TaskAuditApprovalAutoAcceptedByPolicy =
	Record<string, ConductoroneJsonValue>;

/** The TaskAuditApprovalAutoRejectedByPolicy message. */
export type ConductoroneC1ApiTaskV1TaskAuditApprovalAutoRejectedByPolicy =
	Record<string, ConductoroneJsonValue>;

/** The TaskAuditApprovalHappenedAutomatically message. */
export type ConductoroneC1ApiTaskV1TaskAuditApprovalHappenedAutomatically =
	Record<string, ConductoroneJsonValue>;

/** The TaskAuditApprovalInstanceChange message. */
export type ConductoroneC1ApiTaskV1TaskAuditApprovalInstanceChange = {
	instance?: ConductoroneC1ApiPolicyV1ApprovalInstance | null;
};

/** TaskAuditAutomationTriggered attributes a system-created task to the automation execution that created it. */
export type ConductoroneC1ApiTaskV1TaskAuditAutomationTriggered = {
	/** The specific execution of the automation that created the task. */
	automationExecutionId?: string | null;
	/** The automation that created the task. */
	automationId?: string | null;
	/** The automation's display name as of task creation, so the event stays readable after the automation is renamed or deleted. */
	automationName?: string | null;
};

/** The TaskAuditBulkActionError message. */
export type ConductoroneC1ApiTaskV1TaskAuditBulkActionError = {
	/** The error field. */
	error?: string | null;
};

/** The TaskAuditCertifyOutcome message. */
export type ConductoroneC1ApiTaskV1TaskAuditCertifyOutcome = {
	/** The outcome field. */
	outcome?: string | null;
};

/** The TaskAuditComment message. */
export type ConductoroneC1ApiTaskV1TaskAuditComment = {
	/** The comment field. */
	comment?: string | null;
	updatedAt?: string | null;
	/** The updatedBy field. */
	updatedBy?: string | null;
};

/** The TaskAuditConditionalPolicyExecutionResult message. */
export type ConductoroneC1ApiTaskV1TaskAuditConditionalPolicyExecutionResult = {
	/** The depth of this policy in the chain (0 = root, 1 = first hop, etc.). */
	chainDepth?: number | null;
	/** The condition field. */
	condition?: string | null;
	/** The conditionMatched field. */
	conditionMatched?: boolean | null;
	/** The defaultCondition field. */
	defaultCondition?: boolean | null;
	/** The error field. */
	error?: string | null;
	/** When this rule's outcome is a reference to another Policy, the ID of that referenced policy. Empty when the outcome is an inline policy_key. */
	outcomePolicyId?: string | null;
	/** The policy in which this rule was evaluated. Empty for results recorded before chained policy references existed; populated for every result emitted by recursive evaluation. */
	policyId?: string | null;
	/** The policyKey field. */
	policyKey?: string | null;
};

/** The TaskAuditConnectorActionResult message. This message contains a oneof named result. Only a single field of the following list may be set at a time: - success - error - cancelled - pending */
export type ConductoroneC1ApiTaskV1TaskAuditConnectorActionResult = {
	/** The appEntitlementId field. */
	appEntitlementId?: string | null;
	/** The appId field. */
	appId?: string | null;
	cancelled?: ConductoroneC1ApiAppV1TaskAuditCancelledResult | null;
	/** The connectorActionId field. */
	connectorActionId?: string | null;
	/** The connectorId field. */
	connectorId?: string | null;
	error?: ConductoroneC1ApiAppV1TaskAuditErrorResult | null;
	pending?: ConductoroneC1ApiAppV1TaskAuditPendingResult | null;
	success?: ConductoroneC1ApiAppV1TaskAuditSuccessResult | null;
};

/** TaskAuditCreatedReplacementExtensionGrantTask is used when a replacement extension grant task is created (e.g. when an extension grant task is cancelled due to app user deletion). */
export type ConductoroneC1ApiTaskV1TaskAuditCreatedReplacementExtensionGrantTask =
	{
		/** The ID of the newly created replacement task */
		newTaskId?: string | null;
		/** The numeric ID of the newly created replacement task (for display) */
		newTaskNumericId?: string | null;
	};

/** The TaskAuditEscalateToEmergencyAccess message. */
export type ConductoroneC1ApiTaskV1TaskAuditEscalateToEmergencyAccess = {
	/** The oldPolicyId field. */
	oldPolicyId?: string | null;
	/** The oldPolicyStepId field. */
	oldPolicyStepId?: string | null;
};

/** The TaskAuditExpressionPolicyStepError message. */
export type ConductoroneC1ApiTaskV1TaskAuditExpressionPolicyStepError = {
	/** The error field. */
	error?: string | null;
};

/** The TaskAuditExternalTicketCreated message. */
export type ConductoroneC1ApiTaskV1TaskAuditExternalTicketCreated = {
	/** The appId field. */
	appId?: string | null;
	/** The connectorId field. */
	connectorId?: string | null;
	/** The externalTicketId field. */
	externalTicketId?: string | null;
	/** The externalTicketProvisionerConfigId field. */
	externalTicketProvisionerConfigId?: string | null;
	/** The externalTicketProvisionerConfigName field. */
	externalTicketProvisionerConfigName?: string | null;
	/** The externalTicketUrl field. */
	externalTicketUrl?: string | null;
};

/** The TaskAuditExternalTicketError message. */
export type ConductoroneC1ApiTaskV1TaskAuditExternalTicketError = {
	/** The errorMessage field. */
	errorMessage?: string | null;
};

/** The TaskAuditExternalTicketProvisionStepResolved message. */
export type ConductoroneC1ApiTaskV1TaskAuditExternalTicketProvisionStepResolved =
	{
		/** The appId field. */
		appId?: string | null;
		/** The connectorId field. */
		connectorId?: string | null;
		/** The externalTicketId field. */
		externalTicketId?: string | null;
		/** The externalTicketProvisionerConfigId field. */
		externalTicketProvisionerConfigId?: string | null;
		/** The externalTicketUrl field. */
		externalTicketUrl?: string | null;
	};

/** The TaskAuditExternalTicketTriggered message. */
export type ConductoroneC1ApiTaskV1TaskAuditExternalTicketTriggered = {
	/** The appId field. */
	appId?: string | null;
	/** The connectorId field. */
	connectorId?: string | null;
	/** The externalTicketId field. */
	externalTicketId?: string | null;
	/** The externalTicketProvisionerConfigId field. */
	externalTicketProvisionerConfigId?: string | null;
	/** The externalTicketProvisionerConfigName field. */
	externalTicketProvisionerConfigName?: string | null;
};

/** The TaskAuditFinishedConnectorActions message. */
export type ConductoroneC1ApiTaskV1TaskAuditFinishedConnectorActions = {
	/** The policyStepId field. */
	policyStepId?: string | null;
};

/** The TaskAuditFormInstanceChange message. */
export type ConductoroneC1ApiTaskV1TaskAuditFormInstanceChange = {
	/** The isValid field. */
	isValid?: boolean | null;
};

/** The TaskAuditGrantDurationUpdated message. */
export type ConductoroneC1ApiTaskV1TaskAuditGrantDurationUpdated = {
	duration?: string | null;
};

/** The TaskAuditGrantOutcome message. */
export type ConductoroneC1ApiTaskV1TaskAuditGrantOutcome = {
	/** The outcome field. */
	outcome?: string | null;
};

/** The TaskAuditHardReset message. */
export type ConductoroneC1ApiTaskV1TaskAuditHardReset = {
	/** The oldPolicyStepId field. */
	oldPolicyStepId?: string | null;
};

/** The TaskAuditListResponse message. */
export type ConductoroneC1ApiTaskV1TaskAuditListResponse = {
	/** The list of audit events for the task. */
	list?: Array<ConductoroneC1ApiTaskV1TaskAuditView> | null;
	/** A pagination token to retrieve the next page of results. */
	nextPageToken?: string | null;
	/** The total number of audit events the list returns for this request: comment events when comments_only is true, non-comment events when exclude_comments is true, all events otherwise. This is an upper bound: a small number of internal-only events (e.g. connector-action results with no pending… */
	totalCount?: string | null;
};

/** The TaskAuditMetaData message. */
export type ConductoroneC1ApiTaskV1TaskAuditMetaData = {
	user?: ConductoroneC1ApiUserV1User | null;
};

/** The TaskAuditNewTask message. */
export type ConductoroneC1ApiTaskV1TaskAuditNewTask = Record<
	string,
	ConductoroneJsonValue
>;

/** TaskAuditNewTaskCreatedFrom is used when a task is created from another task (e.g. when a replacement extension grant task is created after the original is cancelled). This is set on the NEW task to indicate its origin. */
export type ConductoroneC1ApiTaskV1TaskAuditNewTaskCreatedFrom = {
	/** The originalTaskId field. */
	originalTaskId?: string | null;
	/** The originalTaskNumericId field. */
	originalTaskNumericId?: string | null;
	/** The task type of the original task (e.g. "grant", "revoke", "certify"). */
	originalTaskType?: string | null;
};

/** The TaskAuditPolicyApprovalReassigned message. */
export type ConductoroneC1ApiTaskV1TaskAuditPolicyApprovalReassigned = {
	/** The newPolicyStepId field. */
	newPolicyStepId?: string | null;
	/** The newUsers field. */
	newUsers?: Array<string> | null;
	/** The oldPolicyStepId field. */
	oldPolicyStepId?: string | null;
	/** The users field. */
	users?: Array<ConductoroneC1ApiUserV1User> | null;
};

/** The TaskAuditPolicyChanged message. */
export type ConductoroneC1ApiTaskV1TaskAuditPolicyChanged = {
	/** The newPolicyId field. */
	newPolicyId?: string | null;
	/** The oldPolicyId field. */
	oldPolicyId?: string | null;
};

/** The TaskAuditPolicyEvaluationStep message. */
export type ConductoroneC1ApiTaskV1TaskAuditPolicyEvaluationStep = {
	/** The stepComment field. */
	stepComment?: string | null;
};

/** The TaskAuditPolicyProvisionCancelled message. */
export type ConductoroneC1ApiTaskV1TaskAuditPolicyProvisionCancelled = {
	/** The cancelReason field. */
	cancelReason?: string | null;
};

/** The TaskAuditPolicyProvisionError message. */
export type ConductoroneC1ApiTaskV1TaskAuditPolicyProvisionError = {
	/** Optional comment supplied by the provisioning callback. */
	comment?: string | null;
	/** The error field. */
	error?: string | null;
};

/** The TaskAuditPolicyProvisionReassigned message. */
export type ConductoroneC1ApiTaskV1TaskAuditPolicyProvisionReassigned = {
	/** The newPolicyStepId field. */
	newPolicyStepId?: string | null;
	/** The newUsers field. */
	newUsers?: Array<string> | null;
	/** The oldPolicyStepId field. */
	oldPolicyStepId?: string | null;
	/** The users field. */
	users?: Array<ConductoroneC1ApiUserV1User> | null;
};

/** The TaskAuditProvisionEntitlementMergeCompleted message. */
export type ConductoroneC1ApiTaskV1TaskAuditProvisionEntitlementMergeCompleted =
	{
		/** The appEntitlementId field. */
		appEntitlementId?: string | null;
		/** The appId field. */
		appId?: string | null;
	};

/** The TaskAuditProvisionEntitlementMergeTimedOut message. */
export type ConductoroneC1ApiTaskV1TaskAuditProvisionEntitlementMergeTimedOut =
	{
		/** The appEntitlementId field. */
		appEntitlementId?: string | null;
		/** The appId field. */
		appId?: string | null;
	};

/** The TaskAuditProvisionWaitingForEntitlementMerge message. */
export type ConductoroneC1ApiTaskV1TaskAuditProvisionWaitingForEntitlementMerge =
	{
		/** The appEntitlementId field. */
		appEntitlementId?: string | null;
		/** The appId field. */
		appId?: string | null;
		fallbackAt?: string | null;
	};

/** The TaskAuditReassignedToDelegate message. */
export type ConductoroneC1ApiTaskV1TaskAuditReassignedToDelegate = {
	delegatedAssigneeUser?: ConductoroneC1ApiUserV1User | null;
	/** The delegatedAssigneeUserId field. */
	delegatedAssigneeUserId?: string | null;
	originalAssigneeUser?: ConductoroneC1ApiUserV1User | null;
	/** The originalAssigneeUserId field. */
	originalAssigneeUserId?: string | null;
};

/** TaskAuditReassignmentFallbackToAdmin is used when no eligible reviewers are found from the policy configuration and the task falls back to system administrators without creating a new policy step. This prevents reassignment loops. */
export type ConductoroneC1ApiTaskV1TaskAuditReassignmentFallbackToAdmin = {
	/** The IDs of the system administrator users that the task is being assigned to */
	adminUserIds?: Array<string> | null;
	/** The system administrator users (populated for display) */
	adminUsers?: Array<ConductoroneC1ApiUserV1User> | null;
};

/** The TaskAuditReassignmentListError message. */
export type ConductoroneC1ApiTaskV1TaskAuditReassignmentListError = {
	/** The errorMessage field. */
	errorMessage?: string | null;
};

/** TaskAuditRequestDefaultsApplied records which tier of the request-settings precedence chain supplied the defaults for a grant request. The rule ID, not its name, is stored; consumers resolve the current display name via (app_id, routing_rule_id). */
export type ConductoroneC1ApiTaskV1TaskAuditRequestDefaultsApplied = {
	/** The appId field. */
	appId?: string | null;
	/** The routingRuleId field. */
	routingRuleId?: string | null;
	/** The source field. */
	source?: string | null;
};

/** The TaskAuditRestart message. */
export type ConductoroneC1ApiTaskV1TaskAuditRestart = {
	/** The oldPolicyStepId field. */
	oldPolicyStepId?: string | null;
};

/** The TaskAuditRevokeOutcome message. */
export type ConductoroneC1ApiTaskV1TaskAuditRevokeOutcome = {
	/** The outcome field. */
	outcome?: string | null;
};

/** The TaskAuditSLAEscalation message. */
export type ConductoroneC1ApiTaskV1TaskAuditSLAEscalation = {
	/** The message field. */
	message?: string | null;
};

/** The TaskAuditStartedConnectorActions message. */
export type ConductoroneC1ApiTaskV1TaskAuditStartedConnectorActions = {
	/** The policyStepId field. */
	policyStepId?: string | null;
};

/** The TaskAuditStateChange message. */
export type ConductoroneC1ApiTaskV1TaskAuditStateChange = {
	/** The previousState field. */
	previousState?: string | null;
};

/** The TaskAuditStepSkipped message. */
export type ConductoroneC1ApiTaskV1TaskAuditStepSkipped = {
	/** The skippedBy field. */
	skippedBy?: string | null;
};

/** The TaskAuditStepUpApproval message. */
export type ConductoroneC1ApiTaskV1TaskAuditStepUpApproval = {
	/** The stepUpTransactionId field. */
	stepUpTransactionId?: string | null;
};

/** The TaskAuditView message. This message contains a oneof named typ. Only a single field of the following list may be set at a time: - comment - stateChange - approvalInstanceChange - connectorActionsStart - connectorActionsEnd - actionResult - taskCreated - certifyOutcome - actionSubmitted -… */
export type ConductoroneC1ApiTaskV1TaskAuditView = {
	accessRequestOutcome?: ConductoroneC1ApiTaskV1TaskAuditAccessRequestOutcome | null;
	accountDeleted?: ConductoroneC1ApiTaskV1TaskAuditAccountDeleted | null;
	accountLifecycleActionCreated?: ConductoroneC1ApiTaskV1TaskAuditAccountLifecycleActionCreated | null;
	accountLifecycleActionFailed?: ConductoroneC1ApiTaskV1TaskAuditAccountLifecycleActionFailed | null;
	actionInstanceCreated?: ConductoroneC1ApiTaskV1TaskAuditActionInstanceCreated | null;
	actionInstanceFailed?: ConductoroneC1ApiTaskV1TaskAuditActionInstanceFailed | null;
	actionInstanceSucceeded?: ConductoroneC1ApiTaskV1TaskAuditActionInstanceSucceeded | null;
	actionOutcome?: ConductoroneC1ApiTaskV1TaskAuditActionOutcome | null;
	actionResult?: ConductoroneC1ApiTaskV1TaskAuditConnectorActionResult | null;
	actionSubmitted?: ConductoroneC1ApiTaskV1TaskAuditActionSubmitted | null;
	approvalAutoAcceptedByPolicy?: ConductoroneC1ApiTaskV1TaskAuditApprovalAutoAcceptedByPolicy | null;
	approvalAutoRejectedByPolicy?: ConductoroneC1ApiTaskV1TaskAuditApprovalAutoRejectedByPolicy | null;
	approvalInstanceChange?: ConductoroneC1ApiTaskV1TaskAuditApprovalInstanceChange | null;
	approvalReassigned?: ConductoroneC1ApiTaskV1TaskAuditPolicyApprovalReassigned | null;
	approvedAutomatically?: ConductoroneC1ApiTaskV1TaskAuditApprovalHappenedAutomatically | null;
	automationTriggered?: ConductoroneC1ApiTaskV1TaskAuditAutomationTriggered | null;
	bulkActionError?: ConductoroneC1ApiTaskV1TaskAuditBulkActionError | null;
	certifyOutcome?: ConductoroneC1ApiTaskV1TaskAuditCertifyOutcome | null;
	comment?: ConductoroneC1ApiTaskV1TaskAuditComment | null;
	conditionalPolicyExecutionResult?: ConductoroneC1ApiTaskV1TaskAuditConditionalPolicyExecutionResult | null;
	connectorActionsEnd?: ConductoroneC1ApiTaskV1TaskAuditFinishedConnectorActions | null;
	connectorActionsStart?: ConductoroneC1ApiTaskV1TaskAuditStartedConnectorActions | null;
	created?: string | null;
	createdReplacementExtensionGrantTask?: ConductoroneC1ApiTaskV1TaskAuditCreatedReplacementExtensionGrantTask | null;
	/** The currentState field. */
	currentState?: string | null;
	/** The eventType field. */
	eventType?: string | null;
	expressionPolicyStepError?: ConductoroneC1ApiTaskV1TaskAuditExpressionPolicyStepError | null;
	externalTicketCreated?: ConductoroneC1ApiTaskV1TaskAuditExternalTicketCreated | null;
	externalTicketError?: ConductoroneC1ApiTaskV1TaskAuditExternalTicketError | null;
	externalTicketProvisionStepResolved?: ConductoroneC1ApiTaskV1TaskAuditExternalTicketProvisionStepResolved | null;
	externalTicketTriggered?: ConductoroneC1ApiTaskV1TaskAuditExternalTicketTriggered | null;
	formInstanceChange?: ConductoroneC1ApiTaskV1TaskAuditFormInstanceChange | null;
	grantDurationUpdated?: ConductoroneC1ApiTaskV1TaskAuditGrantDurationUpdated | null;
	grantOutcome?: ConductoroneC1ApiTaskV1TaskAuditGrantOutcome | null;
	hardReset?: ConductoroneC1ApiTaskV1TaskAuditHardReset | null;
	/** The id field. */
	id?: string | null;
	metadata?: ConductoroneC1ApiTaskV1TaskAuditMetaData | null;
	policyChanged?: ConductoroneC1ApiTaskV1TaskAuditPolicyChanged | null;
	policyEvaluationStep?: ConductoroneC1ApiTaskV1TaskAuditPolicyEvaluationStep | null;
	provisionCancelled?: ConductoroneC1ApiTaskV1TaskAuditPolicyProvisionCancelled | null;
	provisionEntitlementMergeCompleted?: ConductoroneC1ApiTaskV1TaskAuditProvisionEntitlementMergeCompleted | null;
	provisionEntitlementMergeTimedOut?: ConductoroneC1ApiTaskV1TaskAuditProvisionEntitlementMergeTimedOut | null;
	provisionError?: ConductoroneC1ApiTaskV1TaskAuditPolicyProvisionError | null;
	provisionReassigned?: ConductoroneC1ApiTaskV1TaskAuditPolicyProvisionReassigned | null;
	provisionWaitingForEntitlementMerge?: ConductoroneC1ApiTaskV1TaskAuditProvisionWaitingForEntitlementMerge | null;
	reassignedToDelegate?: ConductoroneC1ApiTaskV1TaskAuditReassignedToDelegate | null;
	reassignmentFallbackToAdmin?: ConductoroneC1ApiTaskV1TaskAuditReassignmentFallbackToAdmin | null;
	reassignmentListError?: ConductoroneC1ApiTaskV1TaskAuditReassignmentListError | null;
	requestDefaultsApplied?: ConductoroneC1ApiTaskV1TaskAuditRequestDefaultsApplied | null;
	revokeOutcome?: ConductoroneC1ApiTaskV1TaskAuditRevokeOutcome | null;
	slaEscalation?: ConductoroneC1ApiTaskV1TaskAuditSLAEscalation | null;
	/** The source field. */
	source?: string | null;
	stateChange?: ConductoroneC1ApiTaskV1TaskAuditStateChange | null;
	stepSkipped?: ConductoroneC1ApiTaskV1TaskAuditStepSkipped | null;
	stepUpApproval?: ConductoroneC1ApiTaskV1TaskAuditStepUpApproval | null;
	taskCreated?: ConductoroneC1ApiTaskV1TaskAuditNewTask | null;
	taskCreatedFrom?: ConductoroneC1ApiTaskV1TaskAuditNewTaskCreatedFrom | null;
	taskEscalated?: ConductoroneC1ApiTaskV1TaskAuditEscalateToEmergencyAccess | null;
	taskRestarted?: ConductoroneC1ApiTaskV1TaskAuditRestart | null;
	/** The ticketId field. */
	ticketId?: string | null;
	/** The userId field. */
	userId?: string | null;
	waitStepAnalysisSuccess?: ConductoroneC1ApiTaskV1TaskAuditWaitForAnalysisStepSuccess | null;
	waitStepAnalysisTimedOut?: ConductoroneC1ApiTaskV1TaskAuditWaitForAnalysisStepTimedOut | null;
	waitStepAnalysisWaiting?: ConductoroneC1ApiTaskV1TaskAuditWaitForAnalysisStepWaiting | null;
	waitStepSuccess?: ConductoroneC1ApiTaskV1TaskAuditWaitStepSuccess | null;
	waitStepTimedOut?: ConductoroneC1ApiTaskV1TaskAuditWaitStepTimedOut | null;
	waitStepUntilTime?: ConductoroneC1ApiTaskV1TaskAuditWaitStepUntilTime | null;
	waitStepWaiting?: ConductoroneC1ApiTaskV1TaskAuditWaitStepWaiting | null;
	webhookApprovalAttempt?: ConductoroneC1ApiTaskV1TaskAuditWebhookApprovalAttempt | null;
	webhookApprovalBadResponse?: ConductoroneC1ApiTaskV1TaskAuditWebhookApprovalBadResponse | null;
	webhookApprovalFatalError?: ConductoroneC1ApiTaskV1TaskAuditWebhookApprovalFatalError | null;
	webhookApprovalSuccess?: ConductoroneC1ApiTaskV1TaskAuditWebhookApprovalSuccess | null;
	webhookApprovalTriggered?: ConductoroneC1ApiTaskV1TaskAuditWebhookApprovalTriggered | null;
	webhookAttempt?: ConductoroneC1ApiTaskV1TaskAuditWebhookAttempt | null;
	webhookSuccess?: ConductoroneC1ApiTaskV1TaskAuditWebhookSuccess | null;
	webhookTriggered?: ConductoroneC1ApiTaskV1TaskAuditWebhookTriggered | null;
	/** The workflowStep field. */
	workflowStep?: number | null;
};

/** The TaskAuditWaitForAnalysisStepSuccess message. */
export type ConductoroneC1ApiTaskV1TaskAuditWaitForAnalysisStepSuccess = {
	/** The stepId field. */
	stepId?: string | null;
	succeededAt?: string | null;
};

/** The TaskAuditWaitForAnalysisStepTimedOut message. */
export type ConductoroneC1ApiTaskV1TaskAuditWaitForAnalysisStepTimedOut = {
	/** The stepId field. */
	stepId?: string | null;
	timedOutAt?: string | null;
};

/** The TaskAuditWaitForAnalysisStepWaiting message. */
export type ConductoroneC1ApiTaskV1TaskAuditWaitForAnalysisStepWaiting = {
	/** The stepId field. */
	stepId?: string | null;
};

/** The TaskAuditWaitStepSuccess message. */
export type ConductoroneC1ApiTaskV1TaskAuditWaitStepSuccess = {
	/** The condition field. */
	condition?: string | null;
	/** The stepId field. */
	stepId?: string | null;
	succeededAt?: string | null;
};

/** The TaskAuditWaitStepTimedOut message. */
export type ConductoroneC1ApiTaskV1TaskAuditWaitStepTimedOut = {
	/** The condition field. */
	condition?: string | null;
	/** The stepId field. */
	stepId?: string | null;
	timedOutAt?: string | null;
};

/** The TaskAuditWaitStepUntilTime message. */
export type ConductoroneC1ApiTaskV1TaskAuditWaitStepUntilTime = {
	/** The stepId field. */
	stepId?: string | null;
	untilTime?: string | null;
};

/** The TaskAuditWaitStepWaiting message. */
export type ConductoroneC1ApiTaskV1TaskAuditWaitStepWaiting = {
	/** The condition field. */
	condition?: string | null;
	/** The stepId field. */
	stepId?: string | null;
};

/** The TaskAuditWebhookApprovalAttempt message. */
export type ConductoroneC1ApiTaskV1TaskAuditWebhookApprovalAttempt = {
	/** The webhookId field. */
	webhookId?: string | null;
	/** The webhookInstanceId field. */
	webhookInstanceId?: string | null;
	/** The webhookName field. */
	webhookName?: string | null;
	/** The webhookUrl field. */
	webhookUrl?: string | null;
};

/** The TaskAuditWebhookApprovalBadResponse message. */
export type ConductoroneC1ApiTaskV1TaskAuditWebhookApprovalBadResponse = {
	/** The error field. */
	error?: string | null;
	/** The webhookId field. */
	webhookId?: string | null;
	/** The webhookInstanceId field. */
	webhookInstanceId?: string | null;
	/** The webhookName field. */
	webhookName?: string | null;
	/** The webhookUrl field. */
	webhookUrl?: string | null;
};

/** The TaskAuditWebhookApprovalFatalError message. */
export type ConductoroneC1ApiTaskV1TaskAuditWebhookApprovalFatalError = {
	/** The error field. */
	error?: string | null;
	/** The webhookId field. */
	webhookId?: string | null;
	/** The webhookInstanceId field. */
	webhookInstanceId?: string | null;
	/** The webhookName field. */
	webhookName?: string | null;
	/** The webhookUrl field. */
	webhookUrl?: string | null;
};

/** The TaskAuditWebhookApprovalSuccess message. */
export type ConductoroneC1ApiTaskV1TaskAuditWebhookApprovalSuccess = {
	/** The webhookId field. */
	webhookId?: string | null;
	/** The webhookInstanceId field. */
	webhookInstanceId?: string | null;
	/** The webhookName field. */
	webhookName?: string | null;
	/** The webhookUrl field. */
	webhookUrl?: string | null;
};

/** The TaskAuditWebhookApprovalTriggered message. */
export type ConductoroneC1ApiTaskV1TaskAuditWebhookApprovalTriggered = {
	/** The webhookId field. */
	webhookId?: string | null;
	/** The webhookInstanceId field. */
	webhookInstanceId?: string | null;
	/** The webhookName field. */
	webhookName?: string | null;
	/** The webhookUrl field. */
	webhookUrl?: string | null;
};

/** The TaskAuditWebhookAttempt message. */
export type ConductoroneC1ApiTaskV1TaskAuditWebhookAttempt = {
	/** The webhookId field. */
	webhookId?: string | null;
	/** The webhookInstanceId field. */
	webhookInstanceId?: string | null;
	/** The webhookName field. */
	webhookName?: string | null;
	/** The webhookUrl field. */
	webhookUrl?: string | null;
};

/** The TaskAuditWebhookSuccess message. */
export type ConductoroneC1ApiTaskV1TaskAuditWebhookSuccess = {
	/** Optional comment supplied by the provisioning callback. */
	comment?: string | null;
	/** The webhookId field. */
	webhookId?: string | null;
	/** The webhookInstanceId field. */
	webhookInstanceId?: string | null;
	/** The webhookName field. */
	webhookName?: string | null;
	/** The webhookUrl field. */
	webhookUrl?: string | null;
};

/** The TaskAuditWebhookTriggered message. */
export type ConductoroneC1ApiTaskV1TaskAuditWebhookTriggered = {
	/** The webhookId field. */
	webhookId?: string | null;
	/** The webhookInstanceId field. */
	webhookInstanceId?: string | null;
	/** The webhookName field. */
	webhookName?: string | null;
	/** The webhookUrl field. */
	webhookUrl?: string | null;
};

/** The TaskGrantSource message tracks which external URL was the source of the specificed grant ticket. */
export type ConductoroneC1ApiTaskV1TaskGrantSource = {
	/** The ID of the conversation that created this ticket */
	conversationId?: string | null;
	/** The external url source of the grant ticket. */
	externalUrl?: string | null;
	/** The integration id for the source of tickets. */
	integrationId?: string | null;
	/** Whether the grant task is an extension task. */
	isExtension?: boolean | null;
	/** the request id for the grant ticket if the source is external */
	requestId?: string | null;
};

/** An ancestor entitlement that will be revoked as part of an inheritance revocation. */
export type ConductoroneC1ApiTaskV1TaskRevocationTarget = {
	entitlementRef?: ConductoroneC1ApiAppV1AppEntitlementRef | null;
};

/** The TaskRevokeSource message indicates the source of the revoke task is one of expired, nonUsage, request, or review. This message contains a oneof named origin. Only a single field of the following list may be set at a time: - review - request - expired - nonUsage */
export type ConductoroneC1ApiTaskV1TaskRevokeSource = {
	expired?: ConductoroneC1ApiTaskV1TaskRevokeSourceExpired | null;
	nonUsage?: ConductoroneC1ApiTaskV1TaskRevokeSourceNonUsage | null;
	request?: ConductoroneC1ApiTaskV1TaskRevokeSourceRequest | null;
	review?: ConductoroneC1ApiTaskV1TaskRevokeSourceReview | null;
};

/** The TaskRevokeSourceExpired message indicates that the source of the revoke task is due to a grant expiring. */
export type ConductoroneC1ApiTaskV1TaskRevokeSourceExpired = {
	expiredAt?: string | null;
};

/** The TaskRevokeSourceNonUsage message indicates that the source of the revoke task is due to the grant not being used. */
export type ConductoroneC1ApiTaskV1TaskRevokeSourceNonUsage = {
	expiresAt?: string | null;
	lastLogin?: string | null;
};

/** The TaskRevokeSourceRequest message indicates that the source of the revoke task was a request. */
export type ConductoroneC1ApiTaskV1TaskRevokeSourceRequest = {
	/** The ID of the user who initiated the revoke request. */
	requestUserId?: string | null;
};

/** The TaskRevokeSourceReview message tracks which access review was the source of the specificed revoke ticket. */
export type ConductoroneC1ApiTaskV1TaskRevokeSourceReview = {
	/** The ID of the access review associated with the revoke task. */
	accessReviewId?: string | null;
	/** The ID of the certify ticket that was denied and created this revoke task. */
	certTicketId?: string | null;
};

/** The TaskSearchResponse message contains a list of results and a nextPageToken if applicable. */
export type ConductoroneC1ApiTaskV1TaskSearchResponse = {
	/** The list of results containing up to X results, where X is the page size defined in the request. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
	/** List of serialized related objects. */
	list?: Array<ConductoroneC1ApiTaskV1TaskView> | null;
	/** The nextPageToken is shown for the next page if the number of results is larger than the max page size. The server returns one page of results and the nextPageToken until all results are retreived. To retrieve the next page, use the same request and append the cursor field accepted by the operation with the value of… */
	nextPageToken?: string | null;
};

/** The TaskServiceGetResponse returns a task view which has a task including JSONPATHs to the expanded items in the expanded array. */
export type ConductoroneC1ApiTaskV1TaskServiceGetResponse = {
	/** List of serialized related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
	taskView?: ConductoroneC1ApiTaskV1TaskView | null;
};

/** Task Type provides configuration for the type of task: certify, grant, or revoke This message contains a oneof named task_type. Only a single field of the following list may be set at a time: - grant - revoke - certify - offboarding - action - finding */
export type ConductoroneC1ApiTaskV1TaskType = {
	action?: ConductoroneC1ApiTaskV1TaskTypeAction | null;
	certify?: ConductoroneC1ApiTaskV1TaskTypeCertify | null;
	finding?: ConductoroneC1ApiTaskV1TaskTypeFinding | null;
	grant?: ConductoroneC1ApiTaskV1TaskTypeGrant | null;
	offboarding?: ConductoroneC1ApiTaskV1TaskTypeOffboarding | null;
	revoke?: ConductoroneC1ApiTaskV1TaskTypeRevoke | null;
};

/** The TaskTypeAction message. This message contains a oneof named target_object. Only a single field of the following list may be set at a time: - scopeRole - toolCall - finding - credentialIssue - accessProfileComponent */
export type ConductoroneC1ApiTaskV1TaskTypeAction = {
	accessProfileComponent?: ConductoroneC1ApiTaskV1AccessProfileComponentTarget | null;
	/** The ID of the admin-authored action to execute. Empty for synthesized action tickets (e.g. scope-role grants) — those carry dispatch configuration on action_instance and target_object instead. */
	actionId?: string | null;
	actionInstance?: ConductoroneC1ApiTaskV1ActionInstance | null;
	/** The C1 IDs of the AppEntitlements materialized from the connector response (for a group, typically its members and owners entitlements). Use these to request access, attach a virtual entitlement, or otherwise manage the new resource. Empty until outcome is SUCCESS; may be empty on SUCCESS if… */
	createdAppEntitlementIds?: Array<string> | null;
	/** Populated when a resource-create action completes: the C1 ID of the AppResource materialized from the connector response. */
	createdAppResourceId?: string | null;
	/** The resource type ID of the materialized AppResource. */
	createdAppResourceTypeId?: string | null;
	credentialIssue?: ConductoroneC1ApiTaskV1CredentialIssueTarget | null;
	/** Display label captured on the action snapshot at ticket-creation time. Stable under admin renames to a referenced Action row and populated for synthesized tickets that have no Action row at all. UI reads this to render the task title without an Action fetch. */
	displayName?: string | null;
	finding?: ConductoroneC1ApiTaskV1FindingTarget | null;
	formValues?: Record<string, ConductoroneJsonValue> | null;
	/** The outcome field. */
	outcome?: string | null;
	outcomeTime?: string | null;
	/** The resource was created, but some requested effects remain unconfirmed. */
	partialResult?: boolean | null;
	scopeRole?: ConductoroneC1ApiTaskV1ScopeRole | null;
	source?: ConductoroneC1ApiTaskV1TaskActionSource | null;
	toolCall?: ConductoroneC1ApiTaskV1GatedToolCallTarget | null;
	/** Flavor of action the ticket represents — mirrors the snapshot's target_ref variant. */
	type?: string | null;
	/** Selected members whose addition the connector could not confirm. */
	unaddedMemberCount?: number | null;
};

/** The TaskTypeCertify message indicates that a task is a certify task and all related details. This message contains a oneof named principal. Only a single field of the following list may be set at a time: - resource */
export type ConductoroneC1ApiTaskV1TaskTypeCertify = {
	/** The ID of the access review. */
	accessReviewId?: string | null;
	/** The ID of the specific access review object that owns this certify task. This is also set on a revoke task if the revoke task is created from the denied outcome of a certify task. */
	accessReviewSelection?: string | null;
	/** The ID of the app entitlement. */
	appEntitlementId?: string | null;
	/** The ID of the app. */
	appId?: string | null;
	/** The ID of the app user. */
	appUserId?: string | null;
	/** The ID of the user. */
	identityUserId?: string | null;
	/** The outcome of the certification. */
	outcome?: string | null;
	outcomeTime?: string | null;
	resource?: ConductoroneC1ApiAppV1AppResourceRef | null;
	reviewSubject?: ConductoroneC1ApiTaskV1ReviewSubject | null;
};

/** The TaskTypeFinding message. */
export type ConductoroneC1ApiTaskV1TaskTypeFinding = {
	/** Reference to the source finding. */
	findingId?: string | null;
	/** The finding type discriminator. */
	findingType?: string | null;
	/** The outcome field. */
	outcome?: string | null;
	outcomeTime?: string | null;
};

/** The TaskTypeGrant message indicates that a task is a grant task and all related details. */
export type ConductoroneC1ApiTaskV1TaskTypeGrant = {
	/** The ID of the app entitlement. */
	appEntitlementId?: string | null;
	/** The ID of the app. */
	appId?: string | null;
	/** The ID of the app user. */
	appUserId?: string | null;
	grantDuration?: string | null;
	/** The ID of the user. */
	identityUserId?: string | null;
	/** The outcome of the grant. */
	outcome?: string | null;
	outcomeTime?: string | null;
	source?: ConductoroneC1ApiTaskV1TaskGrantSource | null;
};

/** The TaskTypeOffboarding message. */
export type ConductoroneC1ApiTaskV1TaskTypeOffboarding = {
	/** The outcome field. */
	outcome?: string | null;
	outcomeTime?: string | null;
	/** The subjectUserId field. */
	subjectUserId?: string | null;
};

/** The TaskTypeRevoke message indicates that a task is a revoke task and all related details. This message contains a oneof named principal. Only a single field of the following list may be set at a time: - resource */
export type ConductoroneC1ApiTaskV1TaskTypeRevoke = {
	/** The ID of the app entitlement. */
	appEntitlementId?: string | null;
	/** The ID of the app. */
	appId?: string | null;
	/** The ID of the app user. */
	appUserId?: string | null;
	/** The ID of the user. */
	identityUserId?: string | null;
	/** The outcome of the revoke. */
	outcome?: string | null;
	outcomeTime?: string | null;
	resource?: ConductoroneC1ApiAppV1AppResourceRef | null;
	source?: ConductoroneC1ApiTaskV1TaskRevokeSource | null;
};

/** Contains a task and JSONPATH expressions that describe where in the expanded array related objects are located. This view can be used to display a fully-detailed dashboard of task information. */
export type ConductoroneC1ApiTaskV1TaskView = {
	/** JSONPATH expression indicating the location of the AccessReview object in the expanded array */
	accessReviewPath?: string | null;
	/** JSONPATH expression indicating the location of the App object in the expanded array */
	appPath?: string | null;
	/** JSONPATH expression indicating the location of the AppUser last usage timestamp in the expanded array */
	appUserLastUsagePath?: string | null;
	/** JSONPATH expression indicating the location of the AppUser object in the expanded array */
	appUserPath?: string | null;
	/** JSONPATH expression indicating the location of the ApproverUsers objects in the expanded array. These are the users who have approved or denied this task. */
	approversPath?: string | null;
	attention?: ConductoroneC1ApiTaskV1TaskAttention | null;
	/** JSONPATH expression indicating the location of the object of the User that created the ticket in the expanded array */
	createdByUserPath?: string | null;
	/** JSONPath locating the CredentialIssueView in the response's expanded array. Present when credential_issue expansion is requested for a credential-issuance task. */
	credentialIssuePath?: string | null;
	/** JSONPATH expression indicating the location of the Entitlements objects in the expanded array */
	entitlementsPath?: string | null;
	/** JSONPATH expression indicating the location of the User object of the User that this task is targeting in the expanded array. This is the user that is the identity when the target of a task is an app user. */
	identityUserPath?: string | null;
	/** JSONPATH expression indicating the location of the Insights objects in the expanded array */
	insightsPath?: string | null;
	objectPermissions?: ConductoroneC1ApiAuthorizationV1ActorObjectPermissions | null;
	/** JSONPATH expression indicating the location of the AppResource under review for a resource-principal certify task in the expanded array. */
	principalResourcePath?: string | null;
	/** JSONPATH expression indicating the location of the EntitlementScopeBindingList object in the expanded array. */
	resourceBindingsPath?: string | null;
	/** JSONPATH expression indicating the location of the role AppResource for a scope-role action task in the expanded array. */
	roleResourcePath?: string | null;
	/** JSONPATH expression indicating the location of the scope AppResource for a scope-role action task in the expanded array. */
	scopeResourcePath?: string | null;
	/** JSONPATH expression indicating the location of the StepApproverUsers objects in the expanded array */
	stepApproversPath?: string | null;
	task?: ConductoroneC1ApiTaskV1Task | null;
	/** JSONPATH expression indicating the location of the User object in the expanded array. This is the user that is a direct target of the ticket without a specific relationship to a potentially non-existent app user. */
	userPath?: string | null;
};

/** GetUserProfileTypesResponse is the response containing the profile types for a user. */
export type ConductoroneC1ApiUserV1GetUserProfileTypesResponse = {
	/** The list of profile types associated with the user across their connected apps. */
	profileTypes?: Array<ConductoroneC1ApiProfiletypeV1ProfileType> | null;
};

/** The SearchUsersResponse message. */
export type ConductoroneC1ApiUserV1SearchUsersResponse = {
	/** List of related objects */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
	/** The list of results containing up to X results, where X is the page size defined in the request */
	list?: Array<ConductoroneC1ApiUserV1UserView> | null;
	/** The nextPageToken is shown for the next page if the number of results is larger than the max page size. The server returns one page of results and the nextPageToken until all results are retreived. To retrieve the next page, use the same request and append the cursor field accepted by the operation with the value of… */
	nextPageToken?: string | null;
};

/** The User object provides all of the details for an user, as well as some configuration. */
export type ConductoroneC1ApiUserV1User = {
	createdAt?: string | null;
	/** The id of the user to whom tasks will be automatically reassigned to. */
	delegatedUserId?: string | null;
	deletedAt?: string | null;
	/** The department which the user belongs to in the organization. */
	department?: string | null;
	/** A list of objects mapped based on department attribute mappings configured in the system. */
	departmentSources?: Array<ConductoroneC1ApiUserV1UserAttributeMappingSource> | null;
	/** A list of unique ids that represent different directories. */
	directoryIds?: Array<string> | null;
	/** The status of the user in the directory. */
	directoryStatus?: string | null;
	/** A list of objects mapped based on directoryStatus attribute mappings configured in the system. */
	directoryStatusSources?: Array<ConductoroneC1ApiUserV1UserAttributeMappingSource> | null;
	/** The display name of the user. */
	displayName?: string | null;
	/** This is the user's email. */
	email?: string | null;
	/** A list of source data for the email attribute. */
	emailSources?: Array<ConductoroneC1ApiUserV1UserAttributeMappingSource> | null;
	/** This is a list of all of the user's emails from app users. */
	emails?: Array<string> | null;
	/** A list of source data for the employee IDs attribute. */
	employeeIdSources?: Array<ConductoroneC1ApiUserV1UserAttributeMappingSource> | null;
	/** This is a list of all of the user's employee IDs from app users. */
	employeeIds?: Array<string> | null;
	/** The users employment status. */
	employmentStatus?: string | null;
	/** A list of objects mapped based on employmentStatus attribute mappings configured in the system. */
	employmentStatusSources?: Array<ConductoroneC1ApiUserV1UserAttributeMappingSource> | null;
	/** The employment type of the user. */
	employmentType?: string | null;
	/** A list of objects mapped based on employmentType attribute mappings configured in the system. */
	employmentTypeSources?: Array<ConductoroneC1ApiUserV1UserAttributeMappingSource> | null;
	/** A unique identifier of the user. */
	id?: string | null;
	/** The job title of the user. */
	jobTitle?: string | null;
	/** A list of objects mapped based on jobTitle attribute mappings configured in the system. */
	jobTitleSources?: Array<ConductoroneC1ApiUserV1UserAttributeMappingSource> | null;
	/** A list of ids of the user's managers. */
	managerIds?: Array<string> | null;
	/** A list of objects mapped based on managerId attribute mappings configured in the system. */
	managerSources?: Array<ConductoroneC1ApiUserV1UserAttributeMappingSource> | null;
	/** The ID of the user this user was merged into. Set only on a deleted user that was merged into another user. */
	mergedIntoUserId?: string | null;
	/** The origin of the user, describing who owns the user's lifecycle. */
	origin?: string | null;
	profile?: Record<string, ConductoroneJsonValue> | null;
	/** A list of unique identifiers that maps to ConductorOne's user roles let you assign users permissions tailored to the work they do in the software. */
	roleIds?: Array<string> | null;
	/** The status of the user in the system. */
	status?: string | null;
	/** The type of the user. */
	type?: string | null;
	updatedAt?: string | null;
	/** This is the user's primary username. Typically sourced from the primary directory. */
	username?: string | null;
	/** A list of source data for the usernames attribute. */
	usernameSources?: Array<ConductoroneC1ApiUserV1UserAttributeMappingSource> | null;
	/** This is a list of all of the user's usernames from app users. */
	usernames?: Array<string> | null;
};

/** The UserAttributeMappingSource message. */
export type ConductoroneC1ApiUserV1UserAttributeMappingSource = {
	/** The appId field. */
	appId?: string | null;
	/** The appUserId field. */
	appUserId?: string | null;
	/** The appUserProfileAttributeKey field. */
	appUserProfileAttributeKey?: string | null;
	/** Lower number = higher precedence; sources[0] is the winning source. */
	priority?: number | null;
	/** The userAttributeMappingId field. */
	userAttributeMappingId?: string | null;
	/** The value field. */
	value?: string | null;
};

/** The UserServiceGetResponse returns a user view which has a user including JSONPATHs to the expanded items in the expanded array. */
export type ConductoroneC1ApiUserV1UserServiceGetResponse = {
	/** List of serialized related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
	userView?: ConductoroneC1ApiUserV1UserView | null;
};

/** The UserServiceListResponse message contains a list of results and a nextPageToken if applicable. */
export type ConductoroneC1ApiUserV1UserServiceListResponse = {
	/** List of serialized related objects. */
	expanded?: Array<{
		/** The type of the serialized message. */
		'@type'?: string | null;
	}> | null;
	/** The list of results containing up to X results, where X is the page size defined in the request */
	list?: Array<ConductoroneC1ApiUserV1UserView> | null;
	/** The nextPageToken is shown for the next page if the number of results is larger than the max page size. The server returns one page of results and the nextPageToken until all results are retreived. To retrieve the next page, use the same request and append the cursor field accepted by the operation with the value of… */
	nextPageToken?: string | null;
};

/** The UserView object provides a user response object, as well as JSONPATHs to related objects provided by expanders. */
export type ConductoroneC1ApiUserV1UserView = {
	/** JSONPATH expression indicating the location of the user objects of delegates of the current user in the expanded array. */
	delegatedUserPath?: string | null;
	/** JSONPATH expression indicating the location of directory objects in the expanded array. */
	directoriesPath?: string | null;
	/** JSONPATH expression indicating the location of the user objects that managed the current user in the expanded array. */
	managersPath?: string | null;
	objectPermissions?: ConductoroneC1ApiAuthorizationV1ActorObjectPermissions | null;
	/** JSONPATH expression indicating the location of the roles of the current user in the expanded array. */
	rolesPath?: string | null;
	user?: ConductoroneC1ApiUserV1User | null;
	/** The id of the user. */
	userId?: string | null;
};

/** AnyRules describe constraints applied exclusively to the `google.protobuf.Any` well-known type */
export type ConductoroneValidateAnyRules = {
	/** In specifies that this field's `type_url` must be equal to one of the specified values. */
	in?: Array<string> | null;
	/** NotIn specifies that this field's `type_url` must not be equal to any of the specified values. */
	notIn?: Array<string> | null;
	/** Required specifies that this field must be set */
	required?: boolean | null;
};

/** BoolRules describes the constraints applied to `bool` values */
export type ConductoroneValidateBoolRules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: boolean | null;
};

/** BytesRules describe the constraints applied to `bytes` values This message contains a oneof named well_known. Only a single field of the following list may be set at a time: - ip - ipv4 - ipv6 */
export type ConductoroneValidateBytesRules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: string | null;
	/** Contains specifies that this field must have the specified bytes anywhere in the string. */
	contains?: string | null;
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<string> | null;
	/** Ip specifies that the field must be a valid IP (v4 or v6) address in byte format This field is part of the `well_known` oneof. See the documentation for `validate.BytesRules` for more details. */
	ip?: boolean | null;
	/** Ipv4 specifies that the field must be a valid IPv4 address in byte format This field is part of the `well_known` oneof. See the documentation for `validate.BytesRules` for more details. */
	ipv4?: boolean | null;
	/** Ipv6 specifies that the field must be a valid IPv6 address in byte format This field is part of the `well_known` oneof. See the documentation for `validate.BytesRules` for more details. */
	ipv6?: boolean | null;
	/** Len specifies that this field must be the specified number of bytes */
	len?: string | null;
	/** MaxLen specifies that this field must be the specified number of bytes at a maximum */
	maxLen?: string | null;
	/** MinLen specifies that this field must be the specified number of bytes at a minimum */
	minLen?: string | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<string> | null;
	/** Pattern specifes that this field must match against the specified regular expression (RE2 syntax). The included expression should elide any delimiters. */
	pattern?: string | null;
	/** Prefix specifies that this field must have the specified bytes at the beginning of the string. */
	prefix?: string | null;
	/** Suffix specifies that this field must have the specified bytes at the end of the string. */
	suffix?: string | null;
};

/** DoubleRules describes the constraints applied to `double` values */
export type ConductoroneValidateDoubleRules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: number | null;
	/** Gt specifies that this field must be greater than the specified value, exclusive. If the value of Gt is larger than a specified Lt or Lte, the range is reversed. */
	gt?: number | null;
	/** Gte specifies that this field must be greater than or equal to the specified value, inclusive. If the value of Gte is larger than a specified Lt or Lte, the range is reversed. */
	gte?: number | null;
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<number> | null;
	/** Lt specifies that this field must be less than the specified value, exclusive */
	lt?: number | null;
	/** Lte specifies that this field must be less than or equal to the specified value, inclusive */
	lte?: number | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<number> | null;
};

/** DurationRules describe the constraints applied exclusively to the `google.protobuf.Duration` well-known type */
export type ConductoroneValidateDurationRules = {
	const?: string | null;
	gt?: string | null;
	gte?: string | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<string> | null;
	lt?: string | null;
	lte?: string | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<string> | null;
	/** Required specifies that this field must be set */
	required?: boolean | null;
};

/** EnumRules describe the constraints applied to enum values */
export type ConductoroneValidateEnumRules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: number | null;
	/** DefinedOnly specifies that this field must be only one of the defined values for this enum, failing on any undefined value. */
	definedOnly?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<number> | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<number> | null;
};

/** FieldRules encapsulates the rules for each type of field. Depending on the field, the correct set should be used to ensure proper validations. This message contains a oneof named type. Only a single field of the following list may be set at a time: - float - double - int32 - int64 - uint32 -… */
export type ConductoroneValidateFieldRules = {
	any?: ConductoroneValidateAnyRules | null;
	bool?: ConductoroneValidateBoolRules | null;
	bytes?: ConductoroneValidateBytesRules | null;
	double?: ConductoroneValidateDoubleRules | null;
	duration?: ConductoroneValidateDurationRules | null;
	enum?: ConductoroneValidateEnumRules | null;
	fixed32?: ConductoroneValidateFixed32Rules | null;
	fixed64?: ConductoroneValidateFixed64Rules | null;
	float?: ConductoroneValidateFloatRules | null;
	int32?: ConductoroneValidateInt32Rules | null;
	int64?: ConductoroneValidateInt64Rules | null;
	map?: ConductoroneValidateMapRules | null;
	message?: ConductoroneValidateMessageRules | null;
	repeated?: ConductoroneValidateRepeatedRules | null;
	sfixed32?: ConductoroneValidateSFixed32Rules | null;
	sfixed64?: ConductoroneValidateSFixed64Rules | null;
	sint32?: ConductoroneValidateSInt32Rules | null;
	sint64?: ConductoroneValidateSInt64Rules | null;
	string?: ConductoroneValidateStringRules | null;
	timestamp?: ConductoroneValidateTimestampRules | null;
	uint32?: ConductoroneValidateUInt32Rules | null;
	uint64?: ConductoroneValidateUInt64Rules | null;
};

/** Fixed32Rules describes the constraints applied to `fixed32` values */
export type ConductoroneValidateFixed32Rules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: number | null;
	/** Gt specifies that this field must be greater than the specified value, exclusive. If the value of Gt is larger than a specified Lt or Lte, the range is reversed. */
	gt?: number | null;
	/** Gte specifies that this field must be greater than or equal to the specified value, inclusive. If the value of Gte is larger than a specified Lt or Lte, the range is reversed. */
	gte?: number | null;
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<number> | null;
	/** Lt specifies that this field must be less than the specified value, exclusive */
	lt?: number | null;
	/** Lte specifies that this field must be less than or equal to the specified value, inclusive */
	lte?: number | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<number> | null;
};

/** Fixed64Rules describes the constraints applied to `fixed64` values */
export type ConductoroneValidateFixed64Rules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: string | null;
	/** Gt specifies that this field must be greater than the specified value, exclusive. If the value of Gt is larger than a specified Lt or Lte, the range is reversed. */
	gt?: string | null;
	/** Gte specifies that this field must be greater than or equal to the specified value, inclusive. If the value of Gte is larger than a specified Lt or Lte, the range is reversed. */
	gte?: string | null;
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<string> | null;
	/** Lt specifies that this field must be less than the specified value, exclusive */
	lt?: string | null;
	/** Lte specifies that this field must be less than or equal to the specified value, inclusive */
	lte?: string | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<string> | null;
};

/** FloatRules describes the constraints applied to `float` values */
export type ConductoroneValidateFloatRules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: number | null;
	/** Gt specifies that this field must be greater than the specified value, exclusive. If the value of Gt is larger than a specified Lt or Lte, the range is reversed. */
	gt?: number | null;
	/** Gte specifies that this field must be greater than or equal to the specified value, inclusive. If the value of Gte is larger than a specified Lt or Lte, the range is reversed. */
	gte?: number | null;
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<number> | null;
	/** Lt specifies that this field must be less than the specified value, exclusive */
	lt?: number | null;
	/** Lte specifies that this field must be less than or equal to the specified value, inclusive */
	lte?: number | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<number> | null;
};

/** Int32Rules describes the constraints applied to `int32` values */
export type ConductoroneValidateInt32Rules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: number | null;
	/** Gt specifies that this field must be greater than the specified value, exclusive. If the value of Gt is larger than a specified Lt or Lte, the range is reversed. */
	gt?: number | null;
	/** Gte specifies that this field must be greater than or equal to the specified value, inclusive. If the value of Gte is larger than a specified Lt or Lte, the range is reversed. */
	gte?: number | null;
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<number> | null;
	/** Lt specifies that this field must be less than the specified value, exclusive */
	lt?: number | null;
	/** Lte specifies that this field must be less than or equal to the specified value, inclusive */
	lte?: number | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<number> | null;
};

/** Int64Rules describes the constraints applied to `int64` values */
export type ConductoroneValidateInt64Rules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: string | null;
	/** Gt specifies that this field must be greater than the specified value, exclusive. If the value of Gt is larger than a specified Lt or Lte, the range is reversed. */
	gt?: string | null;
	/** Gte specifies that this field must be greater than or equal to the specified value, inclusive. If the value of Gte is larger than a specified Lt or Lte, the range is reversed. */
	gte?: string | null;
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<string> | null;
	/** Lt specifies that this field must be less than the specified value, exclusive */
	lt?: string | null;
	/** Lte specifies that this field must be less than or equal to the specified value, inclusive */
	lte?: string | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<string> | null;
};

/** MapRules describe the constraints applied to `map` values */
export type ConductoroneValidateMapRules = {
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	keys?: ConductoroneValidateFieldRules | null;
	/** MaxPairs specifies that this field must have the specified number of KVs at a maximum */
	maxPairs?: string | null;
	/** MinPairs specifies that this field must have the specified number of KVs at a minimum */
	minPairs?: string | null;
	/** NoSparse specifies values in this field cannot be unset. This only applies to map's with message value types. */
	noSparse?: boolean | null;
	values?: ConductoroneValidateFieldRules | null;
};

/** MessageRules describe the constraints applied to embedded message values. For message-type fields, validation is performed recursively. */
export type ConductoroneValidateMessageRules = {
	/** Required specifies that this field must be set */
	required?: boolean | null;
	/** Skip specifies that the validation rules of this field should not be evaluated */
	skip?: boolean | null;
};

/** RepeatedRules describe the constraints applied to `repeated` values */
export type ConductoroneValidateRepeatedRules = {
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	items?: ConductoroneValidateFieldRules | null;
	/** MaxItems specifies that this field must have the specified number of items at a maximum */
	maxItems?: string | null;
	/** MinItems specifies that this field must have the specified number of items at a minimum */
	minItems?: string | null;
	/** Unique specifies that all elements in this field must be unique. This contraint is only applicable to scalar and enum types (messages are not supported). */
	unique?: boolean | null;
};

/** SFixed32Rules describes the constraints applied to `sfixed32` values */
export type ConductoroneValidateSFixed32Rules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: number | null;
	/** Gt specifies that this field must be greater than the specified value, exclusive. If the value of Gt is larger than a specified Lt or Lte, the range is reversed. */
	gt?: number | null;
	/** Gte specifies that this field must be greater than or equal to the specified value, inclusive. If the value of Gte is larger than a specified Lt or Lte, the range is reversed. */
	gte?: number | null;
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<number> | null;
	/** Lt specifies that this field must be less than the specified value, exclusive */
	lt?: number | null;
	/** Lte specifies that this field must be less than or equal to the specified value, inclusive */
	lte?: number | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<number> | null;
};

/** SFixed64Rules describes the constraints applied to `sfixed64` values */
export type ConductoroneValidateSFixed64Rules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: string | null;
	/** Gt specifies that this field must be greater than the specified value, exclusive. If the value of Gt is larger than a specified Lt or Lte, the range is reversed. */
	gt?: string | null;
	/** Gte specifies that this field must be greater than or equal to the specified value, inclusive. If the value of Gte is larger than a specified Lt or Lte, the range is reversed. */
	gte?: string | null;
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<string> | null;
	/** Lt specifies that this field must be less than the specified value, exclusive */
	lt?: string | null;
	/** Lte specifies that this field must be less than or equal to the specified value, inclusive */
	lte?: string | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<string> | null;
};

/** SInt32Rules describes the constraints applied to `sint32` values */
export type ConductoroneValidateSInt32Rules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: number | null;
	/** Gt specifies that this field must be greater than the specified value, exclusive. If the value of Gt is larger than a specified Lt or Lte, the range is reversed. */
	gt?: number | null;
	/** Gte specifies that this field must be greater than or equal to the specified value, inclusive. If the value of Gte is larger than a specified Lt or Lte, the range is reversed. */
	gte?: number | null;
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<number> | null;
	/** Lt specifies that this field must be less than the specified value, exclusive */
	lt?: number | null;
	/** Lte specifies that this field must be less than or equal to the specified value, inclusive */
	lte?: number | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<number> | null;
};

/** SInt64Rules describes the constraints applied to `sint64` values */
export type ConductoroneValidateSInt64Rules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: string | null;
	/** Gt specifies that this field must be greater than the specified value, exclusive. If the value of Gt is larger than a specified Lt or Lte, the range is reversed. */
	gt?: string | null;
	/** Gte specifies that this field must be greater than or equal to the specified value, inclusive. If the value of Gte is larger than a specified Lt or Lte, the range is reversed. */
	gte?: string | null;
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<string> | null;
	/** Lt specifies that this field must be less than the specified value, exclusive */
	lt?: string | null;
	/** Lte specifies that this field must be less than or equal to the specified value, inclusive */
	lte?: string | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<string> | null;
};

/** StringRules describe the constraints applied to `string` values This message contains a oneof named well_known. Only a single field of the following list may be set at a time: - email - hostname - ip - ipv4 - ipv6 - uri - uriRef - address - uuid - wellKnownRegex */
export type ConductoroneValidateStringRules = {
	/** Address specifies that the field must be either a valid hostname as defined by RFC 1034 (which does not support internationalized domain names or IDNs), or it can be a valid IP (v4 or v6). This field is part of the `well_known` oneof. See the documentation for `validate.StringRules` for more… */
	address?: boolean | null;
	/** Const specifies that this field must be exactly the specified value */
	const?: string | null;
	/** Contains specifies that this field must have the specified substring anywhere in the string. */
	contains?: string | null;
	/** Email specifies that the field must be a valid email address as defined by RFC 5322 This field is part of the `well_known` oneof. See the documentation for `validate.StringRules` for more details. */
	email?: boolean | null;
	/** Hostname specifies that the field must be a valid hostname as defined by RFC 1034. This constraint does not support internationalized domain names (IDNs). This field is part of the `well_known` oneof. See the documentation for `validate.StringRules` for more details. */
	hostname?: boolean | null;
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<string> | null;
	/** Ip specifies that the field must be a valid IP (v4 or v6) address. Valid IPv6 addresses should not include surrounding square brackets. This field is part of the `well_known` oneof. See the documentation for `validate.StringRules` for more details. */
	ip?: boolean | null;
	/** Ipv4 specifies that the field must be a valid IPv4 address. This field is part of the `well_known` oneof. See the documentation for `validate.StringRules` for more details. */
	ipv4?: boolean | null;
	/** Ipv6 specifies that the field must be a valid IPv6 address. Valid IPv6 addresses should not include surrounding square brackets. This field is part of the `well_known` oneof. See the documentation for `validate.StringRules` for more details. */
	ipv6?: boolean | null;
	/** Len specifies that this field must be the specified number of characters (Unicode code points). Note that the number of characters may differ from the number of bytes in the string. */
	len?: string | null;
	/** LenBytes specifies that this field must be the specified number of bytes at a minimum */
	lenBytes?: string | null;
	/** MaxBytes specifies that this field must be the specified number of bytes at a maximum */
	maxBytes?: string | null;
	/** MaxLen specifies that this field must be the specified number of characters (Unicode code points) at a maximum. Note that the number of characters may differ from the number of bytes in the string. */
	maxLen?: string | null;
	/** MinBytes specifies that this field must be the specified number of bytes at a minimum */
	minBytes?: string | null;
	/** MinLen specifies that this field must be the specified number of characters (Unicode code points) at a minimum. Note that the number of characters may differ from the number of bytes in the string. */
	minLen?: string | null;
	/** NotContains specifies that this field cannot have the specified substring anywhere in the string. */
	notContains?: string | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<string> | null;
	/** Pattern specifes that this field must match against the specified regular expression (RE2 syntax). The included expression should elide any delimiters. */
	pattern?: string | null;
	/** Prefix specifies that this field must have the specified substring at the beginning of the string. */
	prefix?: string | null;
	/** This applies to regexes HTTP_HEADER_NAME and HTTP_HEADER_VALUE to enable strict header validation. By default, this is true, and HTTP header validations are RFC-compliant. Setting to false will enable a looser validations that only disallows \r\n\0 characters, which can be used to bypass header… */
	strict?: boolean | null;
	/** Suffix specifies that this field must have the specified substring at the end of the string. */
	suffix?: string | null;
	/** Uri specifies that the field must be a valid, absolute URI as defined by RFC 3986 This field is part of the `well_known` oneof. See the documentation for `validate.StringRules` for more details. */
	uri?: boolean | null;
	/** UriRef specifies that the field must be a valid URI as defined by RFC 3986 and may be relative or absolute. This field is part of the `well_known` oneof. See the documentation for `validate.StringRules` for more details. */
	uriRef?: boolean | null;
	/** Uuid specifies that the field must be a valid UUID as defined by RFC 4122 This field is part of the `well_known` oneof. See the documentation for `validate.StringRules` for more details. */
	uuid?: boolean | null;
	/** WellKnownRegex specifies a common well known pattern defined as a regex. This field is part of the `well_known` oneof. See the documentation for `validate.StringRules` for more details. */
	wellKnownRegex?: string | null;
};

/** TimestampRules describe the constraints applied exclusively to the `google.protobuf.Timestamp` well-known type */
export type ConductoroneValidateTimestampRules = {
	const?: string | null;
	gt?: string | null;
	/** GtNow specifies that this must be greater than the current time. GtNow can only be used with the Within rule. */
	gtNow?: boolean | null;
	gte?: string | null;
	lt?: string | null;
	/** LtNow specifies that this must be less than the current time. LtNow can only be used with the Within rule. */
	ltNow?: boolean | null;
	lte?: string | null;
	/** Required specifies that this field must be set */
	required?: boolean | null;
	within?: string | null;
};

/** UInt32Rules describes the constraints applied to `uint32` values */
export type ConductoroneValidateUInt32Rules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: number | null;
	/** Gt specifies that this field must be greater than the specified value, exclusive. If the value of Gt is larger than a specified Lt or Lte, the range is reversed. */
	gt?: number | null;
	/** Gte specifies that this field must be greater than or equal to the specified value, inclusive. If the value of Gte is larger than a specified Lt or Lte, the range is reversed. */
	gte?: number | null;
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<number> | null;
	/** Lt specifies that this field must be less than the specified value, exclusive */
	lt?: number | null;
	/** Lte specifies that this field must be less than or equal to the specified value, inclusive */
	lte?: number | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<number> | null;
};

/** UInt64Rules describes the constraints applied to `uint64` values */
export type ConductoroneValidateUInt64Rules = {
	/** Const specifies that this field must be exactly the specified value */
	const?: string | null;
	/** Gt specifies that this field must be greater than the specified value, exclusive. If the value of Gt is larger than a specified Lt or Lte, the range is reversed. */
	gt?: string | null;
	/** Gte specifies that this field must be greater than or equal to the specified value, inclusive. If the value of Gte is larger than a specified Lt or Lte, the range is reversed. */
	gte?: string | null;
	/** IgnoreEmpty specifies that the validation rules of this field should be evaluated only if the field is not empty */
	ignoreEmpty?: boolean | null;
	/** In specifies that this field must be equal to one of the specified values */
	in?: Array<string> | null;
	/** Lt specifies that this field must be less than the specified value, exclusive */
	lt?: string | null;
	/** Lte specifies that this field must be less than or equal to the specified value, inclusive */
	lte?: string | null;
	/** NotIn specifies that this field cannot be equal to one of the specified values */
	notIn?: Array<string> | null;
};

export type ConductoroneOperationInputs = {
	'appUsers.list': {
		/** The ID of the app to list users for. */
		app_id: string;
		/** The maximum number of results to return per page. */
		page_size?: number;
		/** The token for fetching the next page of results. */
		page_token?: string;
	};
	'appUsers.listAppUsersForUser': {
		/** The ID of the app to list users for. */
		app_id: string;
		/** The C1 user ID to filter app users by identity correlation. */
		user_id: string;
		/** The maximum number of results to return per page. */
		page_size?: number;
		/** The token for fetching the next page of results. */
		page_token?: string;
	};
	'appUsers.search': {
		/** Restrict to app users whose agent trait lifecycle status (agent_status) matches one of these values. When empty, agent_status is not used as a filter. */
		agentStatuses?: Array<
			| 'APP_USER_AGENT_STATUS_UNSPECIFIED'
			| 'APP_USER_AGENT_STATUS_READY'
			| 'APP_USER_AGENT_STATUS_DISABLED'
			| 'APP_USER_AGENT_STATUS_DELETED'
		> | null;
		/** The app ID to restrict the search to. */
		appId?: string;
		/** A list of app IDs to restrict the search to. */
		appIds?: Array<string> | null;
		/** A list of account domains to restrict the search to. */
		appUserDomains?: Array<
			| 'APP_USER_DOMAIN_UNSPECIFIED'
			| 'APP_USER_DOMAIN_EXTERNAL'
			| 'APP_USER_DOMAIN_TRUSTED'
		> | null;
		/** A list of app user IDs to restrict the search to. */
		appUserIds?: Array<string> | null;
		/** A list of app user status details to restrict the search to. */
		appUserStatusDetails?: Array<string> | null;
		/** A list of app user statuses to restrict the search to. */
		appUserStatuses?: Array<
			| 'STATUS_UNSPECIFIED'
			| 'STATUS_ENABLED'
			| 'STATUS_DISABLED'
			| 'STATUS_DELETED'
		> | null;
		/** A list of app user types to restrict the search to. */
		appUserTypes?: Array<
			| 'APP_USER_TYPE_UNSPECIFIED'
			| 'APP_USER_TYPE_USER'
			| 'APP_USER_TYPE_SERVICE_ACCOUNT'
			| 'APP_USER_TYPE_SYSTEM_ACCOUNT'
		> | null;
		/** A list of app user IDs to remove from the results. */
		excludeAppUserIds?: Array<string> | null;
		/** When true, excludes app users belonging to soft-deleted apps. */
		excludeDeletedApps?: boolean;
		/** Remove accounts with a record from any of these other applications. */
		excludeSourceAppIds?: Array<string> | null;
		/** Remove accounts with a record from any of these connectors of the application. Together with exclude_source_app_ids, this finds accounts that share no source with a given set, such as accounts that could be merged with another. */
		excludeSourceConnectorIds?: Array<string> | null;
		expandMask?: ConductoroneC1ApiAppV1AppUserExpandMaskInput | null;
		/** Restrict to app users whose NHI trait classification (nhi_type) matches one of these values. When empty, nhi_type is not used as a filter. */
		nhiTypes?: Array<
			| 'APP_USER_NHI_TYPE_UNSPECIFIED'
			| 'APP_USER_NHI_TYPE_APP_REGISTRATION'
			| 'APP_USER_NHI_TYPE_ASSUMABLE_ROLE'
			| 'APP_USER_NHI_TYPE_MANAGED_IDENTITY'
		> | null;
		/** The pageSize where 0 <= pageSize <= 100. Values < 10 will be set to 10. A value of 0 returns the default page size (currently 25) */
		pageSize?: number;
		/** The pageToken field. */
		pageToken?: string;
		/** Query the apps with a fuzzy search on display name and description. */
		query?: string;
		/** A list of app users to limit the search to. */
		refs?: Array<ConductoroneC1ApiAppV1AppUserRefInput> | null;
		/** Ordering of the results. Defaults to display-name ordering. */
		sortBy?:
			| 'APP_USER_SEARCH_SORT_BY_UNSPECIFIED'
			| 'APP_USER_SEARCH_SORT_BY_APP';
		/** Restrict results to accounts with a record from at least one of these other applications, whose accounts are bound to this application, or from one of the connectors in source_connector_ids. */
		sourceAppIds?: Array<string> | null;
		/** Restrict results to accounts with a record from at least one of these connectors of the application, or from at least one of the applications in source_app_ids. When both are empty, sources aren't used to include accounts. */
		sourceConnectorIds?: Array<string> | null;
		/** A list of user IDs to restrict the search by. */
		userIds?: Array<string> | null;
		/** When true, restrict results to app users that have at least one open finding (index-backed EXISTS semi-join). When false/unset, results are unfiltered. */
		withOpenFindings?: boolean;
		/** When true, restrict results to app users with no responsible party (identity_user_id empty) — i.e. unowned, for any app-user type. */
		withoutResponsibleParty?: boolean;
	};
	'appUsers.update': {
		app_user_app_id: string;
		app_user_id: string;
		appUser?: {
			appUserType?:
				| 'APP_USER_TYPE_UNSPECIFIED'
				| 'APP_USER_TYPE_USER'
				| 'APP_USER_TYPE_SERVICE_ACCOUNT'
				| 'APP_USER_TYPE_SYSTEM_ACCOUNT';
			identityUserId?: string;
		} | null;
		expandMask?: ConductoroneC1ApiAppV1AppUserExpandMaskInput | null;
		updateMask?: string | null;
	};
	'apps.create': {
		/** Bounded key/value metadata bag for IaC marking and customer tags. See .rfcs/object-annotations.md §2. Limits: ≤16 entries; keys 1–128 chars matching ^[A-Za-z][A-Za-z0-9._/-]{0,127}$; values 0–256 chars matching URL-safe ASCII; total serialized ≤4096 bytes. Keys starting with `c1/` are reserved… */
		annotations?: Record<string, string>;
		/** Initial entitlement owners for ordinary API creation. Requests with `match_baton_ref` must leave this empty; Terraform manages owners with `conductorone_app_owner_entitlement`. */
		appEntitlementOwnerRefs?: Array<ConductoroneC1ApiAppV1AppEntitlementRefInput> | null;
		/** Creates the app with this certify policy. */
		certifyPolicyId?: string;
		/** Creates the app with this description. */
		description?: string;
		/** Creates the app with this display name. */
		displayName: string;
		/** Creates the app with this grant policy. */
		grantPolicyId?: string;
		/** Define the app user identity matching strategy for this app. */
		identityMatching?:
			| 'APP_USER_IDENTITY_MATCHING_UNSPECIFIED'
			| 'APP_USER_IDENTITY_MATCHING_STRICT'
			| 'APP_USER_IDENTITY_MATCHING_DISPLAY_NAME'
			| 'APP_USER_IDENTITY_MATCHING_CUSTOM';
		/** Instructions shown to users in the access request form when requesting access for this app. */
		instructions?: string;
		/** An HTTPS URL that users with access to the app can open from the app catalog to sign in to the app. */
		loginUrl?: string;
		/** When true, the app catalog shows login_url to users who currently have access to the app. Defaults to false. */
		loginUrlVisible?: boolean;
		matchBatonRef?: ConductoroneC1ApiAppV1AppMatchBatonRefInput | null;
		/** Creates the app with this monthly cost per seat. Must be between 0 and 1,000,000 (USD). */
		monthlyCostUsd?: number;
		/** Initial user owners for ordinary API creation. Requests with `match_baton_ref` must leave this empty; Terraform manages owners with `conductorone_app_owner_user`. */
		owners?: Array<string> | null;
		/** Creates the app with this revoke policy. */
		revokePolicyId?: string;
		/** This flag enforces a provisioning mode where the access entitlement is always included in the provisioning flow, if the app user doesn't exist */
		strictAccessEntitlementProvisioning?: boolean;
	};
	'apps.delete': {
		/** The id field. */
		id: string;
	};
	'apps.get': {
		/** The id field. */
		id: string;
	};
	'apps.list': {
		/** The pageSize field. */
		page_size?: number;
		/** The pageToken field. */
		page_token?: string;
	};
	'apps.search': {
		/** A list of app IDs to restrict the search to. */
		appIds?: Array<string> | null;
		/** Search for apps with a case insensitive match on the display name. */
		displayName?: string;
		/** A list of app IDs to remove from the results. */
		excludeAppIds?: Array<string> | null;
		/** Only return apps which are directories */
		onlyDirectories?: boolean;
		/** The pageSize where 0 <= pageSize <= 100. Values < 10 will be set to 10. A value of 0 returns the default page size (currently 25) */
		pageSize?: number;
		/** The pageToken field. */
		pageToken?: string;
		/** Search for apps that use any of these policies. */
		policyRefs?: Array<ConductoroneC1ApiPolicyV1PolicyRefInput> | null;
		/** Query the apps with a fuzzy search on display name and description. */
		query?: string;
	};
	'apps.update': {
		id: string;
		app?: ConductoroneC1ApiAppV1AppInput | null;
		updateMask?: string | null;
	};
	'catalogs.create': {
		/** Bounded key/value metadata bag for IaC marking and customer tags. See .rfcs/object-annotations.md §2. Limits: ≤16 entries; keys 1–128 chars matching ^[A-Za-z][A-Za-z0-9._/-]{0,127}$; values 0–256 chars matching URL-safe ASCII; total serialized ≤4096 bytes. Keys starting with `c1/` are reserved… */
		annotations?: Record<string, string>;
		/** The description of the new request catalog. */
		description?: string;
		/** The display name of the new request catalog. */
		displayName: string;
		/** Defines how to handle the request policies of the entitlements in the catalog during enrollment. */
		enrollmentBehavior?:
			| 'REQUEST_CATALOG_ENROLLMENT_BEHAVIOR_UNSPECIFIED'
			| 'REQUEST_CATALOG_ENROLLMENT_BEHAVIOR_BYPASS_ENTITLEMENT_REQUEST_POLICY'
			| 'REQUEST_CATALOG_ENROLLMENT_BEHAVIOR_ENFORCE_ENTITLEMENT_REQUEST_POLICY';
		expandMask?: ConductoroneC1ApiRequestcatalogV1RequestCatalogExpandMaskInput | null;
		/** Whether or not the new catalog should be created as published. */
		published?: boolean;
		/** Whether all the entitlements in the catalog can be requests at once. Your tenant must have the bundles feature to use this. */
		requestBundle?: boolean;
		/** The type of access profile to create: CATALOG (shown as Catalog in the UI), BUNDLE (Role), or CATALOG_AND_BUNDLE (Hybrid). Omit it or send UNSPECIFIED to create a Hybrid profile. */
		type?:
			| 'REQUEST_CATALOG_TYPE_UNSPECIFIED'
			| 'REQUEST_CATALOG_TYPE_CATALOG'
			| 'REQUEST_CATALOG_TYPE_PROFILE'
			| 'REQUEST_CATALOG_TYPE_CATALOG_AND_BUNDLE'
			| 'REQUEST_CATALOG_TYPE_BUNDLE';
		/** Defines how to handle the revocation of the entitlements in the catalog during unenrollment. */
		unenrollmentBehavior?:
			| 'REQUEST_CATALOG_UNENROLLMENT_BEHAVIOR_UNSPECIFIED'
			| 'REQUEST_CATALOG_UNENROLLMENT_BEHAVIOR_LEAVE_ACCESS_AS_IS'
			| 'REQUEST_CATALOG_UNENROLLMENT_BEHAVIOR_REVOKE_ALL'
			| 'REQUEST_CATALOG_UNENROLLMENT_BEHAVIOR_REVOKE_UNJUSTIFIED';
		/** Defines how to handle the revoke policies of the entitlements in the catalog during unenrollment. */
		unenrollmentEntitlementBehavior?:
			| 'REQUEST_CATALOG_UNENROLLMENT_ENTITLEMENT_BEHAVIOR_UNSPECIFIED'
			| 'REQUEST_CATALOG_UNENROLLMENT_ENTITLEMENT_BEHAVIOR_BYPASS'
			| 'REQUEST_CATALOG_UNENROLLMENT_ENTITLEMENT_BEHAVIOR_ENFORCE';
		/** Whether or not the new catalog is visible to everyone by default. */
		visibleToEveryone?: boolean;
	};
	'catalogs.delete': {
		/** The Id of the RequestCatalog to delete. */
		id: string;
	};
	'catalogs.get': {
		/** The id field. */
		id: string;
	};
	'catalogs.list': {
		/** The pageSize where 0 <= pageSize <= 100. Values < 10 will be set to 10. A value of 0 returns the default page size (currently 25) */
		page_size?: number;
		/** The page_token field for pagination. */
		page_token?: string;
	};
	'catalogs.listAllEntitlementIdsPerApp': {
		/** The unique identifier of the access profile. */
		catalog_id: string;
	};
	'catalogs.listEntitlementsForAccess': {
		/** The catalogId field. */
		catalog_id: string;
		/** The pageSize field. */
		page_size?: number;
		/** The pageToken field. */
		page_token?: string;
	};
	'catalogs.listEntitlementsPerCatalog': {
		/** The catalogId field. */
		catalog_id: string;
		/** The pageSize field. */
		page_size?: number;
		/** The pageToken field. */
		page_token?: string;
	};
	'catalogs.searchEntitlements': {
		/** Search entitlements that belong to this app name (exact match). */
		appDisplayName?: string;
		/** Search for entitlements with this alias (exact match). */
		entitlementAlias?: string;
		expandMask?: ConductoroneC1ApiAppV1AppEntitlementExpandMaskInput | null;
		/** Search entitlements with this granted status for your signed in user. */
		grantedStatus?: 'UNSPECIFIED' | 'ALL' | 'GRANTED' | 'NOT_GRANTED';
		/** Include deleted entitlements */
		includeDeleted?: boolean;
		/** Maximum number of results to return, from 0 to 100. Zero defaults to 25; values from 1 to 9 use 10. Filtering may produce fewer results, including an empty page, with a next_page_token. */
		pageSize?: number;
		/** Opaque continuation token from a previous response. Omit for the first page; reuse with the same signed-in user and search filters. Results reflect current access and data, not a fixed snapshot. */
		pageToken?: string;
		/** Case-insensitive substring search of entitlement display names and aliases. When entitlement_alias is also set, either match is accepted. */
		query?: string;
	};
	'catalogs.update': {
		/** The id of the request catalog. */
		id: string;
		catalog?: ConductoroneC1ApiRequestcatalogV1RequestCatalogInput | null;
		expandMask?: ConductoroneC1ApiRequestcatalogV1RequestCatalogExpandMaskInput | null;
		updateMask?: string | null;
	};
	'entitlements.create': {
		/** The ID of the app to create the entitlement in. */
		app_id: string;
		/** A unique alias for the entitlement, used for programmatic lookups and Cone. */
		alias?: string;
		/** Bounded key/value metadata bag for IaC marking and customer tags. See .rfcs/object-annotations.md §2. Limits: ≤16 entries; keys 1–128 chars matching ^[A-Za-z][A-Za-z0-9._/-]{0,127}$; values 0–256 chars matching URL-safe ASCII; total serialized ≤4096 bytes. Keys starting with `c1/` are reserved… */
		annotations?: Record<string, string>;
		/** The IDs of users to set as owners of this entitlement. */
		appEntitlementOwnerIds?: Array<string> | null;
		/** The ID of the resource that this entitlement belongs to. */
		appResourceId?: string;
		/** The ID of the resource type that this entitlement belongs to. */
		appResourceTypeId?: string;
		/** The ID of the policy to use for certification tasks. */
		certifyPolicyId?: string;
		/** The IDs of compliance frameworks to associate with this entitlement (e.g., SOX, HIPAA). */
		complianceFrameworkValueIds?: Array<string> | null;
		deprovisionerPolicy?: ConductoroneC1ApiPolicyV1ProvisionPolicyInput | null;
		/** The description of the new entitlement. */
		description?: string;
		/** The display name of the new entitlement. */
		displayName: string;
		durationGrant?: string | null;
		durationUnset?: Record<string, ConductoroneJsonValue> | null;
		/** Whether emergency grant requests are enabled for this entitlement. */
		emergencyGrantEnabled?: boolean;
		/** The ID of the policy to use for emergency grant tasks. Required if emergency_grant_enabled is true. */
		emergencyGrantPolicyId?: string;
		expandMask?: ConductoroneC1ApiAppV1AppEntitlementExpandMaskInput | null;
		/** The ID of the policy to use for grant request tasks. */
		grantPolicyId?: string;
		/** If supplied, it's implied that the entitlement is created before sync and needs to be merged with connector entitlement. */
		matchBatonId?: string;
		/** Whether to override the app-level access request defaults for this entitlement. */
		overrideAccessRequestsDefaults?: boolean;
		provisionPolicy?: ConductoroneC1ApiPolicyV1ProvisionPolicyInput | null;
		/** The purpose of the entitlement (e.g., assignment, permission, ownership). */
		purpose?:
			| 'APP_ENTITLEMENT_PURPOSE_VALUE_UNSPECIFIED'
			| 'APP_ENTITLEMENT_PURPOSE_VALUE_ASSIGNMENT'
			| 'APP_ENTITLEMENT_PURPOSE_VALUE_PERMISSION'
			| 'APP_ENTITLEMENT_PURPOSE_VALUE_OWNERSHIP';
		/** The ID of the policy to use for revoke request tasks. */
		revokePolicyId?: string;
		/** The ID of the risk level to assign to this entitlement. */
		riskLevelValueId?: string;
		/** A short label describing the permission the entitlement grants (e.g., "Admin", "Read"). */
		slug?: string;
	};
	'entitlements.delete': {
		/** The ID of the app that contains the entitlement. */
		app_id: string;
		/** The ID of the app entitlement to delete. */
		id: string;
	};
	'entitlements.get': {
		/** The appId field. */
		app_id: string;
		/** The id field. */
		id: string;
	};
	'entitlements.list': {
		/** The appId field. */
		app_id: string;
		/** Filter to entitlements granted to the given app user. */
		app_user_id?: string;
		/** The pageSize field. */
		page_size?: number;
		/** The pageToken field. */
		page_token?: string;
		/** Fuzzy search on display name and description. */
		q?: string;
	};
	'entitlements.listForAppResource': {
		/** The appId field. */
		app_id: string;
		/** The appResourceTypeId field. */
		app_resource_type_id: string;
		/** The appResourceId field. */
		app_resource_id: string;
		/** The pageSize field. */
		page_size?: number;
		/** The pageToken field. */
		page_token?: string;
	};
	'entitlements.listForAppUser': {
		/** The appId field. */
		app_id: string;
		/** The appUserId field. */
		app_user_id: string;
		/** The pageSize field. */
		page_size?: number;
		/** The pageToken field. */
		page_token?: string;
	};
	'entitlements.search': {
		/** Search for app entitlements that are being reviewed as part of this access review campaign. */
		accessReviewId?: string;
		/** Search for app entitlements that have this alias (exact match). */
		alias?: string;
		/** With exclude_automation_enabled, keep ConductorOne group membership entitlements, which are always automation-enabled. Group exclusion entitlements stay excluded. */
		allowAutomationEnabledC1Groups?: boolean;
		/** Return entitlements whose annotations match at least one entry (exact key and value). Honored by Search and SearchCount; ignored by GetSearchTerms and data export. */
		annotationMatches?: Array<ConductoroneC1ApiAppV1AnnotationMatchInput> | null;
		/** Search for app entitlements contained in any of these apps. */
		appIds?: Array<string> | null;
		/** Search for app entitlements whose resource type matches any of these real (app_id, id) AppResourceType pairs — unlike resource_type_ids, which matches by name and can't distinguish two apps' same-named or system-wide-shared-id resource types (e.g. Credential). Takes precedence over… */
		appResourceTypeRefs?: Array<ConductoroneC1ApiAppV1ResourceTypeRefInput> | null;
		/** Search for app entitlements that are granted to any of these app user ids. */
		appUserIds?: Array<string> | null;
		/** Search for app entitlements that are part of these compliance frameworks. */
		complianceFrameworkIds?: Array<string> | null;
		/** Filter results to entitlements with this exact display name. */
		displayName?: string;
		/** Filter for entitlements whose slug is in this list (e.g. "read_only") */
		entitlementSlugs?: Array<string> | null;
		/** Exclude app entitlements from the results that are in these app IDs. */
		excludeAppIds?: Array<string> | null;
		/** Exclude entitlements from results that are granted to any of these app users. */
		excludeAppUserIds?: Array<string> | null;
		/** Exclude app entitlements that have automation enabled. */
		excludeAutomationEnabled?: boolean;
		/** If true, exclude immutable entitlements (e.g., system-managed entitlements that cannot be modified). */
		excludeImmutable?: boolean;
		/** Exclude access profile membership entitlements that cannot be added to a Catalog access profile (Catalog and Hybrid profile memberships). Role profile memberships and all other entitlements are kept. */
		excludeNonRoleProfileMemberships?: boolean;
		/** Exclude entitlements with any of these resource type IDs from results. */
		excludeResourceTypeIds?: Array<string> | null;
		/** Exclude these specific entitlements from results. */
		excludedEntitlementRefs?: Array<ConductoroneC1ApiAppV1AppEntitlementRefInput> | null;
		expandMask?: ConductoroneC1ApiAppV1AppEntitlementExpandMaskInput | null;
		/** Include deleted app entitlements, this includes app entitlements that have a deleted parent object (app, app resource, app resource type) */
		includeDeleted?: boolean;
		/** If true, restrict results to entitlements that have an automation rule configured. */
		isAutomated?: boolean;
		/** Filter results to entitlements where the user has any of these membership types (e.g., member, owner, admin). */
		membershipType?: Array<
			| 'APP_ENTITLEMENT_MEMBERSHIP_TYPE_UNSPECIFIED'
			| 'APP_ENTITLEMENT_MEMBERSHIP_TYPE_MEMBER'
			| 'APP_ENTITLEMENT_MEMBERSHIP_TYPE_OWNER'
			| 'APP_ENTITLEMENT_MEMBERSHIP_TYPE_EXCLUSION'
			| 'APP_ENTITLEMENT_MEMBERSHIP_TYPE_ADMIN'
		> | null;
		/** If true, restrict results to entitlements that have at least one expiring grant. */
		onlyGetExpiring?: boolean;
		/** Filter by users that have an explicit ownership binding to the entitlement. This filter applies to every caller, including administrators. */
		ownerUserIds?: Array<string> | null;
		/** The pageSize where 0 <= pageSize <= 100. Values < 10 will be set to 10. A value of 0 returns the default page size (currently 25) */
		pageSize?: number;
		/** The pageToken field. */
		pageToken?: string;
		/** Search for app entitlements that use any of these policies. */
		policyRefs?: Array<ConductoroneC1ApiPolicyV1PolicyRefInput> | null;
		/** Query the app entitlements with a fuzzy search on display name and description. */
		query?: string;
		/** Filter results to only these specific entitlements. */
		refs?: Array<ConductoroneC1ApiAppV1AppEntitlementRefInput> | null;
		/** Search for app entitlements that are bound to any of these request schemas. */
		requestSchemaIds?: Array<string> | null;
		/** Search for app entitlements that belongs to these resources. */
		resourceIds?: Array<string> | null;
		/** Return entitlements whose resource profile matches at least one entry using ResourceProfileMatch semantics. Honored by Search and SearchCount; ignored by GetSearchTerms and data export. */
		resourceProfileMatches?: Array<ConductoroneC1ApiAppV1ResourceProfileMatchInput> | null;
		/** Filter results to entitlements whose resource types have any of these trait IDs. */
		resourceTraitIds?: Array<string> | null;
		/** Search for app entitlements that are for items with resources types that have matching names. Example names are "group", "role", and "app". */
		resourceTypeIds?: Array<string> | null;
		/** Search for app entitlements with these risk levels. */
		riskLevelIds?: Array<string> | null;
		/** Filter results to entitlements synced from this connector. */
		sourceConnectorId?: string;
	};
	'entitlements.searchAppEntitlementsForAppUser': {
		/** The ID of the app to search entitlements within. */
		app_id: string;
		/** The ID of the app user to search entitlements for. */
		app_user_id: string;
		/** The pageSize field. */
		page_size?: number;
		/** The pageToken field. */
		page_token?: string;
	};
	'entitlements.searchGrants': {
		/** Search for grants contained in any of these apps. */
		appIds?: Array<string> | null;
		/** Search for grants that are granted to any of these app user ids. */
		appUserIds?: Array<string> | null;
		/** Search for grants of an entitlement */
		entitlementRefs?: Array<ConductoroneC1ApiAppV1AppEntitlementRefInput> | null;
		/** Filter for entitlements whose slug is in this list (e.g. "enrollment" for access profiles) */
		entitlementSlugs?: Array<string> | null;
		expandMask?: ConductoroneC1ApiAppV1AppEntitlementExpandMaskInput | null;
		/** The pageSize where 0 <= pageSize <= 100. Values < 10 will be set to 10. A value of 0 returns the default page size (currently 25) */
		pageSize?: number;
		/** The pageToken field. */
		pageToken?: string;
		/** Filter for entitlements with these purposes (e.g., ASSIGNMENT for membership entitlements) */
		purpose?: Array<
			| 'APP_ENTITLEMENT_PURPOSE_VALUE_UNSPECIFIED'
			| 'APP_ENTITLEMENT_PURPOSE_VALUE_ASSIGNMENT'
			| 'APP_ENTITLEMENT_PURPOSE_VALUE_PERMISSION'
			| 'APP_ENTITLEMENT_PURPOSE_VALUE_OWNERSHIP'
		> | null;
		/** Search for grants within a resource. */
		resourceIds?: Array<string> | null;
		/** Search grants for given resource types. */
		resourceTypeIds?: Array<string> | null;
		/** Search for grants of a user */
		userId?: string;
	};
	'entitlements.update': {
		id: string;
		/** The ID of the app that is associated with the app entitlement. */
		app_id: string;
		entitlement?: ConductoroneC1ApiAppV1AppEntitlementInput | null;
		expandMask?: ConductoroneC1ApiAppV1AppEntitlementExpandMaskInput | null;
		/** Flag to indicate that access request defaults, if any are applied to these entitlements, should be overridden. */
		overrideAccessRequestsDefaults?: boolean;
		updateMask?: string | null;
	};
	'resourceTypes.create': {
		/** The ID of the app to create the resource type under. */
		app_id: string;
		/** The display name for the new resource type. */
		displayName: string;
		/** The category of the resource type (e.g., ROLE, GROUP, LICENSE). */
		resourceType:
			| 'ROLE'
			| 'GROUP'
			| 'LICENSE'
			| 'PROJECT'
			| 'CATALOG'
			| 'CUSTOM'
			| 'VAULT'
			| 'PROFILE_TYPE'
			| 'SESSION_POLICY'
			| 'CLAW_AGENT';
	};
	'resourceTypes.delete': {
		/** The ID of the app that owns the resource type. */
		app_id: string;
		/** The ID of the resource type to delete. */
		id: string;
	};
	'resourceTypes.get': {
		/** The appId field. */
		app_id: string;
		/** The id field. */
		id: string;
	};
	'resourceTypes.list': {
		/** The appId field. */
		app_id: string;
		/** The pageSize field. */
		page_size?: number;
		/** The pageToken field. */
		page_token?: string;
	};
	'resourceTypes.update': {
		app_id: string;
		id: string;
		appResourceType?: ConductoroneC1ApiAppV1AppResourceTypeInput | null;
		updateMask?: string | null;
	};
	'resources.create': {
		/** The ID of the app to create the resource under. */
		app_id: string;
		/** The resource type ID that classifies this resource. */
		app_resource_type_id: string;
		/** Bounded key/value metadata bag for IaC marking and customer tags. See .rfcs/object-annotations.md §2. Limits: ≤16 entries; keys 1–128 chars matching ^[A-Za-z][A-Za-z0-9._/-]{0,127}$; values 0–256 chars matching URL-safe ASCII; total serialized ≤4096 bytes. Keys starting with `c1/` are reserved… */
		annotations?: Record<string, string>;
		/** An optional description for the new resource. */
		description?: string;
		/** The display name for the new resource. */
		displayName: string;
		/** If supplied, it's implied that the resource is created before sync and needs to be merged with connector resource. */
		matchBatonId?: string;
		/** C1 user IDs to assign as owners of this resource. */
		resourceOwnerUserIds?: Array<string> | null;
	};
	'resources.delete': {
		/** The ID of the app that owns the resource. */
		app_id: string;
		/** The ID of the resource type that classifies the resource. */
		app_resource_type_id: string;
		/** The ID of the app resource to delete. */
		id: string;
	};
	'resources.get': {
		/** The ID of the app that owns the resource. */
		app_id: string;
		/** The ID of the resource type that classifies this resource. */
		app_resource_type_id: string;
		/** The unique ID of the app resource to retrieve. */
		id: string;
	};
	'resources.list': {
		/** The ID of the app to list resources for. */
		app_id: string;
		/** Optional resource type ID to filter results by. If empty, resources of all types are returned. */
		app_resource_type_id: string;
		/** The maximum number of results to return per page. */
		page_size?: number;
		/** The token for fetching the next page of results. */
		page_token?: string;
	};
	'resources.search': {
		agentStatuses?: Array<
			| 'AGENT_STATUS_UNSPECIFIED'
			| 'AGENT_STATUS_READY'
			| 'AGENT_STATUS_DISABLED'
			| 'AGENT_STATUS_DELETED'
		> | null;
		appId?: string;
		appIds?: Array<string> | null;
		appUserIds?: Array<string> | null;
		credentialTypes?: Array<
			| 'CREDENTIAL_TYPE_UNSPECIFIED'
			| 'CREDENTIAL_TYPE_STATIC_SECRET'
			| 'CREDENTIAL_TYPE_ASYMMETRIC_KEY'
			| 'CREDENTIAL_TYPE_CERTIFICATE'
		> | null;
		direction?:
			| 'SORT_DIRECTION_UNSPECIFIED'
			| 'SORT_DIRECTION_ASC'
			| 'SORT_DIRECTION_DESC';
		excludeDeletedApps?: boolean;
		excludeDeletedResourceBindings?: boolean;
		excludeResourceIds?: Array<string> | null;
		excludeResourceTypeTraitIds?: Array<string> | null;
		nhiTypes?: Array<
			| 'NHI_TYPE_UNSPECIFIED'
			| 'NHI_TYPE_APP_REGISTRATION'
			| 'NHI_TYPE_ASSUMABLE_ROLE'
			| 'NHI_TYPE_MANAGED_IDENTITY'
		> | null;
		ownerUserIds?: Array<string> | null;
		pageSize?: number;
		pageToken?: string;
		query?: string;
		refs?: Array<ConductoroneC1ApiAppV1AppResourceRefInput> | null;
		resourceIds?: Array<string> | null;
		resourceTypeIds?: Array<string> | null;
		resourceTypeTraitIds?: Array<string> | null;
		secretAging?: ConductoroneC1ApiAppV1SecretAgingFilterInput | null;
		sortField?:
			| 'APP_RESOURCE_SORT_FIELD_UNSPECIFIED'
			| 'APP_RESOURCE_SORT_FIELD_SECRET_CREATED_AT'
			| 'APP_RESOURCE_SORT_FIELD_SECRET_EXPIRES_AT'
			| 'APP_RESOURCE_SORT_FIELD_LAST_USED_AT';
		unownedOnly?: boolean;
		withOpenFindings?: boolean;
	};
	'resources.update': {
		/** The app that this resource belongs to. */
		app_id: string;
		/** The resource type that this resource is. */
		app_resource_type_id: string;
		/** The id of the resource. */
		id: string;
		appResource?: ConductoroneC1ApiAppV1AppResourceInput | null;
		expandMask?: ConductoroneC1ApiAppV1AppResourceExpandMaskInput | null;
		updateMask?: string | null;
	};
	'systemLogs.list': {
		/** The pageSize field. */
		pageSize?: number;
		/** The next_page_token from a previous page, or a polling_checkpoint from a previous response when resuming polling. Treat this value as opaque. */
		pageToken?: string;
		/** Resume the stored checkpoint for the requested direction. Omit pageToken, since, until, sinceEventUid, and untilEventUid when using this option. For eligible unfiltered polling, the server saves a checkpoint when it is sent back as pageToken. Saved checkpoints are scoped to the… */
		resumeStoredCheckpoint?: boolean;
		since?: string | null;
		/** The sinceEventUid field. */
		sinceEventUid?: string;
		/** The sortDirection field. */
		sortDirection?:
			| 'SORT_DIRECTION_UNSPECIFIED'
			| 'SORT_DIRECTION_ASC'
			| 'SORT_DIRECTION_DESC';
		until?: string | null;
		/** The untilEventUid field. */
		untilEventUid?: string;
	};
	'tasks.get': {
		/** The id field. */
		id: string;
	};
	'tasks.listAudits': {
		/** When true, only comment events are returned, so a page of page_size holds page_size comments rather than a mix of comments and state-change events. */
		commentsOnly?: boolean;
		/** When true, comment events are excluded from the response and the count, so a page of page_size holds page_size non-comment events. Mutually exclusive with comments_only. */
		excludeComments?: boolean;
		/** When true, events are returned newest-first (descending created_at) instead of the default chronological (ascending) order. */
		newestFirst?: boolean;
		/** The maximum number of audit events to return per page. */
		pageSize?: number;
		/** A pagination token from a previous response to retrieve the next page. */
		pageToken?: string;
		/** References to specific audit events to retrieve. If provided, only these events are returned. */
		refs?: Array<ConductoroneC1ApiTaskV1TaskAuditViewRefInput> | null;
		/** The ID of the task to list audit events for. */
		taskId?: string;
	};
	'tasks.search': {
		/** Only certify tasks reviewing these access profiles. Combined with other filters using AND. */
		accessProfileIds?: Array<string> | null;
		/** Only these access-profile review kinds. Multiple kinds are alternatives; empty means all kinds. */
		accessProfileReviewKinds?: Array<
			| 'ACCESS_PROFILE_REVIEW_KIND_UNSPECIFIED'
			| 'ACCESS_PROFILE_REVIEW_KIND_MEMBERSHIP_CEL'
			| 'ACCESS_PROFILE_REVIEW_KIND_MEMBERSHIP_ENTITLEMENT'
			| 'ACCESS_PROFILE_REVIEW_KIND_MANUAL_ENROLLMENT'
			| 'ACCESS_PROFILE_REVIEW_KIND_EXCLUSION'
			| 'ACCESS_PROFILE_REVIEW_KIND_COMPOSITION'
		> | null;
		/** Search tasks that belong to any of the access reviews included in this list. */
		accessReviewIds?: Array<string> | null;
		/** Search tasks that have any of these account owners. */
		accountOwnerIds?: Array<string> | null;
		/** Search tasks by the account status of the app user subject. */
		accountStatuses?: Array<
			| 'STATUS_UNSPECIFIED'
			| 'STATUS_ENABLED'
			| 'STATUS_DISABLED'
			| 'STATUS_DELETED'
		> | null;
		/** The accountTypes field. */
		accountTypes?: Array<
			| 'APP_USER_TYPE_UNSPECIFIED'
			| 'APP_USER_TYPE_USER'
			| 'APP_USER_TYPE_SERVICE_ACCOUNT'
			| 'APP_USER_TYPE_SYSTEM_ACCOUNT'
		> | null;
		/** Search tasks that have this actor ID. */
		actorId?: string;
		/** Search tasks that have any of these app entitlement IDs. */
		appEntitlementIds?: Array<string> | null;
		/** Search tasks that have any of these app resource IDs. */
		appResourceIds?: Array<string> | null;
		/** Search tasks that have any of these app resource type IDs. */
		appResourceTypeIds?: Array<string> | null;
		/** Search tasks that have any of these app users as subjects. */
		appUserSubjectIds?: Array<string> | null;
		/** Search tasks that have any of these apps as targets. */
		applicationIds?: Array<string> | null;
		/** Search tasks that are currently assigned to this user, or that are closed and were previously approved by this user. */
		assignedOrStepApproverUserId?: string;
		/** Search tasks by List of UserIDs which are currently assigned these Tasks */
		assigneesInIds?: Array<string> | null;
		/** Only stuck tasks with any of these causes. Empty applies no filter. Requires a super admin. */
		attentionCauses?: Array<
			| 'TASK_ATTENTION_CAUSE_UNSPECIFIED'
			| 'TASK_ATTENTION_CAUSE_FAILED'
			| 'TASK_ATTENTION_CAUSE_NO_ASSIGNEE'
			| 'TASK_ATTENTION_CAUSE_WAITING_ON_INTEGRATION'
			| 'TASK_ATTENTION_CAUSE_WAITING_FOR_ACCOUNT'
			| 'TASK_ATTENTION_CAUSE_WAITING_ON_LOCK'
			| 'TASK_ATTENTION_CAUSE_MULTIPLE_APP_ACCOUNTS'
			| 'TASK_ATTENTION_CAUSE_SUBJECT_DELETED'
			| 'TASK_ATTENTION_CAUSE_WAITING_ON_EXTERNAL_TICKET'
		> | null;
		/** Search tasks by certify outcome */
		certifyOutcomes?: Array<
			| 'CERTIFY_OUTCOME_UNSPECIFIED'
			| 'CERTIFY_OUTCOME_CERTIFIED'
			| 'CERTIFY_OUTCOME_DECERTIFIED'
			| 'CERTIFY_OUTCOME_ERROR'
			| 'CERTIFY_OUTCOME_CANCELLED'
			| 'CERTIFY_OUTCOME_WAIT_TIMED_OUT'
		> | null;
		createdAfter?: string | null;
		createdBefore?: string | null;
		/** Search tasks that have this type of step as the current step. */
		currentStep?:
			| 'TASK_SEARCH_CURRENT_STEP_UNSPECIFIED'
			| 'TASK_SEARCH_CURRENT_STEP_APPROVAL'
			| 'TASK_SEARCH_CURRENT_STEP_PROVISION';
		/** Search tasks that are or are not emergency access. */
		emergencyStatus?: 'UNSPECIFIED' | 'ALL' | 'NON_EMERGENCY' | 'EMERGENCY';
		/** Search tasks that do not have any of these app entitlement IDs. */
		excludeAppEntitlementIds?: Array<string> | null;
		/** Search tasks that do not have any of these app resource type IDs. */
		excludeAppResourceTypeIds?: Array<string> | null;
		/** Search tasks that do NOT have any of these apps as targets. */
		excludeApplicationIds?: Array<string> | null;
		/** Exclude Specific TaskIDs from this serach result. */
		excludeIds?: Array<string> | null;
		expandMask?: ConductoroneC1ApiTaskV1TaskExpandMaskInput | null;
		/** Search tasks by grant outcome */
		grantOutcomes?: Array<
			| 'GRANT_OUTCOME_UNSPECIFIED'
			| 'GRANT_OUTCOME_GRANTED'
			| 'GRANT_OUTCOME_DENIED'
			| 'GRANT_OUTCOME_ERROR'
			| 'GRANT_OUTCOME_CANCELLED'
			| 'GRANT_OUTCOME_WAIT_TIMED_OUT'
		> | null;
		includeActedAfter?: string | null;
		/** Whether or not to include deleted tasks. */
		includeDeleted?: boolean;
		/** Search tasks where the user would see this task in the My Work section */
		myWorkUserIds?: Array<string> | null;
		/** When true, only open tasks that are stuck. False applies no filter. Requires a super admin. */
		needsAttention?: boolean;
		olderThanDuration?: string | null;
		/** Search tasks that were created by any of the users in this array. */
		openerIds?: Array<string> | null;
		/** Search tasks that were opened by this user, or that the user is the subject of. */
		openerOrSubjectUserId?: string;
		outcomeAfter?: string | null;
		outcomeBefore?: string | null;
		/** The pageSize where 0 <= pageSize <= 100. Values < 10 will be set to 10. A value of 0 returns the default page size (currently 25) */
		pageSize?: number;
		/** The pageToken field. */
		pageToken?: string;
		/** Filter tasks by pending action status. Only applies when exactly one access_review_id is specified. */
		pendingActionFilter?:
			| 'PENDING_ACTION_FILTER_UNSPECIFIED'
			| 'PENDING_ACTION_FILTER_WITH_PENDING'
			| 'PENDING_ACTION_FILTER_WITHOUT_PENDING';
		/** Search tasks that were acted on by any of these users. */
		previouslyActedOnIds?: Array<string> | null;
		/** Fuzzy search tasks by display name, description, or ID. */
		query?: string;
		/** Query tasks by display name, description, or numeric ID. */
		refs?: Array<ConductoroneC1ApiTaskV1TaskRefInput> | null;
		/** Filter tasks where the current approval step requires an approval reason. */
		requireApprovalReason?: boolean;
		/** Filter tasks where the current approval step requires a denial reason. */
		requireDenialReason?: boolean;
		/** Search tasks by revoke outcome */
		revokeOutcomes?: Array<
			| 'REVOKE_OUTCOME_UNSPECIFIED'
			| 'REVOKE_OUTCOME_REVOKED'
			| 'REVOKE_OUTCOME_DENIED'
			| 'REVOKE_OUTCOME_ERROR'
			| 'REVOKE_OUTCOME_CANCELLED'
			| 'REVOKE_OUTCOME_WAIT_TIMED_OUT'
		> | null;
		/** Sort tasks in a specific order. */
		sortBy?:
			| 'TASK_SEARCH_SORT_BY_UNSPECIFIED'
			| 'TASK_SEARCH_SORT_BY_ACCOUNT'
			| 'TASK_SEARCH_SORT_BY_RESOURCE'
			| 'TASK_SEARCH_SORT_BY_ACCOUNT_OWNER'
			| 'TASK_SEARCH_SORT_BY_REVERSE_TICKET_ID'
			| 'TASK_SEARCH_SORT_BY_TICKET_ID'
			| 'TASK_SEARCH_SORT_BY_CREATED_AT'
			| 'TASK_SEARCH_SORT_BY_REVERSE_CREATED_AT'
			| 'TASK_SEARCH_SORT_BY_APP_RESOURCE_ID_AND_APP_ENTITLEMENT';
		/** Search tasks that have a current policy step of this type */
		stepApprovalTypes?: Array<
			| 'STEP_APPROVAL_TYPE_UNSPECIFIED'
			| 'STEP_APPROVAL_TYPE_USERS'
			| 'STEP_APPROVAL_TYPE_MANAGER'
			| 'STEP_APPROVAL_TYPE_APP_OWNERS'
			| 'STEP_APPROVAL_TYPE_GROUP'
			| 'STEP_APPROVAL_TYPE_SELF'
			| 'STEP_APPROVAL_TYPE_ENTITLEMENT_OWNERS'
			| 'STEP_APPROVAL_TYPE_EXPRESSION'
			| 'STEP_APPROVAL_TYPE_WEBHOOK'
			| 'STEP_APPROVAL_TYPE_RESOURCE_OWNERS'
			| 'STEP_APPROVAL_TYPE_AGENT'
			| 'STEP_APPROVAL_TYPE_ACCESS_PROFILE_OWNERS'
		> | null;
		/** Search tasks where these users are the subject. */
		subjectIds?: Array<string> | null;
		/** Search tasks with this task state. */
		taskStates?: Array<
			'TASK_STATE_UNSPECIFIED' | 'TASK_STATE_OPEN' | 'TASK_STATE_CLOSED'
		> | null;
		/** Search tasks with this task type. This is a oneOf, and needs an object, which can be empty, to sort. */
		taskTypes?: Array<ConductoroneC1ApiTaskV1TaskTypeInput> | null;
		/** The userEmploymentStatuses field. */
		userEmploymentStatuses?: Array<string> | null;
	};
	'users.get': {
		/** The id field. */
		id: string;
	};
	'users.getUserProfileTypes': {
		/** The ID of the user whose profile types are being retrieved. */
		user_id: string;
	};
	'users.list': {
		/** The pageSize field. */
		page_size?: number;
		/** The pageToken field. */
		page_token?: string;
	};
	'users.search': {
		/** Filter for users based on their delegate status. */
		delegateStatus?:
			| 'DELEGATE_STATUS_UNSPECIFIED'
			| 'DELEGATE_STATUS_HAS_DELEGATE'
			| 'DELEGATE_STATUS_NO_DELEGATE';
		/** Filter for users that have any of the delegated user IDs on this list. */
		delegatedUserIds?: Array<string> | null;
		/** Search for users that have any of the departments on this list. */
		departments?: Array<string> | null;
		/** Search for users based on their email (exact match). */
		email?: string;
		/** An array of users IDs to exclude from the results. */
		excludeIds?: Array<string> | null;
		/** Filter to exclude users with these origins. */
		excludeOrigins?: Array<
			| 'USER_ORIGIN_UNSPECIFIED'
			| 'USER_ORIGIN_DIRECTORY'
			| 'USER_ORIGIN_LOCAL'
			| 'USER_ORIGIN_SYSTEM'
		> | null;
		/** An array of types to exclude from the results. */
		excludeTypes?: Array<
			| 'USER_TYPE_UNSPECIFIED'
			| 'USER_TYPE_SYSTEM'
			| 'USER_TYPE_HUMAN'
			| 'USER_TYPE_SERVICE'
			| 'USER_TYPE_AGENT'
		> | null;
		expandMask?: ConductoroneC1ApiUserV1UserExpandMaskInput | null;
		/** Deprecated. Use refs array instead. */
		ids?: Array<string> | null;
		/** Filter for users who are delegates of at least one other user. */
		isDelegate?: boolean;
		/** Search for users that have any of the job titles on this list. */
		jobTitles?: Array<string> | null;
		/** Search for users that have any of the manager IDs on this list. */
		managerIds?: Array<string> | null;
		/** Filter to include only users with these origins. */
		origins?: Array<
			| 'USER_ORIGIN_UNSPECIFIED'
			| 'USER_ORIGIN_DIRECTORY'
			| 'USER_ORIGIN_LOCAL'
			| 'USER_ORIGIN_SYSTEM'
		> | null;
		/** The pageSize where 0 <= pageSize <= 100. Values < 10 will be set to 10. A value of 0 returns the default page size (currently 25) */
		pageSize?: number;
		/** The pageToken field. */
		pageToken?: string;
		/** Query the apps with a fuzzy search on display name and emails. */
		query?: string;
		/** An array of user refs to restrict the return values to by ID. */
		refs?: Array<ConductoroneC1ApiUserV1UserRefInput> | null;
		/** Search for users that have any of the role IDs on this list. */
		roleIds?: Array<string> | null;
		/** Filter to include only users sourced from any of these apps (directories). Each value is an app ID; a user matches when its source_app_ids map contains any of the listed app IDs. Combined with `origins` using OR. */
		sourceAppIds?: Array<string> | null;
		/** Search for users that have any of the statuses on this list. This can only be ENABLED, DISABLED, and DELETED */
		userStatuses?: Array<'UNKNOWN' | 'ENABLED' | 'DISABLED' | 'DELETED'> | null;
	};
};

type ProviderOutputs = {
	'appUsers.list': ConductoroneC1ApiAppV1AppUserServiceListResponse;
	'appUsers.listAppUsersForUser': ConductoroneC1ApiAppV1AppUsersForUserServiceListResponse;
	'appUsers.search': ConductoroneC1ApiAppV1AppUserServiceSearchResponse;
	'appUsers.update': ConductoroneC1ApiAppV1AppUserServiceUpdateResponse;
	'apps.create': ConductoroneC1ApiAppV1CreateAppResponse;
	'apps.delete': ConductoroneC1ApiAppV1DeleteAppResponse;
	'apps.get': ConductoroneC1ApiAppV1GetAppResponse;
	'apps.list': ConductoroneC1ApiAppV1ListAppsResponse;
	'apps.search': ConductoroneC1ApiAppV1SearchAppsResponse;
	'apps.update': ConductoroneC1ApiAppV1UpdateAppResponse;
	'catalogs.create': ConductoroneC1ApiRequestcatalogV1RequestCatalogManagementServiceGetResponse;
	'catalogs.delete': ConductoroneC1ApiRequestcatalogV1RequestCatalogManagementServiceDeleteResponse;
	'catalogs.get': ConductoroneC1ApiRequestcatalogV1RequestCatalogManagementServiceGetResponse;
	'catalogs.list': ConductoroneC1ApiRequestcatalogV1RequestCatalogManagementServiceListResponse;
	'catalogs.listAllEntitlementIdsPerApp': ConductoroneC1ApiRequestcatalogV1RequestCatalogManagementServiceListAllEntitlementIdsPerCatalogResponse;
	'catalogs.listEntitlementsForAccess': ConductoroneC1ApiRequestcatalogV1RequestCatalogManagementServiceListEntitlementsForAccessResponse;
	'catalogs.listEntitlementsPerCatalog': ConductoroneC1ApiRequestcatalogV1RequestCatalogManagementServiceListEntitlementsPerCatalogResponse;
	'catalogs.searchEntitlements': ConductoroneC1ApiRequestcatalogV1RequestCatalogSearchServiceSearchEntitlementsResponse;
	'catalogs.update': ConductoroneC1ApiRequestcatalogV1RequestCatalogManagementServiceGetResponse;
	'entitlements.create': ConductoroneC1ApiAppV1CreateAppEntitlementResponse;
	'entitlements.delete': ConductoroneC1ApiAppV1DeleteAppEntitlementResponse;
	'entitlements.get': ConductoroneC1ApiAppV1GetAppEntitlementResponse;
	'entitlements.list': ConductoroneC1ApiAppV1ListAppEntitlementsResponse;
	'entitlements.listForAppResource': ConductoroneC1ApiAppV1ListAppEntitlementsResponse;
	'entitlements.listForAppUser': ConductoroneC1ApiAppV1ListAppEntitlementsResponse;
	'entitlements.search': ConductoroneC1ApiAppV1AppEntitlementSearchServiceSearchResponse;
	'entitlements.searchAppEntitlementsForAppUser': ConductoroneC1ApiAppV1ListAppEntitlementsResponse;
	'entitlements.searchGrants': ConductoroneC1ApiAppV1AppEntitlementSearchServiceSearchGrantsResponse;
	'entitlements.update': ConductoroneC1ApiAppV1UpdateAppEntitlementResponse;
	'resourceTypes.create': ConductoroneC1ApiAppV1CreateManuallyManagedResourceTypeResponse;
	'resourceTypes.delete': ConductoroneC1ApiAppV1DeleteManuallyManagedResourceTypeResponse;
	'resourceTypes.get': ConductoroneC1ApiAppV1AppResourceTypeServiceGetResponse;
	'resourceTypes.list': ConductoroneC1ApiAppV1AppResourceTypeServiceListResponse;
	'resourceTypes.update': ConductoroneC1ApiAppV1UpdateManuallyManagedResourceTypeResponse;
	'resources.create': ConductoroneC1ApiAppV1CreateManuallyManagedAppResourceResponse;
	'resources.delete': ConductoroneC1ApiAppV1DeleteManuallyManagedAppResourceResponse;
	'resources.get': ConductoroneC1ApiAppV1AppResourceServiceGetResponse;
	'resources.list': ConductoroneC1ApiAppV1AppResourceServiceListResponse;
	'resources.search': ConductoroneC1ApiAppV1SearchAppResourcesResponse;
	'resources.update': ConductoroneC1ApiAppV1AppResourceServiceUpdateResponse;
	'systemLogs.list': ConductoroneC1ApiSystemlogV1SystemLogServiceListEventsResponse;
	'tasks.get': ConductoroneC1ApiTaskV1TaskServiceGetResponse;
	'tasks.listAudits': ConductoroneC1ApiTaskV1TaskAuditListResponse;
	'tasks.search': ConductoroneC1ApiTaskV1TaskSearchResponse;
	'users.get': ConductoroneC1ApiUserV1UserServiceGetResponse;
	'users.getUserProfileTypes': ConductoroneC1ApiUserV1GetUserProfileTypesResponse;
	'users.list': ConductoroneC1ApiUserV1UserServiceListResponse;
	'users.search': ConductoroneC1ApiUserV1SearchUsersResponse;
};

export type ConductoroneOperationOutputs = {
	[Id in keyof ProviderOutputs]:
		| ProviderOutputs[Id]
		| (Id extends (typeof writeOperationIds)[number]
				? {
						ok: true;
						status: number;
						responseVerified?: false;
						response?: unknown;
					}
				: never);
};
