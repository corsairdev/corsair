// Generated from DevCycle's OpenAPI spec (https://api.devcycle.com/swagger.json,
// fetched 2026-12-08); devcycle-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type DevCycleJsonValue =
	| null
	| boolean
	| number
	| string
	| DevCycleJsonValue[]
	| { [key: string]: DevCycleJsonValue | undefined };

export const DEVCYCLE_OPERATION_IDS = [
	'audiences.create',
	'audiences.delete',
	'audiences.get',
	'audiences.getUsage',
	'audiences.list',
	'audiences.patchFilters',
	'audiences.update',
	'changeRequests.apply',
	'changeRequests.cancel',
	'changeRequests.create',
	'changeRequests.get',
	'changeRequests.getLatest',
	'changeRequests.list',
	'changeRequests.listPending',
	'changeRequests.review',
	'changeRequests.submit',
	'customProperties.create',
	'customProperties.delete',
	'customProperties.get',
	'customProperties.list',
	'customProperties.update',
	'dynatrace.deleteEnvironment',
	'dynatrace.get',
	'dynatrace.upsert',
	'environments.create',
	'environments.delete',
	'environments.get',
	'environments.list',
	'environments.sdkKeys.generate',
	'environments.sdkKeys.invalidate',
	'environments.update',
	'evaluations.featureTotals',
	'evaluations.projectTotals',
	'evaluations.projectUniqueUsers',
	'featureConfigurations.list',
	'featureConfigurations.update',
	'features.auditLog.list',
	'features.create',
	'features.createMultiple',
	'features.delete',
	'features.get',
	'features.getStaleness',
	'features.getStaticConfiguration',
	'features.jiraIssues.link',
	'features.jiraIssues.list',
	'features.jiraIssues.unlink',
	'features.list',
	'features.staleness.list',
	'features.update',
	'features.updateStaleness',
	'features.updateStaticConfiguration',
	'features.updateStatus',
	'features.updateSummary',
	'jira.organizationConnection.delete',
	'jira.projectConnection.delete',
	'metricAssociations.create',
	'metricAssociations.delete',
	'metricAssociations.list',
	'metrics.create',
	'metrics.delete',
	'metrics.get',
	'metrics.getResults',
	'metrics.list',
	'metrics.testResults',
	'metrics.update',
	'overrides.listForFeature',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.protectedSettings.update',
	'projects.settings.update',
	'projects.update',
	'variables.create',
	'variables.delete',
	'variables.get',
	'variables.list',
	'variables.update',
	'variables.updateStatus',
	'variations.create',
	'variations.get',
	'variations.list',
	'variations.update',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
] as const;

export type DevCycleOperationId = (typeof DEVCYCLE_OPERATION_IDS)[number];

export type DevCycleAllFilterInput = {
	/** Filter type of this audience */
	type: 'all';
};

export type DevCycleAllowedValueInput = {
	/** Allowed value for the Custom Property, either a string or a number. */
	value: string | number;
	label: string;
};

export type DevCycleAudienceMatchFilterInput = {
	type: 'audienceMatch';
	comparator?: '=' | '!=';
	_audiences?: Array<string>;
};

export type DevCycleAudienceOperatorInput = {
	/** Filters to apply using the "operator" operation */
	filters: Array<
		| DevCycleAllFilterInput
		| DevCycleUserFilterInput
		| DevCycleUserCountryFilterInput
		| DevCycleUserAppVersionFilterInput
		| DevCycleUserPlatformVersionFilterInput
		| DevCycleUserCustomFilterInput
	>;
	/** Operator type if this object represents an operator, and not a filter */
	operator: 'and' | 'or';
};

export type DevCycleAudienceOperatorWithAudienceMatchFilterInput = {
	/** Filters to apply using the "operator" operation */
	filters: Array<
		| DevCycleAllFilterInput
		| DevCycleUserFilterInput
		| DevCycleUserCountryFilterInput
		| DevCycleUserAppVersionFilterInput
		| DevCycleUserPlatformVersionFilterInput
		| DevCycleUserCustomFilterInput
		| DevCycleAudienceMatchFilterInput
	>;
	/** Operator type if this object represents an operator, and not a filter */
	operator: 'and' | 'or';
};

export type DevCycleAudiencePatchActionInput = {
	/** The values to add or remove; required for every filter except the comparators 'exist' and '!exist'. */
	values: Array<string | number | boolean>;
	filterIndex: string;
};

export type DevCycleAudiencePatchInstructionsDtoInput = {
	op: 'addFilterValues' | 'removeFilterValues';
	action: DevCycleAudiencePatchActionInput;
};

export type DevCycleColorSettingsDTOInput = {
	primary: string;
	secondary: string;
};

export type DevCycleCreateMultipleFeatureItemInput = {
	/** Unique key by Project, can be used in the SDK / API to reference by 'key' rather than _id. Must only contain lower-case characters and `_`, `-` or `.`. */
	key: string;
	/** Name of the Feature */
	name: string;
	/** Feature description. */
	description?: string;
	configurations?: { [key: string]: DevCycleUpdateFeatureConfigDtoInput };
	/** Feature type. */
	type?: 'release' | 'experiment' | 'permission' | 'ops';
	/** Feature tags. */
	tags?: Array<string>;
	/** Variation configurations to be used by feature configurations. */
	variations?: Array<DevCycleCreateVariationDtoInput>;
	/** The key of the variation that is used as the control variation for Metrics */
	controlVariation?: string;
	/** Variable definitions to be referenced in variations */
	variables?: Array<DevCycleCreateVariableDtoInput>;
	/** Feature-level settings. */
	settings?: DevCycleFeatureSettingsDtoInput;
	/** SDK Type Visibilty Settings */
	sdkVisibility?: DevCycleFeatureSDKVisibilityDtoInput;
};

export type DevCycleCreateVariableDtoInput = {
	/** Variable name */
	name?: string;
	/** A description of the Variable */
	description?: string;
	/** Unique Variable identifier, can be used in the SDK / API to reference by key rather then ID. Must only contain lower-case characters and `_`, `-` or `.`. */
	key: string;
	/** The ID of the Feature this Variable belongs to */
	_feature?: string;
	/** The type of Variable. Must be one of [String | Boolean | Number | JSON] */
	type: 'String' | 'Boolean' | 'Number' | 'JSON';
	/** Validation schema for variable values */
	validationSchema?: DevCycleVariableValidationEntityInput;
	/** Feature tags. */
	tags?: Array<string>;
};

export type DevCycleCreateVariationDtoInput = {
	/** Unique key by Feature, can be used in the SDK / API to reference by 'key' rather than _id. Must only contain lower-case characters and `_`, `-` or `.`. */
	key: string;
	/** Variation display name. */
	name: string;
	/** A key-value map of variables to their value for this variation */
	variables?: {
		[key: string]:
			| string
			| number
			| boolean
			| Array<DevCycleJsonValue>
			| Record<string, DevCycleJsonValue>;
	};
};

export type DevCycleDynatraceProjectSettingsDTOInput = {
	enabled?: boolean;
	environmentMap?: Record<string, DevCycleJsonValue>;
};

export type DevCycleEdgeDBSettingsDTOInput = {
	enabled: boolean;
};

export type DevCycleEmailSettingsDTOInput = {
	enabled: boolean;
	users: Array<string>;
	frequency: 'weekly' | 'biweekly' | 'monthly';
};

export type DevCycleEnumSchemaInput = {
	allowedValues: Array<DevCycleAllowedValueInput>;
	allowAdditionalValues: boolean;
};

export type DevCycleEnvironmentSettingsInput = {
	/** A unique App Icon URI for a given environment */
	appIconURI?: string;
};

export type DevCycleFeatureApprovalWorkflowDTOInput = {
	enabled: boolean;
	allowPublisherBypass: boolean;
	defaultReviewers: Array<string>;
};

export type DevCycleFeatureSDKVisibilityDtoInput = {
	mobile: boolean;
	client: boolean;
	server: boolean;
};

export type DevCycleFeatureSettingsDtoInput = {
	publicName: string;
	publicDescription: string;
	optInEnabled: boolean;
};

export type DevCycleLifeCycleSettingsDTOInput = {
	disableCodeRefChecks: boolean;
};

export type DevCycleLinkInput = {
	url: string;
	title: string;
};

export type DevCycleObfuscationSettingsDTOInput = {
	enabled: boolean;
	required: boolean;
};

export type DevCycleOptInSettingsDTOInput = {
	title: string;
	description: string;
	enabled: boolean;
	imageURL: string;
	colors: DevCycleColorSettingsDTOInput;
	poweredByAlignment: 'center' | 'left' | 'right' | 'hidden';
};

export type DevCycleProjectSettingsDTOInput = {
	edgeDB: DevCycleEdgeDBSettingsDTOInput;
	optIn: DevCycleOptInSettingsDTOInput;
	sdkTypeVisibility: DevCycleSDKTypeVisibilitySettingsDTOInput;
	lifeCycle: DevCycleLifeCycleSettingsDTOInput;
	obfuscation: DevCycleObfuscationSettingsDTOInput;
	disablePassthroughRollouts: boolean;
	dynatrace: DevCycleDynatraceProjectSettingsDTOInput;
};

export type DevCyclePropertySchemaInput = {
	schemaType?: 'enum';
	required?: boolean;
	enumSchema?: DevCycleEnumSchemaInput;
};

export type DevCycleProtectedProjectSettingsDtoInput = {
	featureApprovalWorkflow: DevCycleFeatureApprovalWorkflowDTOInput;
	staleness: DevCycleStalenessSettingsDTOInput;
};

export type DevCycleReleasedStalenessDTOInput = {
	enabled: boolean;
};

export type DevCycleRolloutInput = {
	/** Rollout start percentage */
	startPercentage?: number;
	/** Type of rollout */
	type: 'schedule' | 'gradual' | 'stepped';
	/** Date to start rollout */
	startDate: string;
	/** Stages of rollout */
	stages?: Array<DevCycleRolloutStageInput>;
};

export type DevCycleRolloutStageInput = {
	/** Target percentage to reach by the step date */
	percentage: number;
	/** Defines the transition into this percentage level */
	type: 'linear' | 'discrete';
	/** Date the target percentage should be fully applied */
	date: string;
};

export type DevCycleSDKTypeVisibilitySettingsDTOInput = {
	enabledInFeatureSettings: boolean;
};

export type DevCycleStalenessSettingsDTOInput = {
	enabled: boolean;
	released: DevCycleReleasedStalenessDTOInput;
	unmodifiedLong: DevCycleUnmodifiedLongStalenessDTOInput;
	unmodifiedShort: DevCycleUnmodifiedShortStalenessDTOInput;
	unused: DevCycleUnusedStalenessDTOInput;
	email: DevCycleEmailSettingsDTOInput;
};

export type DevCycleTargetAudienceInput = {
	/** Audience display name, must be set for project-level audiences. */
	name?: string;
	/** Audience filters, describing logic for segmenting users */
	filters: DevCycleAudienceOperatorWithAudienceMatchFilterInput;
};

export type DevCycleTargetDistributionInput = {
	/** Distribution percentage for the variation */
	percentage: number;
	/** Variation ID or key from `feature.variations` */
	_variation: string;
};

export type DevCycleUnmodifiedLongStalenessDTOInput = {
	enabled: boolean;
};

export type DevCycleUnmodifiedShortStalenessDTOInput = {
	enabled: boolean;
};

export type DevCycleUnusedStalenessDTOInput = {
	enabled: boolean;
};

export type DevCycleUpdateFeatureConfigDtoInput = {
	/** Status of the Feature Configuration */
	status?: 'active' | 'inactive';
	/** The targets to evaluate what variation a user should be delivered */
	targets?: Array<DevCycleUpdateTargetDtoInput>;
};

export type DevCycleUpdateFeatureSummaryDtoInput = {
	/** Auth0 maintainers of the feature */
	maintainers?: Array<string>;
	/** Array of links associated with the feature */
	links?: Array<DevCycleLinkInput>;
	markdown?: string;
};

export type DevCycleUpdateTargetDtoInput = {
	/** A unique Target ID */
	_id?: string;
	/** Target name */
	name?: string;
	/** Rollout sub-document describing how a Target's audience is rolled out */
	rollout?: DevCycleRolloutInput;
	/** Specifies variation distribution percentages for features */
	distribution: Array<DevCycleTargetDistributionInput>;
	/** Audience model describing target segmentation. */
	audience: DevCycleTargetAudienceInput;
};

export type DevCycleUpdateVariationDtoInput = {
	/** Unique key by Feature, can be used in the SDK / API to reference by 'key' rather than _id. Must only contain lower-case characters and `_`, `-` or `.`. */
	key: string;
	/** Variation display name. */
	name: string;
	/** A key-value map of variables to their value for this variation */
	variables?: {
		[key: string]:
			| string
			| number
			| boolean
			| Array<DevCycleJsonValue>
			| Record<string, DevCycleJsonValue>;
	};
	_id?: string;
};

export type DevCycleUserAppVersionFilterInput = {
	/** Comparator to use */
	comparator: '=' | '!=' | '>' | '>=' | '<' | '<=' | 'exist' | '!exist';
	/** An array of values is required for all filters except when the comparator is 'exist' or '!exist' */
	values?: Array<string>;
	/** Filter type of this audience */
	type: 'user';
	/** Sub type of this filter */
	subType: 'appVersion';
};

export type DevCycleUserCountryFilterInput = {
	/** Sub type of this filter */
	subType: 'country';
	/** Comparator to use */
	comparator:
		| '='
		| '!='
		| 'exist'
		| '!exist'
		| 'contain'
		| '!contain'
		| 'startWith'
		| '!startWith'
		| 'endWith'
		| '!endWith';
	/** An array of values is required for all filters except when the comparator is 'exist' or '!exist' */
	values?: Array<string>;
	/** Filter type of this audience */
	type: 'user';
};

export type DevCycleUserCustomFilterInput = {
	/** Comparator to use */
	comparator:
		| '='
		| '!='
		| '>'
		| '>='
		| '<'
		| '<='
		| 'exist'
		| '!exist'
		| 'contain'
		| '!contain'
		| 'startWith'
		| '!startWith'
		| 'endWith'
		| '!endWith';
	/** Data Key used for custom data */
	dataKey: string;
	/** Data Key Type used for custom data */
	dataKeyType: 'String' | 'Boolean' | 'Number';
	/** The values to compare with; required for every comparator except 'exist' and '!exist'. */
	values?: Array<string | number | boolean>;
	/** Filter type of this audience */
	type: 'user';
	/** Sub type of this filter */
	subType: 'customData';
};

export type DevCycleUserFilterInput = {
	/** Sub type of this filter */
	subType: 'user_id' | 'email' | 'platform' | 'deviceModel';
	/** Comparator to use */
	comparator:
		| '='
		| '!='
		| 'exist'
		| '!exist'
		| 'contain'
		| '!contain'
		| 'startWith'
		| '!startWith'
		| 'endWith'
		| '!endWith';
	/** An array of values is required for all filters except when the comparator is 'exist' or '!exist' */
	values?: Array<string>;
	/** Filter type of this audience */
	type: 'user';
};

export type DevCycleUserPlatformVersionFilterInput = {
	/** Comparator to use */
	comparator: '=' | '!=' | '>' | '>=' | '<' | '<=' | 'exist' | '!exist';
	/** An array of values is required for all filters except when the comparator is 'exist' or '!exist' */
	values?: Array<string>;
	/** Filter type of this audience */
	type: 'user';
	/** Sub type of this filter */
	subType: 'appVersion';
};

export type DevCycleVariableValidationEntityInput = {
	schemaType: Record<string, DevCycleJsonValue>;
	enumValues?: Record<string, DevCycleJsonValue>;
	regexPattern?: string;
	jsonSchema?: string;
	description: string;
	exampleValue: Record<string, DevCycleJsonValue>;
};

export type DevCycleAPIKey = Record<string, DevCycleJsonValue>;

export type DevCycleAllFilter = {
	/** Filter type of this audience */
	type?: string | null;
};

export type DevCycleAllowedValue = {
	/** Allowed value for the Custom Property, either a string or a number. */
	value?: (string | number) | null;
	label?: string | null;
};

export type DevCycleAudience = {
	/** Audience display name, must be set for project-level audiences. */
	name?: string | null;
	/** Audience unique project-level key, must be set for project-level audiences. Must only contain lower-case characters and `_`, `-` or `.`. */
	key?: string | null;
	/** Audience description. */
	description?: string | null;
	/** A unique Audience ID */
	_id?: string | null;
	/** The Project owning the Audience */
	_project?: string | null;
	/** Audience filters, describing logic for segmenting users */
	filters?: DevCycleAudienceOperator | null;
	/** Source that created the Audience */
	source?: string | null;
	/** User who created the Audience */
	_createdBy?: string | null;
	/** The date the feature was created */
	createdAt?: string | null;
	/** The date the feature was last updated */
	updatedAt?: string | null;
	/** Tags to organize project-level audiences on the dashboard */
	tags?: Array<string> | null;
	/** Readonly state based on the Users Permission to modify the Audience */
	readonly?: boolean | null;
	/** Whether the audience is in use by a feature */
	hasUsage?: boolean | null;
};

export type DevCycleAudienceEnvironments = Record<string, DevCycleJsonValue>;

export type DevCycleAudienceFeature = {
	key?: string | null;
	name?: string | null;
	id?: string | null;
	environments?: DevCycleAudienceEnvironments | null;
};

export type DevCycleAudienceMatchFilter = {
	type?: string | null;
	comparator?: string | null;
	_audiences?: Array<string> | null;
};

export type DevCycleAudienceOperator = {
	/** Filters to apply using the "operator" operation */
	filters?: Array<
		| DevCycleAllFilter
		| DevCycleUserFilter
		| DevCycleUserCountryFilter
		| DevCycleUserAppVersionFilter
		| DevCycleUserPlatformVersionFilter
		| DevCycleUserCustomFilter
	> | null;
	/** Operator type if this object represents an operator, and not a filter */
	operator?: string | null;
};

export type DevCycleAudienceOperatorWithAudienceMatchFilter = {
	/** Filters to apply using the "operator" operation */
	filters?: Array<
		| DevCycleAllFilter
		| DevCycleUserFilter
		| DevCycleUserCountryFilter
		| DevCycleUserAppVersionFilter
		| DevCycleUserPlatformVersionFilter
		| DevCycleUserCustomFilter
		| DevCycleAudienceMatchFilter
	> | null;
	/** Operator type if this object represents an operator, and not a filter */
	operator?: string | null;
};

export type DevCycleAudienceUsage = {
	features?: Array<DevCycleAudienceFeature> | null;
};

export type DevCycleAuditLogEntity = {
	date?: string | null;
	a0_user?: string | null;
	changes?: Array<Record<string, DevCycleJsonValue>> | null;
};

export type DevCycleColorSettings = {
	primary?: string | null;
	secondary?: string | null;
};

export type DevCycleCustomProperty = {
	/** Display name for Custom Property. */
	name?: string | null;
	/** Auto generated key to be used by the API to reference by 'key' rather then _id for CRUD operations. Must only contain lower-case characters and `_`, `-` or `.`. */
	key?: string | null;
	/** A unique CustomProperty ID */
	_id?: string | null;
	/** The Project owning the Custom Property */
	_project?: string | null;
	/** ID of the User who created the project */
	_createdBy?: string | null;
	/** Custom Property key, must be unique by Project. Only to be used by the SDKs to reference the Custom Property.. */
	propertyKey?: string | null;
	/** The Custom Property type */
	type?: string | null;
	/** The date the Project was created */
	createdAt?: string | null;
	/** The date the Project was last updated */
	updatedAt?: string | null;
	/** Schema definition for the custom property. */
	schema?: DevCyclePropertySchema | null;
	/** Whether the custom property is in use by a feature */
	hasUsage?: boolean | null;
};

export type DevCycleDataPoint = {
	/** Date of this data point */
	date?: string | null;
	/** Mapping of variation (variation1, variation2 etc.) to result value in that variation */
	values?: DevCycleVariationValues | null;
};

export type DevCycleDynatraceEnvironment = {
	dynatraceEnvironmentId?: string | null;
	accessToken?: string | null;
	environmentUrl?: string | null;
	projects?: Array<DevCycleProject> | null;
};

export type DevCycleDynatraceIntegration = {
	environments?: Array<DevCycleDynatraceEnvironment> | null;
};

export type DevCycleDynatraceProjectSettings = {
	enabled?: boolean | null;
	environmentMap?: Record<string, DevCycleJsonValue> | null;
};

export type DevCycleEdgeDBSettings = {
	enabled?: boolean | null;
};

export type DevCycleEnumSchema = {
	allowedValues?: Array<DevCycleAllowedValue> | null;
	allowAdditionalValues?: boolean | null;
};

export type DevCycleEnvironment = {
	/** A unique display name */
	name?: string | null;
	/** Unique Environment identifier, can be used in the SDK / API to reference by key rather than ID. Must only contain lower-case characters and `_`, `-` or `.`. */
	key?: string | null;
	/** Environment description. */
	description?: string | null;
	/** Environment display color, used to highlight different environments on the dashboard. Must use Hex color code. */
	color?: string | null;
	/** A unique Environment ID */
	_id?: string | null;
	/** The Project owning the Environment */
	_project?: string | null;
	/** The environment type */
	type?: string | null;
	/** ID of the User who created the Environment. */
	_createdBy?: string | null;
	/** The date the Environment was created */
	createdAt?: string | null;
	/** The date the Environment was last updated */
	updatedAt?: string | null;
	/** SDK Keys for mobile SDKs / client SDKs / server SDKs. Multiple keys can be created to allow for key rotation. */
	sdkKeys?: DevCycleSDKKeys | null;
	/** Environment based settings */
	settings?: DevCycleEnvironmentSettings | null;
	/** Controls whether the environment is editable for a given user */
	readonly?: boolean | null;
};

export type DevCycleEnvironmentSettings = {
	/** A unique App Icon URI for a given environment */
	appIconURI?: string | null;
};

export type DevCycleFeature = {
	/** A unique Feature ID */
	_id?: string | null;
	/** The Project owning the Feature */
	_project?: string | null;
	/** Source that created the Feature */
	source?: string | null;
	/** Status of the Feature */
	status?: string | null;
	/** The Feature type */
	type?: string | null;
	/** Name of the Feature */
	name?: string | null;
	/** Unique key by Project, can be used in the SDK / API to reference by 'key' rather than _id. Must only contain lower-case characters and `_`, `-` or `.`. */
	key?: string | null;
	/** Feature description. */
	description?: string | null;
	/** ID of the User who created the Feature */
	_createdBy?: string | null;
	/** The date the Feature was created */
	createdAt?: string | null;
	/** The date the Feature was last updated */
	updatedAt?: string | null;
	/** The date the Feature had an update that impacted production targeting */
	prodTargetingUpdatedAt?: string | null;
	/** Variation configurations to be used by feature configurations. */
	variations?: Array<DevCycleVariation> | null;
	/** The key of the variation that is used as the control variation for Metrics */
	controlVariation?: string | null;
	/** The key of the variation that is set when the Feature's status is set to complete */
	staticVariation?: string | null;
	/** Variable definitions to be referenced in variations */
	variables?: Array<DevCycleVariable> | null;
	/** Tags to organize Features on the dashboard */
	tags?: Array<string> | null;
	/** A link to the feature on LaunchDarkly if it has importedByLD type */
	ldLink?: string | null;
	/** Controls whether the feature is editable for a given user */
	readonly?: boolean | null;
	/** Defines feature-level settings */
	settings?: DevCycleFeatureSettings | null;
	/** SDK Type visibility settings to filter features by platform */
	sdkVisibility?: DevCycleFeatureSDKVisibility | null;
	/** An array of targeting configurations for the associated environments */
	configurations?: Array<DevCycleFeatureConfig> | null;
	/** Most recent audit log entry for this feature Only included in response if includeLatestUpdate query param is true */
	latestUpdate?: DevCycleAuditLogEntity | null;
	/** Pending change requests for this Feature */
	changeRequests?: Array<Record<string, DevCycleJsonValue>> | null;
	/** The staleness of the feature */
	staleness?: DevCycleFeatureStaleness | null;
	/** Custom status reference for this feature */
	customStatus?: DevCycleFeatureCustomStatus | null;
	/** Summary details for dashboard */
	summary?: DevCycleFeatureSummary | null;
};

export type DevCycleFeatureApprovalWorkflowSettings = {
	enabled?: boolean | null;
	allowPublisherBypass?: boolean | null;
	defaultReviewers?: Array<string> | null;
};

export type DevCycleFeatureChangeRequest = {
	/** A unique Feature ID */
	_id?: string | null;
	/** The Project owning the Feature Change Request */
	_project?: string | null;
	/** Change Transaction model mongo _id. */
	_baseFeatureSnapshot?: string | null;
	/** The Feature with requested changes */
	_feature?: string | null;
	/** Status of the Feature */
	status?: string | null;
	changes?: Array<Record<string, DevCycleJsonValue>> | null;
	/** Describes the type of requested change to a feature. example: 'featureUpdate' */
	operation?: string | null;
	/** Change Request Description */
	description?: string | null;
	/** a0 users who are requested to review the change */
	reviewers?: DevCycleReviewers | null;
	/** Current Reviewes for the change request */
	reviews?: Array<DevCycleReviewReason> | null;
	/** ID of the User who created the Feature */
	_createdBy?: string | null;
	/** ID of the User who last updated the Feature */
	_updatedBy?: string | null;
	/** The date the Feature was created */
	createdAt?: string | null;
	/** The date the Feature was last updated */
	updatedAt?: string | null;
};

export type DevCycleFeatureChangeRequestSummary = {
	/** A unique Feature ID */
	_id?: string | null;
	/** The Project owning the Feature Change Request */
	_project?: string | null;
	/** The Feature with requested changes */
	_feature?: string | null;
	/** Status of the Feature */
	status?: string | null;
	/** Describes the type of requested change to a feature. example: 'featureUpdate' */
	operation?: string | null;
	/** Change Request Description */
	description?: string | null;
	/** a0 users who are requested to review the change */
	reviewers?: DevCycleReviewers | null;
	/** Current Reviewes for the change request */
	reviews?: Array<DevCycleReviewReason> | null;
	/** ID of the User who created the Feature */
	_createdBy?: string | null;
	/** ID of the User who last updated the Feature */
	_updatedBy?: string | null;
	/** The date the Feature was created */
	createdAt?: string | null;
	/** The date the Feature was last updated */
	updatedAt?: string | null;
	feature?: DevCycleFeatureDetails | null;
};

export type DevCycleFeatureConfig = {
	/** ID of the Feature owning the Configuration */
	_feature?: string | null;
	/** ID of the Environment owning the Configuration */
	_environment?: string | null;
	/** User who created the Feature Configuration */
	_createdBy?: string | null;
	/** Status of the Feature Configuration */
	status?: string | null;
	/** Date the Feature Configuration was started */
	startedAt?: string | null;
	/** The date the Feature Configuration was last updated */
	updatedAt?: string | null;
	/** The targets to evaluate what variation a user should be delivered */
	targets?: Array<DevCycleTarget> | null;
	/** Controls whether the feature configuration is editable for a given user */
	readonly?: boolean | null;
	/** Flag to indicate if the Feature owning the configuration has been marked as complete. If true, the user targeting rules are ignored and the static variation is always used. */
	hasStaticConfig?: boolean | null;
};

export type DevCycleFeatureCustomStatus = {
	/** Custom status ID reference */
	_status?: string | null;
	/** Timestamp when the custom status was last updated */
	updatedAt?: string | null;
};

export type DevCycleFeatureDataPoint = {
	/** Mapping of evaluation variation (variation1, variation2 etc.) to number of evaluations in that variation */
	values?: Record<string, DevCycleJsonValue> | null;
	/** Date of this data point */
	date?: string | null;
};

export type DevCycleFeatureDetails = {
	key?: string | null;
	name?: string | null;
	id?: string | null;
};

export type DevCycleFeatureOverrides = {
	overrides?: { [key: string]: Array<DevCycleOverride> } | null;
	uniqueTeamMembers?: number | null;
};

export type DevCycleFeatureSDKVisibility = {
	mobile?: boolean | null;
	client?: boolean | null;
	server?: boolean | null;
};

export type DevCycleFeatureSDKVisibilityDto = {
	mobile?: boolean | null;
	client?: boolean | null;
	server?: boolean | null;
};

export type DevCycleFeatureSettings = {
	publicName?: string | null;
	publicDescription?: string | null;
	optInEnabled?: boolean | null;
};

export type DevCycleFeatureSettingsDto = {
	publicName?: string | null;
	publicDescription?: string | null;
	optInEnabled?: boolean | null;
};

export type DevCycleFeatureStaleness = Record<string, DevCycleJsonValue>;

export type DevCycleFeatureStalenessEntity = {
	/** Feature key */
	key?: string | null;
	/** Feature name */
	name?: string | null;
	/** Feature ID */
	_feature?: string | null;
	/** Staleness status */
	stale?: boolean | null;
	/** Last updated at */
	updatedAt?: string | null;
	/** If the Feature's staleness is disabled */
	disabled?: boolean | null;
	/** Snooze staleness until date specified */
	snoozedUntil?: string | null;
	/** Reason for staleness */
	reason?: string | null;
	/** Miscellaneous metadata */
	metaData?: Record<string, DevCycleJsonValue> | null;
};

export type DevCycleFeatureSummary = {
	/** Auth0 maintainers of this feature */
	maintainers?: Array<string> | null;
	links?: Array<DevCycleLink> | null;
	markdown?: string | null;
};

export type DevCycleJiraIssueLink = {
	issueId?: string | null;
};

export type DevCycleLifeCycleSettings = {
	disableCodeRefChecks?: boolean | null;
};

export type DevCycleLink = {
	url?: string | null;
	title?: string | null;
};

export type DevCycleMetric = {
	/** Name of the Metric */
	name?: string | null;
	/** Unique key by Project, can be used in the SDK / API to reference by 'key' rather than _id. Must only contain lower-case characters and `_`, `-` or `.`. */
	key?: string | null;
	/** Metric description. */
	description?: string | null;
	/** A unique Metric ID */
	_id?: string | null;
	/** The Project owning the Metric */
	_project?: string | null;
	/** Source that created the Metric */
	source?: string | null;
	/** Event associated with metric */
	event?: string | null;
	/** Metric dimension */
	dimension?: string | null;
	/** Indicates whether the metric is optimized for increase or decreasae */
	optimize?: string | null;
	/** The date the Metric was created */
	createdAt?: string | null;
	/** The date the Metric was last updated */
	updatedAt?: string | null;
};

export type DevCycleMetricAssociation = {
	_project?: string | null;
	feature?: DevCycleFeature | null;
	metric?: DevCycleMetric | null;
	createdAt?: string | null;
};

export type DevCycleMetricResult = {
	result?: DevCycleResult | null;
	/** Whether this result came from a cache or a live result */
	cached?: boolean | null;
	/** Date which these results are up-to-date with */
	updatedAt?: string | null;
};

export type DevCycleObfuscationSettings = {
	enabled?: boolean | null;
	required?: boolean | null;
};

export type DevCycleOptInSettings = {
	enabled?: boolean | null;
	title?: string | null;
	description?: string | null;
	imageURL?: string | null;
	colors?: DevCycleColorSettings | null;
	poweredByAlignment?: Record<string, DevCycleJsonValue> | null;
};

export type DevCycleOverride = {
	_project?: string | null;
	_environment?: string | null;
	_feature?: string | null;
	_variation?: string | null;
	dvcUserId?: string | null;
	createdAt?: number | null;
	updatedAt?: number | null;
	a0_user?: string | null;
};

export type DevCycleProject = {
	/** A unique Project ID */
	_id?: string | null;
	/** ID of the Organization owning the Project */
	_organization?: string | null;
	/** ID of the User who created the project */
	_createdBy?: string | null;
	/** Project name */
	name?: string | null;
	/** A unique key to identify the Project */
	key?: string | null;
	/** A description of the Project */
	description?: string | null;
	/** Project display color, used to highlight different projects on the dashboard. Must use Hex color code. */
	color?: string | null;
	settings?: DevCycleProjectSettings | null;
	/** The date the Project was created */
	createdAt?: string | null;
	/** The date the Project was last updated */
	updatedAt?: string | null;
	/** Boolean tracking whether this project has a jira integration set up */
	hasJiraIntegration?: boolean | null;
	/** Describe if a project has ever received code usages for any variable */
	hasReceivedCodeUsages?: boolean | null;
	/** Boolean indicating whether a user config has been fetched for this project */
	hasUserConfigFetch?: boolean | null;
	/** Jira project base url, if the integration is defined */
	jiraBaseUrl?: string | null;
	/** Controls whether the feature is editable for a given user */
	readonly?: boolean | null;
	/** Edge Config Connections for the project */
	vercelEdgeConfigConnections?: Array<DevCycleVercelEdgeConfigConnection> | null;
};

export type DevCycleProjectDataPoint = {
	/** Date of this datapoint */
	date?: string | null;
	/** Number of variable evaluations across the whole project for this data point, grouped by user */
	value?: number | null;
};

export type DevCycleProjectSettings = {
	edgeDB?: DevCycleEdgeDBSettings | null;
	optIn?: DevCycleOptInSettings | null;
	sdkTypeVisibility?: DevCycleSDKTypeVisibilitySettings | null;
	lifeCycle?: DevCycleLifeCycleSettings | null;
	obfuscation?: DevCycleObfuscationSettings | null;
	featureApprovalWorkflow?: DevCycleFeatureApprovalWorkflowSettings | null;
	disablePassthroughRollouts?: boolean | null;
	staleness?: DevCycleStalenessSettings | null;
	dynatrace?: DevCycleDynatraceProjectSettings | null;
};

export type DevCyclePropertySchema = {
	schemaType?: string | null;
	required?: boolean | null;
	enumSchema?: DevCycleEnumSchema | null;
};

export type DevCycleReleasedStalenessSettings = {
	enabled?: boolean | null;
};

export type DevCycleResult = {
	dataSeries?: Array<DevCycleDataPoint> | null;
	variations?: Array<DevCycleVariationResult> | null;
};

export type DevCycleResultEvaluationsByHourDto = {
	result?: DevCycleResultWithFeatureData | null;
	/** Whether this result came from a cache or a live result */
	cached?: boolean | null;
	/** Date which these results are up-to-date with */
	updatedAt?: string | null;
};

export type DevCycleResultProjectEvaluationsByHourDto = {
	result?: DevCycleResultsWithProjectData | null;
	/** Whether this result came from a cache or a live result */
	cached?: boolean | null;
	/** Date which these results are up-to-date with */
	updatedAt?: string | null;
};

export type DevCycleResultWithFeatureData = {
	evaluations?: Array<DevCycleFeatureDataPoint> | null;
};

export type DevCycleResultsWithProjectData = {
	evaluations?: Array<DevCycleProjectDataPoint> | null;
};

export type DevCycleReviewReason = Record<string, DevCycleJsonValue>;

export type DevCycleReviewers = Record<string, DevCycleJsonValue>;

export type DevCycleRollout = {
	/** Rollout start percentage */
	startPercentage?: number | null;
	/** Type of rollout */
	type?: string | null;
	/** Date to start rollout */
	startDate?: string | null;
	/** Stages of rollout */
	stages?: Array<DevCycleRolloutStage> | null;
};

export type DevCycleRolloutStage = {
	/** Target percentage to reach by the step date */
	percentage?: number | null;
	/** Defines the transition into this percentage level */
	type?: string | null;
	/** Date the target percentage should be fully applied */
	date?: string | null;
};

export type DevCycleSDKKeys = {
	mobile?: Array<DevCycleAPIKey> | null;
	client?: Array<DevCycleAPIKey> | null;
	server?: Array<DevCycleAPIKey> | null;
};

export type DevCycleSDKTypeVisibilitySettings = {
	enabledInFeatureSettings?: boolean | null;
};

export type DevCycleStalenessEmailSettings = {
	enabled?: boolean | null;
	frequency?: string | null;
	users?: Array<string> | null;
	lastNotification?: string | null;
};

export type DevCycleStalenessSettings = {
	enabled?: boolean | null;
	released?: DevCycleReleasedStalenessSettings | null;
	unmodifiedLong?: DevCycleUnmodifiedLongStalenessSettings | null;
	unmodifiedShort?: DevCycleUnmodifiedShortStalenessSettings | null;
	unused?: DevCycleUnusedStalenessSettings | null;
	email?: DevCycleStalenessEmailSettings | null;
};

export type DevCycleStaticConfiguration = {
	/** Unique key by Project, can be used in the SDK / API to reference by 'key' rather than _id. Must only contain lower-case characters and `_`, `-` or `.`. */
	key?: string | null;
	/** Name of the Feature */
	name?: string | null;
	/** Feature description. */
	description?: string | null;
	/** The static value of each variable in the feature */
	variables?: Record<string, DevCycleJsonValue> | null;
	/** The status of the configuration in each environment */
	environments?: Record<string, DevCycleJsonValue> | null;
	/** Controls whether the static configuration is editable for a given user */
	readonly?: boolean | null;
	/** Feature type. */
	type?: string | null;
	/** Feature tags. */
	tags?: Array<string> | null;
	/** The key of the variation that is used as the control variation for Metrics */
	controlVariation?: string | null;
	/** Feature-level settings. */
	settings?: DevCycleFeatureSettingsDto | null;
	/** SDK Type Visibilty Settings */
	sdkVisibility?: DevCycleFeatureSDKVisibilityDto | null;
	staleness?: Record<string, DevCycleJsonValue> | null;
	summary?: DevCycleUpdateFeatureSummaryDto | null;
};

export type DevCycleTarget = {
	/** A unique Target ID */
	_id?: string | null;
	/** Target name */
	name?: string | null;
	/** Audience model describing target segmentation. */
	audience?: DevCycleTargetAudience | null;
	/** Rollout sub-document describing how a Target's audience is rolled out */
	rollout?: DevCycleRollout | null;
	/** Specifies variation distribution percentages for features */
	distribution?: Array<DevCycleTargetDistribution> | null;
	/** String to bucket users into a specific variation */
	bucketingKey?: string | null;
};

export type DevCycleTargetAudience = {
	/** Audience display name, must be set for project-level audiences. */
	name?: string | null;
	/** Audience filters, describing logic for segmenting users */
	filters?: DevCycleAudienceOperatorWithAudienceMatchFilter | null;
};

export type DevCycleTargetDistribution = {
	/** Distribution percentage for the variation */
	percentage?: number | null;
	/** Variation ID or key from `feature.variations` */
	_variation?: string | null;
};

export type DevCycleUnmodifiedLongStalenessSettings = {
	enabled?: boolean | null;
};

export type DevCycleUnmodifiedShortStalenessSettings = {
	enabled?: boolean | null;
};

export type DevCycleUnusedStalenessSettings = {
	enabled?: boolean | null;
};

export type DevCycleUpdateFeatureSummaryDto = {
	/** Auth0 maintainers of the feature */
	maintainers?: Array<string> | null;
	/** Array of links associated with the feature */
	links?: Array<DevCycleLink> | null;
	markdown?: string | null;
};

export type DevCycleUserAppVersionFilter = {
	/** Comparator to use */
	comparator?: string | null;
	/** An array of values is required for all filters except when the comparator is 'exist' or '!exist' */
	values?: Array<string> | null;
	/** Filter type of this audience */
	type?: string | null;
	/** Sub type of this filter */
	subType?: string | null;
};

export type DevCycleUserCountryFilter = {
	/** Sub type of this filter */
	subType?: string | null;
	/** Comparator to use */
	comparator?: string | null;
	/** An array of values is required for all filters except when the comparator is 'exist' or '!exist' */
	values?: Array<string> | null;
	/** Filter type of this audience */
	type?: string | null;
};

export type DevCycleUserCustomFilter = {
	/** Comparator to use */
	comparator?: string | null;
	/** Data Key used for custom data */
	dataKey?: string | null;
	/** Data Key Type used for custom data */
	dataKeyType?: string | null;
	/** The values to compare with; required for every comparator except 'exist' and '!exist'. */
	values?: Array<string | number | boolean> | null;
	/** Filter type of this audience */
	type?: string | null;
	/** Sub type of this filter */
	subType?: string | null;
};

export type DevCycleUserFilter = {
	/** Sub type of this filter */
	subType?: string | null;
	/** Comparator to use */
	comparator?: string | null;
	/** An array of values is required for all filters except when the comparator is 'exist' or '!exist' */
	values?: Array<string> | null;
	/** Filter type of this audience */
	type?: string | null;
};

export type DevCycleUserPlatformVersionFilter = {
	/** Comparator to use */
	comparator?: string | null;
	/** An array of values is required for all filters except when the comparator is 'exist' or '!exist' */
	values?: Array<string> | null;
	/** Filter type of this audience */
	type?: string | null;
	/** Sub type of this filter */
	subType?: string | null;
};

export type DevCycleVariable = {
	/** Variable name */
	name?: string | null;
	/** A description of the Variable */
	description?: string | null;
	/** Unique Variable identifier, can be used in the SDK / API to reference by key rather then ID. Must only contain lower-case characters and `_`, `-` or `.`. */
	key?: string | null;
	/** A unique Variable ID */
	_id?: string | null;
	/** The ID of the Project this Variable belongs to */
	_project?: string | null;
	/** The ID of the Feature this Variable belongs to */
	_feature?: string | null;
	/** The type of Variable. Must be one of [String | Boolean | Number | JSON] */
	type?: string | null;
	/** The status of a Variable. Must be one of [active | archived] */
	status?: string | null;
	/** The system that was used for the creation of the Variable. */
	source?: string | null;
	/** ID of the User who created the Variable. */
	_createdBy?: string | null;
	/** The date the Variable was created */
	createdAt?: string | null;
	/** The date the Variable was last updated */
	updatedAt?: string | null;
	/** Validation schema for variable values */
	validationSchema?: DevCycleVariableValidationEntity | null;
	/** Boolean indicating if the variable is intended to be long-lived within a feature */
	persistent?: boolean | null;
	/** Tags to organize Variables on the dashboard */
	tags?: Array<string> | null;
};

export type DevCycleVariableValidationEntity = {
	schemaType?: Record<string, DevCycleJsonValue> | null;
	enumValues?: Record<string, DevCycleJsonValue> | null;
	regexPattern?: string | null;
	jsonSchema?: string | null;
	description?: string | null;
	exampleValue?: Record<string, DevCycleJsonValue> | null;
};

export type DevCycleVariation = {
	/** Unique key by Feature, can be used in the SDK / API to reference by 'key' rather than _id. Must only contain lower-case characters and `_`, `-` or `.`. */
	key?: string | null;
	/** Variation display name. */
	name?: string | null;
	/** A key-value map of variables to their value for this variation */
	variables?: {
		[key: string]:
			| string
			| number
			| boolean
			| Array<DevCycleJsonValue>
			| Record<string, DevCycleJsonValue>;
	} | null;
	/** A unique Variation ID */
	_id?: string | null;
};

export type DevCycleVariationResult = {
	key?: string | null;
	name?: string | null;
	numerator?: number | null;
	denominator?: number | null;
	rate?: number | null;
	avgValue?: number | null;
	totalValue?: number | null;
	stdev?: number | null;
	percentDifference?: number | null;
	chanceToBeatControl?: number | null;
};

export type DevCycleVariationValues = Record<string, DevCycleJsonValue>;

export type DevCycleVercelEdgeConfigConnection = {
	edgeConfigName?: string | null;
	configurationId?: string | null;
};

export type DevCycleWebhook = {
	/** The name of the Webhook */
	name?: string | null;
	/** The description of the Webhook */
	description?: string | null;
	/** A unique Webhook ID */
	_id?: string | null;
	/** The Project owning the Webhook */
	_project?: string | null;
	/** Events in this webhook will only be triggered for this feature */
	_feature?: string | null;
	/** Events in this webhook will only be triggered for these environments */
	_environments?: Array<string> | null;
	/** The URL to call once the type is triggered */
	url?: string | null;
	/** The events that trigger the webhook */
	events?: Array<string> | null;
	/** Source where webhook was created from */
	source?: string | null;
	/** Auth0 User who created the webhook. */
	createdBy?: string | null;
	/** The date the webhook was created, set by the API */
	createdAt?: string | null;
	/** The date the webhook was last updated, set by the API */
	updatedAt?: string | null;
	/** The payload format: "json" (the default) or a format object. */
	outputFormat?: (string | Record<string, DevCycleJsonValue>) | null;
	/** The Slack Integration ID if the Webhook is created from a Slack command */
	_slackIntegration?: string | null;
};

export type DevCycleOperationInputs = {
	'audiences.create': {
		/** A Project key or ID */
		project: string;
		/** Audience display name, must be set for project-level audiences. */
		name?: string;
		/** Audience unique project-level key, must be set for project-level audiences. Must only contain lower-case characters and `_`, `-` or `.`. */
		key?: string;
		/** Audience description. */
		description?: string;
		/** Audience filters, describing logic for segmenting users */
		filters: DevCycleAudienceOperatorInput;
		/** Tags to organize project-level audiences on the dashboard */
		tags?: Array<string>;
	};
	'audiences.delete': {
		/** A Audience key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
	};
	'audiences.get': {
		/** A Audience key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
	};
	'audiences.getUsage': {
		/** A Audience key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
	};
	'audiences.list': {
		page?: number;
		perPage?: number;
		sortBy?: 'createdAt' | 'updatedAt' | 'name' | 'key' | 'propertyKey';
		sortOrder?: 'asc' | 'desc';
		search?: string;
		createdBy?: string;
		includeUsage?: boolean;
		/** A Project key or ID */
		project: string;
	};
	'audiences.patchFilters': {
		/** A Audience key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
		instructions: Array<DevCycleAudiencePatchInstructionsDtoInput>;
	};
	'audiences.update': {
		/** A Audience key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
		/** Audience display name, must be set for project-level audiences. */
		name?: string;
		/** A new key for the audience (renames it); key names the audience to update. */
		newKey?: string;
		/** Audience description. */
		description?: string;
		/** Audience filters, describing logic for segmenting users */
		filters?: DevCycleAudienceOperatorInput;
		/** Tags to organize project-level audiences on the dashboard */
		tags?: Array<string>;
	};
	'changeRequests.apply': {
		id: string;
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
		description: string;
		action: 'applied';
	};
	'changeRequests.cancel': {
		id: string;
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'changeRequests.create': {
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
		path: string;
		method: 'PATCH';
		body: Record<string, DevCycleJsonValue>;
	};
	'changeRequests.get': {
		id: string;
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'changeRequests.getLatest': {
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'changeRequests.list': {
		page?: number;
		perPage?: number;
		sortBy?: 'createdAt' | 'updatedAt' | 'name' | 'key' | 'propertyKey';
		sortOrder?: 'asc' | 'desc';
		search?: string;
		createdBy?: string;
		status?:
			| 'draft'
			| 'pending'
			| 'approved'
			| 'applied'
			| 'rejected'
			| 'cancelled';
		reviewer?: string;
		/** A Project key or ID */
		project: string;
	};
	'changeRequests.listPending': {
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'changeRequests.review': {
		id: string;
		/** Controls whether the review should also apply the change request to the feature */
		apply?: boolean;
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
		action: 'approved' | 'rejected';
		comment: string;
	};
	'changeRequests.submit': {
		id: string;
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
		description: string;
		reviewers: Array<string>;
	};
	'customProperties.create': {
		/** A Project key or ID */
		project: string;
		/** Display name for Custom Property. */
		name: string;
		/** Auto generated key to be used by the API to reference by 'key' rather then _id for CRUD operations. Must only contain lower-case characters and `_`, `-` or `.`. */
		key: string;
		/** Type of the Custom Propety. Must be one of: "Boolean", "Number" or "String" */
		type: 'String' | 'Boolean' | 'Number';
		/** Custom Property key, must be unique by Project. Only to be used by the SDKs to reference the Custom Property.. */
		propertyKey: string;
		/** Schema definition for the custom property. */
		schema?: DevCyclePropertySchemaInput;
	};
	'customProperties.delete': {
		/** A Custom Property key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
	};
	'customProperties.get': {
		/** A Custom Property key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
	};
	'customProperties.list': {
		page?: number;
		perPage?: number;
		sortBy?: 'createdAt' | 'updatedAt' | 'name' | 'key' | 'propertyKey';
		sortOrder?: 'asc' | 'desc';
		search?: string;
		type?: 'String' | 'Boolean' | 'Number';
		includeUsage?: boolean;
		/** A Project key or ID */
		project: string;
	};
	'customProperties.update': {
		/** A Custom Property key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
		/** Display name for Custom Property. */
		name?: string;
		/** A new key for the custom property (renames it); key names the custom property to update. */
		newKey?: string;
		/** Custom Property key, must be unique by Project. Only to be used by the SDKs to reference the Custom Property.. */
		propertyKey?: string;
		/** Type of the Custom Propety. Must be one of: "Boolean", "Number" or "String" */
		type?: 'String' | 'Boolean' | 'Number';
		/** Schema definition for the custom property. */
		schema?: DevCyclePropertySchemaInput;
	};
	'dynatrace.deleteEnvironment': {
		dynatraceEnvironmentId: string;
	};
	'dynatrace.get': Record<string, never>;
	'dynatrace.upsert': {
		dynatraceEnvironmentId: string;
		accessToken: string;
		environmentUrl: string;
	};
	'environments.create': {
		/** A Project key or ID */
		project: string;
		/** A unique display name */
		name: string;
		/** Unique Environment identifier, can be used in the SDK / API to reference by key rather than ID. Must only contain lower-case characters and `_`, `-` or `.`. */
		key: string;
		/** Environment description. */
		description?: string;
		/** Environment display color, used to highlight different environments on the dashboard. Must use Hex color code. */
		color?: string;
		/** The environment type */
		type: 'development' | 'staging' | 'production' | 'disaster_recovery';
		/** Environment based settings */
		settings?: DevCycleEnvironmentSettingsInput;
	};
	'environments.delete': {
		/** A Environment key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
	};
	'environments.get': {
		/** A Environment key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
	};
	'environments.list': {
		page?: number;
		perPage?: number;
		sortBy?: 'createdAt' | 'updatedAt' | 'name' | 'key' | 'propertyKey';
		sortOrder?: 'asc' | 'desc';
		search?: string;
		createdBy?: string;
		/** A Project key or ID */
		project: string;
	};
	'environments.sdkKeys.generate': {
		/** An Environment key or ID */
		environment: string;
		/** A Project key or ID */
		project: string;
		client?: boolean;
		server?: boolean;
		mobile?: boolean;
	};
	'environments.sdkKeys.invalidate': {
		/** An SDK key */
		key: string;
		/** An Environment key or ID */
		environment: string;
		/** A Project key or ID */
		project: string;
	};
	'environments.update': {
		/** A Environment key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
		/** A unique display name */
		name?: string;
		/** A new key for the environment (renames it); key names the environment to update. */
		newKey?: string;
		/** Environment description. */
		description?: string;
		/** Environment display color, used to highlight different environments on the dashboard. Must use Hex color code. */
		color?: string;
		/** The environment type */
		type?: 'development' | 'staging' | 'production' | 'disaster_recovery';
		/** Environment based settings */
		settings?: DevCycleEnvironmentSettingsInput;
	};
	'evaluations.featureTotals': {
		startDate?: number;
		endDate?: number;
		platform?: string;
		variable?: string;
		/** A Environment key or ID */
		environment?: string;
		period?: 'day' | 'hour' | 'month';
		/** SDK type to filter evaluation results by */
		sdkType?: 'client' | 'server' | 'mobile' | 'api';
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'evaluations.projectTotals': {
		startDate?: number;
		endDate?: number;
		/** A Environment key or ID */
		environment?: string;
		period?: 'day' | 'hour' | 'month';
		/** SDK type to filter evaluation results by */
		sdkType?: 'client' | 'server' | 'mobile' | 'api';
		/** A Project key or ID */
		project: string;
	};
	'evaluations.projectUniqueUsers': {
		startDate?: number;
		endDate?: number;
		/** A Environment key or ID */
		environment?: string;
		period?: 'day' | 'hour' | 'month';
		/** SDK type to filter evaluation results by */
		sdkType?: 'client' | 'server' | 'mobile' | 'api';
		/** A Project key or ID */
		project: string;
	};
	'featureConfigurations.list': {
		/** A Environment key or ID */
		environment?: string;
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'featureConfigurations.update': {
		/** A Environment key or ID */
		environment: string;
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
		/** Status of the Feature Configuration */
		status?: 'active' | 'inactive';
		/** The targets to evaluate what variation a user should be delivered */
		targets?: Array<DevCycleUpdateTargetDtoInput>;
	};
	'features.auditLog.list': {
		page?: number;
		perPage?: number;
		sortBy?: 'createdAt' | 'updatedAt' | 'name' | 'key' | 'propertyKey';
		sortOrder?: 'asc' | 'desc';
		environment?: string;
		a0_user?: string;
		startDate?: string;
		endDate?: string;
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'features.create': {
		/** A Project key or ID */
		project: string;
		/** Unique key by Project, can be used in the SDK / API to reference by 'key' rather than _id. Must only contain lower-case characters and `_`, `-` or `.`. */
		key: string;
		/** Name of the Feature */
		name: string;
		/** Feature description. */
		description?: string;
		configurations: { [key: string]: DevCycleUpdateFeatureConfigDtoInput };
		/** Feature type. */
		type?: 'release' | 'experiment' | 'permission' | 'ops';
		/** Feature tags. */
		tags?: Array<string>;
		/** Variation configurations to be used by feature configurations. */
		variations?: Array<DevCycleCreateVariationDtoInput>;
		/** The key of the variation that is used as the control variation for Metrics */
		controlVariation?: string;
		/** Variable definitions to be referenced in variations */
		variables?: Array<DevCycleCreateVariableDtoInput>;
		/** Feature-level settings. */
		settings?: DevCycleFeatureSettingsDtoInput;
		/** SDK Type Visibilty Settings */
		sdkVisibility?: DevCycleFeatureSDKVisibilityDtoInput;
	};
	'features.createMultiple': {
		/** A Project key or ID */
		project: string;
		features: Array<DevCycleCreateMultipleFeatureItemInput>;
	};
	'features.delete': {
		feature: string;
		/** Controls whether the feature's associated variables should also be deleted */
		deleteVariables?: boolean;
		/** A Project key or ID */
		project: string;
	};
	'features.get': {
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'features.getStaleness': {
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'features.getStaticConfiguration': {
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'features.jiraIssues.link': {
		feature: string;
		/** A Project key or ID */
		project: string;
		issueId: string;
	};
	'features.jiraIssues.list': {
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'features.jiraIssues.unlink': {
		feature: string;
		issue_id: string;
		/** A Project key or ID */
		project: string;
	};
	'features.list': {
		page?: number;
		perPage?: number;
		sortBy?: 'createdAt' | 'updatedAt' | 'name' | 'key' | 'propertyKey';
		sortOrder?: 'asc' | 'desc';
		search?: string;
		createdBy?: string;
		type?: 'release' | 'experiment' | 'permission' | 'ops';
		status?: 'active' | 'complete' | 'archived';
		customStatus?: Array<string>;
		keys?: Array<string>;
		includeLatestUpdate?: boolean;
		staleness?: 'all' | 'unused' | 'released' | 'unmodified' | 'notStale';
		/** A Project key or ID */
		project: string;
	};
	'features.staleness.list': {
		/** A Project key or ID */
		key: string;
		page?: number;
		perPage?: number;
		sortBy?: 'createdAt' | 'updatedAt' | 'name' | 'key' | 'propertyKey';
		sortOrder?: 'asc' | 'desc';
		search?: string;
		createdBy?: string;
		includeSilenced?: boolean;
	};
	'features.update': {
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
		/** Unique key by Project, can be used in the SDK / API to reference by 'key' rather than _id. Must only contain lower-case characters and `_`, `-` or `.`. */
		key?: string;
		/** Name of the Feature */
		name?: string;
		/** Feature description. */
		description?: string;
		configurations?: { [key: string]: DevCycleUpdateFeatureConfigDtoInput };
		/** Variation configurations to be used by feature configurations. */
		variations?: Array<DevCycleUpdateVariationDtoInput>;
		staleness?: Record<string, DevCycleJsonValue>;
		summary?: DevCycleUpdateFeatureSummaryDtoInput;
		/** Variable definitions to be referenced in variations */
		variables?: Array<DevCycleCreateVariableDtoInput>;
		/** Feature type. */
		type?: 'release' | 'experiment' | 'permission' | 'ops';
		/** Feature tags. */
		tags?: Array<string>;
		/** The key of the variation that is used as the control variation for Metrics */
		controlVariation?: string;
		/** Feature-level settings. */
		settings?: DevCycleFeatureSettingsDtoInput;
		/** SDK Type Visibilty Settings */
		sdkVisibility?: DevCycleFeatureSDKVisibilityDtoInput;
	};
	'features.updateStaleness': {
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
		snoozedUntil?: string;
		disabled?: boolean;
		metaData?: Record<string, DevCycleJsonValue>;
	};
	'features.updateStaticConfiguration': {
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
		/** Unique key by Project, can be used in the SDK / API to reference by 'key' rather than _id. Must only contain lower-case characters and `_`, `-` or `.`. */
		key?: string;
		/** Name of the Feature */
		name?: string;
		/** Feature description. */
		description?: string;
		/** Feature type. */
		type?: 'release' | 'experiment' | 'permission' | 'ops';
		/** Feature tags. */
		tags?: Array<string>;
		/** The key of the variation that is used as the control variation for Metrics */
		controlVariation?: string;
		/** Feature-level settings. */
		settings?: DevCycleFeatureSettingsDtoInput;
		/** SDK Type Visibilty Settings */
		sdkVisibility?: DevCycleFeatureSDKVisibilityDtoInput;
		staleness?: Record<string, DevCycleJsonValue>;
		summary?: DevCycleUpdateFeatureSummaryDtoInput;
		/** The static value of each variable in the feature */
		variables?: Record<string, DevCycleJsonValue>;
		/** The status of the configuration in each environment */
		environments?: Record<string, DevCycleJsonValue>;
	};
	'features.updateStatus': {
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
		/** The status to set the Feature's status to */
		status?: 'active' | 'complete' | 'archived';
		/** The ID of the custom status to set the Feature's status to */
		_customStatus?: string;
		/** The variation key or ID to serve if the status is set to complete */
		staticVariation?: string;
	};
	'features.updateSummary': {
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
		/** Auth0 maintainers of the feature */
		maintainers?: Array<string>;
		/** Array of links associated with the feature */
		links?: Array<DevCycleLinkInput>;
		markdown?: string;
	};
	'jira.organizationConnection.delete': {
		token: string;
	};
	'jira.projectConnection.delete': {
		token: string;
	};
	'metricAssociations.create': {
		/** A Project key or ID */
		project: string;
		metric: string;
		feature: string;
	};
	'metricAssociations.delete': {
		metric: string;
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'metricAssociations.list': {
		metric?: string;
		feature?: string;
		/** A Project key or ID */
		project: string;
	};
	'metrics.create': {
		/** A Project key or ID */
		project: string;
		/** Name of the Metric */
		name: string;
		/** Unique key by Project, can be used in the SDK / API to reference by 'key' rather than _id. Must only contain lower-case characters and `_`, `-` or `.`. */
		key: string;
		/** Metric description. */
		description?: string;
		/** Event associated with metric */
		event: string;
		/** Metric dimension */
		dimension:
			| 'COUNT_PER_UNIQUE_USER'
			| 'COUNT_PER_VARIABLE_EVALUATION'
			| 'SUM_PER_UNIQUE_USER'
			| 'AVERAGE_PER_UNIQUE_USER'
			| 'TOTAL_AVERAGE'
			| 'TOTAL_SUM';
		/** Indicates whether the metric is optimized for increase or decreasae */
		optimize: 'increase' | 'decrease';
	};
	'metrics.delete': {
		key: string;
		/** A Project key or ID */
		project: string;
	};
	'metrics.get': {
		key: string;
		/** A Project key or ID */
		project: string;
	};
	'metrics.getResults': {
		feature: string;
		environment?: string;
		startDate: string;
		endDate: string;
		key: string;
		/** A Project key or ID */
		project: string;
	};
	'metrics.list': {
		page?: number;
		perPage?: number;
		sortBy?: 'createdAt' | 'updatedAt' | 'name' | 'key' | 'propertyKey';
		sortOrder?: 'asc' | 'desc';
		search?: string;
		dimension?:
			| 'COUNT_PER_UNIQUE_USER'
			| 'COUNT_PER_VARIABLE_EVALUATION'
			| 'SUM_PER_UNIQUE_USER'
			| 'AVERAGE_PER_UNIQUE_USER'
			| 'TOTAL_AVERAGE'
			| 'TOTAL_SUM';
		/** A Project key or ID */
		project: string;
	};
	'metrics.testResults': {
		feature: string;
		control: string;
		optimize: 'increase' | 'decrease';
		environment?: string;
		event: string;
		dimension:
			| 'COUNT_PER_UNIQUE_USER'
			| 'COUNT_PER_VARIABLE_EVALUATION'
			| 'SUM_PER_UNIQUE_USER'
			| 'AVERAGE_PER_UNIQUE_USER'
			| 'TOTAL_AVERAGE'
			| 'TOTAL_SUM';
		startDate: string;
		endDate: string;
		/** A Project key or ID */
		project: string;
	};
	'metrics.update': {
		key: string;
		/** A Project key or ID */
		project: string;
		/** Name of the Metric */
		name?: string;
		/** A new key for the metric (renames it); key names the metric to update. */
		newKey?: string;
		/** Metric description. */
		description?: string;
		/** Event associated with metric */
		event?: string;
		/** Metric dimension */
		dimension?:
			| 'COUNT_PER_UNIQUE_USER'
			| 'COUNT_PER_VARIABLE_EVALUATION'
			| 'SUM_PER_UNIQUE_USER'
			| 'AVERAGE_PER_UNIQUE_USER'
			| 'TOTAL_AVERAGE'
			| 'TOTAL_SUM';
		/** Indicates whether the metric is optimized for increase or decreasae */
		optimize?: 'increase' | 'decrease';
	};
	'overrides.listForFeature': {
		addMetadata?: boolean;
		/** A Environment key or ID */
		environment?: string;
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'projects.create': {
		/** Project name */
		name: string;
		/** A unique key to identify the Project */
		key: string;
		/** A description of the Project */
		description?: string;
		/** Project display color, used to highlight different projects on the dashboard. Must use Hex color code. */
		color?: string;
		settings?: DevCycleProjectSettingsDTOInput;
	};
	'projects.delete': {
		/** A Project key or ID */
		key: string;
	};
	'projects.get': {
		/** A Project key or ID */
		key: string;
	};
	'projects.list': {
		page?: number;
		perPage?: number;
		sortBy?: 'createdAt' | 'updatedAt' | 'name' | 'key' | 'propertyKey';
		sortOrder?: 'asc' | 'desc';
		search?: string;
		createdBy?: string;
	};
	'projects.protectedSettings.update': {
		/** A Project key or ID */
		key: string;
		settings: DevCycleProtectedProjectSettingsDtoInput;
	};
	'projects.settings.update': {
		/** A Project key or ID */
		key: string;
		/** The settings a Publisher may change: the stale-feature email and the Dynatrace link. */
		settings: {
			staleness?: {
				email?: DevCycleEmailSettingsDTOInput;
			};
			dynatrace?: DevCycleDynatraceProjectSettingsDTOInput;
		};
	};
	'projects.update': {
		/** A Project key or ID */
		key: string;
		/** Project name */
		name?: string;
		/** A new key for the project (renames it); key names the project to update. */
		newKey?: string;
		/** A description of the Project */
		description?: string;
		/** Project display color, used to highlight different projects on the dashboard. Must use Hex color code. */
		color?: string;
		settings?: DevCycleProjectSettingsDTOInput;
	};
	'variables.create': {
		/** A Project key or ID */
		project: string;
		/** Variable name */
		name?: string;
		/** A description of the Variable */
		description?: string;
		/** Unique Variable identifier, can be used in the SDK / API to reference by key rather then ID. Must only contain lower-case characters and `_`, `-` or `.`. */
		key: string;
		/** The ID of the Feature this Variable belongs to */
		_feature?: string;
		/** The type of Variable. Must be one of [String | Boolean | Number | JSON] */
		type: 'String' | 'Boolean' | 'Number' | 'JSON';
		/** Validation schema for variable values */
		validationSchema?: DevCycleVariableValidationEntityInput;
		/** Feature tags. */
		tags?: Array<string>;
	};
	'variables.delete': {
		/** A Variable key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
	};
	'variables.get': {
		/** A Variable key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
	};
	'variables.list': {
		page?: number;
		perPage?: number;
		sortBy?: 'createdAt' | 'updatedAt' | 'name' | 'key' | 'propertyKey';
		sortOrder?: 'asc' | 'desc';
		search?: string;
		feature?: string;
		type?: 'String' | 'Boolean' | 'Number' | 'JSON';
		status?: 'active' | 'archived';
		/** A Project key or ID */
		project: string;
	};
	'variables.update': {
		/** A Variable key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
		/** Variable name */
		name?: string;
		/** A description of the Variable */
		description?: string;
		/** A new key for the variable (renames it); key names the variable to update. */
		newKey?: string;
		/** The type of Variable. Must be one of [String | Boolean | Number | JSON] */
		type?: 'String' | 'Boolean' | 'Number' | 'JSON';
		/** Validation schema for variable values */
		validationSchema?: DevCycleVariableValidationEntityInput;
		/** Boolean indicating if the variable is intended to be long-lived within a feature */
		persistent?: boolean;
		/** Tags to organize Variables on the dashboard */
		tags?: Array<string>;
	};
	'variables.updateStatus': {
		/** A Variable key or ID */
		key: string;
		/** A Project key or ID */
		project: string;
		/** Status field indicating whether a variable is actively being used, or is archived. */
		status: 'active' | 'archived';
	};
	'variations.create': {
		/** A Project key or ID */
		project: string;
		/** A Feature key or ID */
		feature: string;
		/** Unique key by Feature, can be used in the SDK / API to reference by 'key' rather than _id. Must only contain lower-case characters and `_`, `-` or `.`. */
		key: string;
		/** Variation display name. */
		name: string;
		/** A key-value map of variables to their value for this variation */
		variables?: {
			[key: string]:
				| string
				| number
				| boolean
				| Array<DevCycleJsonValue>
				| Record<string, DevCycleJsonValue>;
		};
	};
	'variations.get': {
		/** A Variation key or ID */
		key: string;
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'variations.list': {
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
	};
	'variations.update': {
		/** A Feature key or ID */
		key: string;
		/** A Feature key or ID */
		feature: string;
		/** A Project key or ID */
		project: string;
		/** A new key for the variation (renames it); key names the variation to update. */
		newKey?: string;
		/** Variation display name. */
		name?: string;
		/** A key-value map of variables to their value for this variation */
		variables?: {
			[key: string]:
				| string
				| number
				| boolean
				| Array<DevCycleJsonValue>
				| Record<string, DevCycleJsonValue>;
		};
		_id?: string;
	};
	'webhooks.create': {
		/** A Project key or ID */
		project: string;
		/** The name of the Webhook */
		name: string;
		/** The description of the Webhook */
		description?: string;
		/** The payload format: "json" (the default) or a format object. */
		outputFormat?: string | Record<string, DevCycleJsonValue>;
		_feature?: string;
		_environments?: Array<string>;
		/** The events that trigger the webhook */
		events: Array<string>;
		/** The URL to call once the type is triggered */
		url: string;
	};
	'webhooks.delete': {
		id: string;
		/** A Project key or ID */
		project: string;
	};
	'webhooks.get': {
		id: string;
		/** A Project key or ID */
		project: string;
	};
	'webhooks.list': {
		page?: number;
		perPage?: number;
		sortBy?: 'createdAt' | 'updatedAt' | 'name' | 'key' | 'propertyKey';
		sortOrder?: 'asc' | 'desc';
		search?: string;
		createdBy?: string;
		/** A Project key or ID */
		project: string;
	};
	'webhooks.update': {
		id: string;
		/** A Project key or ID */
		project: string;
		/** The name of the Webhook */
		name?: string;
		/** The description of the Webhook */
		description?: string;
		_feature: string;
		_environments: Array<string>;
		/** The events that trigger the webhook */
		events?: Array<string>;
		/** The URL to call once the type is triggered */
		url?: string;
		/** The payload format: "json" (the default) or a format object. */
		outputFormat?: string | Record<string, DevCycleJsonValue>;
	};
};

export type DevCycleOperationOutputs = {
	'audiences.create': DevCycleAudience;
	'audiences.delete': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'audiences.get': DevCycleAudience;
	'audiences.getUsage': DevCycleAudienceUsage;
	'audiences.list': Array<DevCycleAudience>;
	'audiences.patchFilters': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'audiences.update': DevCycleAudience;
	'changeRequests.apply': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'changeRequests.cancel': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'changeRequests.create': DevCycleFeatureChangeRequest;
	'changeRequests.get': DevCycleFeatureChangeRequest;
	'changeRequests.getLatest': DevCycleFeatureChangeRequest;
	'changeRequests.list': Array<DevCycleFeatureChangeRequestSummary>;
	'changeRequests.listPending': Array<DevCycleFeatureChangeRequest>;
	'changeRequests.review': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'changeRequests.submit': DevCycleFeatureChangeRequest;
	'customProperties.create': DevCycleCustomProperty;
	'customProperties.delete': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'customProperties.get': DevCycleCustomProperty;
	'customProperties.list': Array<DevCycleCustomProperty>;
	'customProperties.update': DevCycleCustomProperty;
	'dynatrace.deleteEnvironment': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'dynatrace.get': DevCycleDynatraceIntegration;
	'dynatrace.upsert': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'environments.create': DevCycleEnvironment;
	'environments.delete': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'environments.get': DevCycleEnvironment;
	'environments.list': Array<DevCycleEnvironment>;
	'environments.sdkKeys.generate': DevCycleEnvironment;
	'environments.sdkKeys.invalidate': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'environments.update': DevCycleEnvironment;
	'evaluations.featureTotals': DevCycleResultEvaluationsByHourDto;
	'evaluations.projectTotals': DevCycleResultProjectEvaluationsByHourDto;
	'evaluations.projectUniqueUsers': DevCycleResultProjectEvaluationsByHourDto;
	'featureConfigurations.list': Array<DevCycleFeatureConfig>;
	'featureConfigurations.update': DevCycleFeatureConfig;
	'features.auditLog.list': Array<DevCycleAuditLogEntity>;
	'features.create': DevCycleFeature;
	'features.createMultiple': Array<
		| DevCycleFeature
		| {
				/** ConflictException or ValidationError */
				name?: string | null;
				message?: string | null;
				_message?: string | null;
				/** The errors by field. */
				errors?: Record<string, DevCycleJsonValue> | null;
		  }
	>;
	'features.delete': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'features.get': DevCycleFeature;
	'features.getStaleness': DevCycleFeatureStalenessEntity;
	'features.getStaticConfiguration': DevCycleStaticConfiguration;
	'features.jiraIssues.link': DevCycleJiraIssueLink;
	'features.jiraIssues.list': Array<DevCycleJiraIssueLink>;
	'features.jiraIssues.unlink': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'features.list': Array<DevCycleFeature>;
	'features.staleness.list': Array<DevCycleFeatureStalenessEntity>;
	'features.update': DevCycleFeature;
	'features.updateStaleness': DevCycleFeatureStalenessEntity;
	'features.updateStaticConfiguration': DevCycleStaticConfiguration;
	'features.updateStatus': DevCycleFeature;
	'features.updateSummary': DevCycleFeatureSummary;
	'jira.organizationConnection.delete': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'jira.projectConnection.delete': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'metricAssociations.create': DevCycleMetricAssociation;
	'metricAssociations.delete': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'metricAssociations.list': Array<DevCycleMetricAssociation>;
	'metrics.create': DevCycleMetric;
	'metrics.delete': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'metrics.get': DevCycleMetric;
	'metrics.getResults': DevCycleMetricResult;
	'metrics.list': Array<DevCycleMetric>;
	'metrics.testResults': DevCycleMetricResult;
	'metrics.update': DevCycleMetric;
	'overrides.listForFeature': DevCycleFeatureOverrides;
	'projects.create': DevCycleProject;
	'projects.delete': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': DevCycleProject;
	'projects.list': Array<DevCycleProject>;
	'projects.protectedSettings.update': DevCycleProject;
	'projects.settings.update': DevCycleProject;
	'projects.update': DevCycleProject;
	'variables.create': DevCycleVariable;
	'variables.delete': {
		/** DevCycle accepted the call; it answered with no body. */
		success: true;
	};
	'variables.get': DevCycleVariable;
	'variables.list': Array<DevCycleVariable>;
	'variables.update': DevCycleVariable;
	'variables.updateStatus': DevCycleVariable;
	'variations.create': DevCycleFeature;
	'variations.get': DevCycleVariation;
	'variations.list': Array<DevCycleVariation>;
	'variations.update': DevCycleFeature;
	'webhooks.create': DevCycleWebhook;
	'webhooks.delete': DevCycleWebhook;
	'webhooks.get': DevCycleWebhook;
	'webhooks.list': Array<DevCycleWebhook>;
	'webhooks.update': DevCycleWebhook;
};
