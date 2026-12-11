// Generated from ConfigCat's OpenAPI spec (https://api.configcat.com/docs/v1/swagger.json,
// fetched 2026-12-08); configcat-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type ConfigCatJsonValue =
	| null
	| boolean
	| number
	| string
	| ConfigCatJsonValue[]
	| { [key: string]: ConfigCatJsonValue | undefined };

export const CONFIGCAT_OPERATION_IDS = [
	'auditLogs.list',
	'changeRequests.apply',
	'changeRequests.approve',
	'changeRequests.claimOwnership',
	'changeRequests.close',
	'changeRequests.comments.create',
	'changeRequests.comments.delete',
	'changeRequests.comments.update',
	'changeRequests.create',
	'changeRequests.get',
	'changeRequests.list',
	'changeRequests.proposedChanges.delete',
	'changeRequests.proposedChanges.list',
	'changeRequests.proposedChanges.replace',
	'changeRequests.proposedChanges.resolveConflicts',
	'changeRequests.removeApproval',
	'changeRequests.update',
	'codeReferences.deleteReports',
	'codeReferences.upload',
	'configs.create',
	'configs.delete',
	'configs.deletedSettings.list',
	'configs.get',
	'configs.list',
	'configs.update',
	'environments.create',
	'environments.delete',
	'environments.get',
	'environments.list',
	'environments.update',
	'integrationLinks.delete',
	'integrationLinks.getDetails',
	'integrationLinks.upsert',
	'integrations.create',
	'integrations.delete',
	'integrations.get',
	'integrations.list',
	'integrations.update',
	'invitations.delete',
	'me.get',
	'organizations.auditLogs.list',
	'organizations.getLimitations',
	'organizations.getUsage',
	'organizations.invitations.list',
	'organizations.list',
	'organizations.members.delete',
	'organizations.members.list',
	'organizations.members.updatePermissions',
	'permissionGroups.create',
	'permissionGroups.delete',
	'permissionGroups.get',
	'permissionGroups.list',
	'permissionGroups.update',
	'products.create',
	'products.delete',
	'products.get',
	'products.invitations.list',
	'products.list',
	'products.members.delete',
	'products.members.invite',
	'products.members.list',
	'products.preferences.get',
	'products.preferences.update',
	'products.update',
	'proxyProfiles.create',
	'proxyProfiles.delete',
	'proxyProfiles.generateSecret',
	'proxyProfiles.get',
	'proxyProfiles.list',
	'proxyProfiles.replace',
	'proxyProfiles.sdkKeys.deselect',
	'proxyProfiles.sdkKeys.list',
	'proxyProfiles.sdkKeys.select',
	'proxyProfiles.update',
	'sdkKeys.get',
	'segments.create',
	'segments.delete',
	'segments.get',
	'segments.list',
	'segments.update',
	'settingFormulas.get',
	'settingFormulas.list',
	'settingFormulas.replace',
	'settingFormulas.update',
	'settingFormulas.updateMany',
	'settingValues.get',
	'settingValues.list',
	'settingValues.replace',
	'settingValues.replaceMany',
	'settingValues.update',
	'settings.codeReferences.list',
	'settings.create',
	'settings.delete',
	'settings.get',
	'settings.list',
	'settings.predefinedVariations.get',
	'settings.predefinedVariations.replace',
	'settings.replace',
	'settings.update',
	'staleFlags.list',
	'tags.create',
	'tags.delete',
	'tags.get',
	'tags.list',
	'tags.settings.list',
	'tags.update',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.getSigningKeys',
	'webhooks.list',
	'webhooks.replace',
	'webhooks.update',
] as const;

export type ConfigCatOperationId = (typeof CONFIGCAT_OPERATION_IDS)[number];

/** Represent the Feature Management permission. */
export type ConfigCatAccessTypeInput = 'readOnly' | 'full' | 'custom';

/** Represents the permission group level change request approval permission. */
export type ConfigCatApprovalPermissionTypeInput =
	| 'cannotApprove'
	| 'canApproveOthers'
	| 'canBypassApproval'
	| 'custom';

export type ConfigCatAuditLogTypeInput =
	| 'productCreated'
	| 'productChanged'
	| 'productDeleted'
	| 'productsReordered'
	| 'productPreferencesUpdated'
	| 'teamMemberInvited'
	| 'teamMemberInvitationRevoked'
	| 'teamMemberJoined'
	| 'teamMemberPermissionGroupChanged'
	| 'teamMemberRemoved'
	| 'teamMemberLeft'
	| 'teamMemberInvitationChanged'
	| 'teamMemberInvitationResent'
	| 'teamMemberInvitationRejected'
	| 'teamMemberAddedToProduct'
	| 'configCreated'
	| 'configChanged'
	| 'configDeleted'
	| 'configsReordered'
	| 'environmentCreated'
	| 'environmentChanged'
	| 'environmentDeleted'
	| 'environmentsReordered'
	| 'settingCreated'
	| 'settingChanged'
	| 'settingDeleted'
	| 'settingsReordered'
	| 'predefinedVariationsChanged'
	| 'settingConvertedToPredefinedVariations'
	| 'settingConvertedToFreeFormValues'
	| 'settingValueChanged'
	| 'webHookCreated'
	| 'webHookChanged'
	| 'webHookDeleted'
	| 'permissionGroupCreated'
	| 'permissionGroupChanged'
	| 'permissionGroupDeleted'
	| 'permissionGroupDefault'
	| 'apiKeyAdded'
	| 'apiKeyRemoved'
	| 'integrationAdded'
	| 'integrationChanged'
	| 'integrationRemoved'
	| 'apiKeyConnected'
	| 'integrationLinkAdded'
	| 'integrationLinkRemoved'
	| 'organizationAdded'
	| 'organizationChanged'
	| 'organizationSubscriptionTypeChanged'
	| 'organizationAdminChanged'
	| 'organizationAdminLeft'
	| 'twoFactorDisabledForMember'
	| 'tagAdded'
	| 'tagChanged'
	| 'tagRemoved'
	| 'settingTagAdded'
	| 'settingTagRemoved'
	| 'publicApiAccessTokenAdded'
	| 'publicApiAccessTokenRemoved'
	| 'domainAdded'
	| 'domainVerified'
	| 'domainRemoved'
	| 'autoProvisioningConfigurationChanged'
	| 'samlIdpConfigurationAdded'
	| 'samlIdpConfigurationRemoved'
	| 'samlIdpConfigurationUpdated'
	| 'autoProvisioningEnabledChanged'
	| 'organizationMemberJoined'
	| 'organizationMemberProductJoinRequested'
	| 'organizationMemberProductJoinRequestRejected'
	| 'organizationMemberProductJoinRequestApproved'
	| 'organizationMemberRemoved'
	| 'codeReferencesUploaded'
	| 'codeReferenceDeleted'
	| 'codeReferenceStaleBranchDeleted'
	| 'segmentCreated'
	| 'segmentChanged'
	| 'segmentDeleted'
	| 'webhookSigningKeyDeleted'
	| 'webhookSigningKeyCreated'
	| 'userProvisioningConfigurationChanged'
	| 'syncGroupProvisioningRuleChanged'
	| 'syncGroupsReordered'
	| 'syncUserProvisioningEnabled'
	| 'syncUserProvisioningDisabled'
	| 'userEmailChanged'
	| 'userFullNameChanged'
	| 'userDisabled'
	| 'awsConnected'
	| 'awsDisconnected'
	| 'userEnabled'
	| 'syncUserDeleted'
	| 'syncGroupDeleted'
	| 'proxyConfigurationCreated'
	| 'proxyConfigurationChanged'
	| 'proxyConfigurationDeleted'
	| 'proxyConfigurationSecretRegenerated'
	| 'proxyNotificationSettingsUpdated'
	| 'proxyNotificationSettingsDeleted'
	| 'proxyNotificationSigningKeyAdded'
	| 'proxyNotificationSigningKeyDeleted'
	| 'changeRequestCreated'
	| 'changeRequestUpdated'
	| 'changeRequestSettingValuesUpdated'
	| 'changeRequestSettingValueRebased'
	| 'changeRequestApproved'
	| 'changeRequestApprovalDismissed'
	| 'changeRequestApplied'
	| 'changeRequestAppliedOnSchedule'
	| 'changeRequestClosed'
	| 'changeRequestNeedsAttention'
	| 'changeRequestCommentAdded'
	| 'changeRequestCommentEdited'
	| 'changeRequestCommentDeleted'
	| 'changeRequestSettingDeleted'
	| 'changeRequestNeedsAttentionFixed'
	| 'changeRequestOwnershipClaimed';

/** Filters Change Requests by whether approval is required. */
export type ConfigCatChangeRequestApproveRequiredFilterInput =
	| 'approveNotRequired'
	| 'approveRequired';

/** Filters Change Requests by whether they are scheduled. */
export type ConfigCatChangeRequestScheduleFilterInput =
	| 'nonScheduled'
	| 'scheduled';

/** The lifecycle status of a Change Request. */
export type ConfigCatChangeRequestStatusInput = 'open' | 'applied' | 'closed';

export type ConfigCatCreateChangeRequestProposedChangeModelInput = {
	proposedChange: ConfigCatUpdateEvaluationFormulaWithLatestVersionModelInput;
};

/** The preferences related to a connection, including polling intervals and webhook proxy configurations. */
export type ConfigCatCreateOrUpdateConnectionPreferencesInput = {
	/** The SDK poll interval in seconds. If not specified, a default value (60) will be used. */
	sdkPollInterval?: number | null;
	webhookNotification?: ConfigCatCreateOrUpdateWebhookNotificationInput | null;
};

export type ConfigCatCreateOrUpdateEnvironmentAccessModelInput = {
	/** Identifier of the Environment. */
	environmentId?: string;
	environmentAccessType?: ConfigCatEnvironmentAccessTypeInput;
};

export type ConfigCatCreateOrUpdateEnvironmentApprovalPermissionModelInput = {
	/** Identifier of the Environment. */
	environmentId?: string;
	environmentApprovalPermissionType?: ConfigCatEnvironmentApprovalPermissionTypeInput;
};

/** The preferences related to a connection, including polling intervals and webhook proxy configurations. */
export type ConfigCatCreateOrUpdateWebhookNotificationInput = {
	/** The webhook proxy URL for receiving config JSON change notifications. */
	webhookProxyUrl: string;
};

/** A Predefined Variation. */
export type ConfigCatCreatePredefinedVariationModelInput = {
	value: ConfigCatCreatePredefinedVariationValueModelInput;
	/** The name of the Predefined Variation, shown on the Dashboard UI. If not set, the Value will be shown. */
	name?: string | null;
	/** The name of the Predefined Variation, shown on the Dashboard UI. If not set, the Value will be shown. */
	hint?: string | null;
};

/** Represents the value of a Predefined Variation. */
export type ConfigCatCreatePredefinedVariationValueModelInput = {
	/** The served value in case of a boolean Feature Flag. */
	boolValue?: boolean | null;
	/** The served value in case of a text Setting. */
	stringValue?: string | null;
	/** The served value in case of a whole number Setting. */
	intValue?: number | null;
	/** The served value in case of a decimal number Setting. */
	doubleValue?: number | null;
};

/** Represent the environment specific Feature Management permission. */
export type ConfigCatEnvironmentAccessTypeInput = 'full' | 'readOnly' | 'none';

/** Represents the environment specific change request approval permission. */
export type ConfigCatEnvironmentApprovalPermissionTypeInput =
	| 'cannotApprove'
	| 'canApproveOthers'
	| 'canBypassApproval';

/** Determines the evaluation version of a Config. Using `v2` enables the new features of Config V2 (https://configcat.com/docs/advanced/config-v2). */
export type ConfigCatEvaluationVersionInput = 'v1' | 'v2';

export type ConfigCatFlagReferenceInput = {
	/** The identifier of the Feature Flag or Setting the code reference belongs to. */
	settingId: number;
	/** The actual references to the given Feature Flag or Setting. */
	references: Array<ConfigCatReferenceLinesRequestInput>;
};

export type ConfigCatInitialValueInput = {
	/** The ID of the Environment where the initial value must be set. */
	environmentId?: string;
	/** The initial value in the given Environment. It must respect the setting type. In some generated clients for strictly typed languages, you may use double/float properties to handle integer values. In case of a Feature Flag with predefined variations, the value must match one of the predefined… */
	value: ConfigCatSettingValueTypeInput;
};

export type ConfigCatIntegrationLinkTypeInput = 'trello' | 'jira' | 'monday';

export type ConfigCatIntegrationTypeInput =
	| 'dataDog'
	| 'slack'
	| 'amplitude'
	| 'mixPanel'
	| 'segment'
	| 'pubNub';

export type ConfigCatJsonPatchOperationInput = {
	op: ConfigCatOperationTypeInput;
	/** The source path. */
	path: string;
	/** The target path. */
	from?: string | null;
	/** The discrete value. */
	value?: ConfigCatJsonValue | null;
};

/** Determines the Feature Flag key generation mode. */
export type ConfigCatKeyGenerationModeInput =
	| 'camelCase'
	| 'lowerCase'
	| 'upperCase'
	| 'pascalCase'
	| 'kebabCase';

/** Filters Change Requests by whether they need attention. */
export type ConfigCatNeedsAttentionFilterInput =
	| 'notNeedsAttention'
	| 'needsAttention';

export type ConfigCatOperationTypeInput =
	| 'unknown'
	| 'add'
	| 'remove'
	| 'replace'
	| 'move'
	| 'copy'
	| 'test';

/** Prerequisite flag comparison operator used during the evaluation process. */
export type ConfigCatPrerequisiteComparatorInput = 'equals' | 'doesNotEqual';

export type ConfigCatProxyProfileSdkKeyRequestItemInput = {
	/** The identifier of the Config. */
	configId?: string | null;
	/** The identifier of the Environment. */
	environmentId?: string | null;
};

/** Determines a code reference line. */
export type ConfigCatReferenceLineRequestInput = {
	/** The content of the reference line. */
	lineText?: string | null;
	/** The line number. */
	lineNumber: number;
};

export type ConfigCatReferenceLinesRequestInput = {
	/** The file's name in where the code reference has been found. (Appears on the ConfigCat Dashboard) */
	file: string;
	/** The file's url. (Used to point to the file on the repository's website) */
	fileUrl?: string | null;
	/** The lines before the actual reference line. */
	preLines?: Array<ConfigCatReferenceLineRequestInput>;
	/** The lines after the actual reference line. */
	postLines?: Array<ConfigCatReferenceLineRequestInput>;
	referenceLine: ConfigCatReferenceLineRequestInput;
};

/** The comparison operator the evaluation process must use when it compares the given user attribute's value with the comparison value. */
export type ConfigCatRolloutRuleComparatorInput =
	| 'isOneOf'
	| 'isNotOneOf'
	| 'contains'
	| 'doesNotContain'
	| 'semVerIsOneOf'
	| 'semVerIsNotOneOf'
	| 'semVerLess'
	| 'semVerLessOrEquals'
	| 'semVerGreater'
	| 'semVerGreaterOrEquals'
	| 'numberEquals'
	| 'numberDoesNotEqual'
	| 'numberLess'
	| 'numberLessOrEquals'
	| 'numberGreater'
	| 'numberGreaterOrEquals'
	| 'sensitiveIsOneOf'
	| 'sensitiveIsNotOneOf';

/** The segment comparison operator used during the evaluation process. */
export type ConfigCatSegmentComparatorInput = 'isIn' | 'isNotIn';

/** Defines the types of SDK selection rules that can be applied to proxy profiles. */
export type ConfigCatSelectionRuleKindInput = 'include' | 'exclude';

/** The type of the Feature Flag or Setting. */
export type ConfigCatSettingTypeInput = 'boolean' | 'string' | 'int' | 'double';

export type ConfigCatSettingValueTypeInput = boolean | string | number;

export type ConfigCatStaleFlagReminderScopeInput = 'all' | 'watchedByMe';

export type ConfigCatStaleFlagStaleInEnvironmentsTypeInput =
	| 'staleInAnyEnvironments'
	| 'staleInAllEnvironments';

export type ConfigCatUpdateApproveRequiredEnvironmentModelInput = {
	/** Identifier of the Environment. */
	environmentId?: string;
	/** Indicates that a mandatory approval is required in this Environment before changes are applied. */
	approveRequired?: boolean;
};

export type ConfigCatUpdateComparisonValueListModelInput = {
	/** The actual comparison value. */
	value: string;
	/** An optional hint for the comparison value. */
	hint?: string | null;
};

/** The value that the user object's attribute is compared to. */
export type ConfigCatUpdateComparisonValueModelInput = {
	/** The string representation of the comparison value. */
	stringValue?: string | null;
	/** The number representation of the comparison value. */
	doubleValue?: number | null;
	/** The list representation of the comparison value. */
	listValue?: Array<ConfigCatUpdateComparisonValueListModelInput> | null;
};

export type ConfigCatUpdateConditionModelInput = {
	userCondition?: ConfigCatUpdateUserConditionModelInput | null;
	segmentCondition?: ConfigCatUpdateSegmentConditionModelInput | null;
	prerequisiteFlagCondition?: ConfigCatUpdatePrerequisiteFlagConditionModelInput | null;
};

export type ConfigCatUpdateEvaluationFormulaWithIdModelInput = {
	defaultValue: ConfigCatUpdateValueModelInput;
	/** The targeting rules of the Feature Flag or Setting. */
	targetingRules?: Array<ConfigCatUpdateTargetingRuleModelInput> | null;
	/** The user attribute used for percentage evaluation. If not set, it defaults to the `Identifier` user object attribute. */
	percentageEvaluationAttribute?: string | null;
	/** The identifier of the feature flag or setting. */
	settingId?: number;
};

export type ConfigCatUpdateEvaluationFormulaWithLatestVersionModelInput = {
	defaultValue: ConfigCatUpdateValueModelInput;
	/** The targeting rules of the Feature Flag or Setting. */
	targetingRules?: Array<ConfigCatUpdateTargetingRuleModelInput> | null;
	/** The user attribute used for percentage evaluation. If not set, it defaults to the `Identifier` user object attribute. */
	percentageEvaluationAttribute?: string | null;
	/** The identifier of the feature flag or setting. */
	settingId?: number;
	/** The version identifier of the last change made to the Feature Flag or Setting in the Environment. It can be used to make sure concurrent updates are not overwriting each other. If provided and the version identifier does not match the current version, the update will be rejected with a 409… */
	latestVersionId?: string | null;
};

export type ConfigCatUpdatePercentageOptionModelInput = {
	/** A number between 0 and 100 that represents a randomly allocated fraction of the users. */
	percentage: number;
	value: ConfigCatUpdateValueModelInput;
};

/** A Predefined Variation. */
export type ConfigCatUpdatePredefinedVariationModelInput = {
	value: ConfigCatUpdatePredefinedVariationValueModelInput;
	/** The name of the Predefined Variation, shown on the Dashboard UI. If not set, the Value will be shown. */
	name?: string | null;
	/** The name of the Predefined Variation, shown on the Dashboard UI. If not set, the Value will be shown. */
	hint?: string | null;
	/** The Predefined Variation's identifier to update. Omit the value if you want to add a new predefined variation. */
	predefinedVariationId?: string | null;
};

/** Represents the value of a Predefined Variation. */
export type ConfigCatUpdatePredefinedVariationValueModelInput = {
	/** The served value in case of a boolean Feature Flag. */
	boolValue?: boolean | null;
	/** The served value in case of a text Setting. */
	stringValue?: string | null;
	/** The served value in case of a whole number Setting. */
	intValue?: number | null;
	/** The served value in case of a decimal number Setting. */
	doubleValue?: number | null;
};

/** Describes a condition that is based on a prerequisite flag. */
export type ConfigCatUpdatePrerequisiteFlagConditionModelInput = {
	/** The prerequisite flag's identifier. */
	prerequisiteSettingId: number;
	comparator: ConfigCatPrerequisiteComparatorInput;
	prerequisiteComparisonValue: ConfigCatUpdateValueModelInput;
};

export type ConfigCatUpdateProxyProfileSelectionRuleInput = {
	kind?: ConfigCatSelectionRuleKindInput;
	/** Defines the filter for matching Products by their unique identifier. */
	productIdFilter?: string | null;
	/** Defines the filter for matching Configs by their unique identifier. */
	configIdFilter?: string | null;
	/** Defines the filter for matching Environments by their unique identifier. */
	environmentIdFilter?: string | null;
	/** Specifies a filter to match Product names in the proxy profile selection rule. It accepts wildcards (*). */
	productNameMatchFilter?: string | null;
	/** Specifies a filter to match Config names in the proxy profile selection rule. It accepts wildcards (*). */
	configNameMatchFilter?: string | null;
	/** Specifies a filter to match Environment names in the proxy profile selection rule. It accepts wildcards (*). */
	environmentNameMatchFilter?: string | null;
};

export type ConfigCatUpdateReasonRequiredEnvironmentModelInput = {
	/** Identifier of the Environment. */
	environmentId?: string;
	/** Indicates that a mandatory note is required in this Environment for saving and publishing. */
	reasonRequired?: boolean;
};

export type ConfigCatUpdateRolloutPercentageItemModelInput = {
	/** The percentage value for the rule. */
	percentage: number;
	/** The value to serve when the user falls in the percentage rule. It must respect the setting type. In some generated clients for strictly typed languages you may use double/float properties to handle integer values. */
	value: ConfigCatSettingValueTypeInput;
};

export type ConfigCatUpdateRolloutRuleModelInput = {
	/** The user attribute to compare. */
	comparisonAttribute?: string | null;
	comparator?: ConfigCatRolloutRuleComparatorInput | null;
	/** The value to compare against. */
	comparisonValue?: string | null;
	/** The value to serve when the comparison matches. It must respect the setting type. In some generated clients for strictly typed languages you may use double/float properties to handle integer values. */
	value: ConfigCatSettingValueTypeInput;
	segmentComparator?: ConfigCatSegmentComparatorInput | null;
	/** The segment to compare against. */
	segmentId?: string | null;
};

/** Describes a condition that is based on a segment. */
export type ConfigCatUpdateSegmentConditionModelInput = {
	/** The segment's identifier. */
	segmentId: string;
	comparator: ConfigCatSegmentComparatorInput;
};

export type ConfigCatUpdateSettingValueWithSettingIdModelInput = {
	/** The targeting rule collection. */
	rolloutRules?: Array<ConfigCatUpdateRolloutRuleModelInput>;
	/** The percentage rule collection. */
	rolloutPercentageItems?: Array<ConfigCatUpdateRolloutPercentageItemModelInput>;
	/** The value to serve. It must respect the setting type. In some generated clients for strictly typed languages you may use double/float properties to handle integer values. */
	value: ConfigCatSettingValueTypeInput;
	/** The id of the Setting. */
	settingId?: number;
};

export type ConfigCatUpdateTargetingRuleModelInput = {
	/** The list of conditions that are combined with logical AND operators. It can be one of the following: - User condition - Segment condition - Prerequisite flag condition */
	conditions?: Array<ConfigCatUpdateConditionModelInput> | null;
	/** The percentage options from where the evaluation process will choose a value based on the flag's percentage evaluation attribute. */
	percentageOptions?: Array<ConfigCatUpdatePercentageOptionModelInput> | null;
	value?: ConfigCatUpdateValueModelInput | null;
};

/** Describes a condition that is based on user attributes. */
export type ConfigCatUpdateUserConditionModelInput = {
	/** The User Object attribute that the condition is based on. Can be "User ID", "Email", "Country" or any custom attribute. */
	comparisonAttribute: string;
	comparator: ConfigCatUserComparatorInput;
	comparisonValue: ConfigCatUpdateComparisonValueModelInput;
};

/** Represents the value of a Feature Flag or Setting. */
export type ConfigCatUpdateValueModelInput = {
	/** The served value in case of a boolean Feature Flag. */
	boolValue?: boolean | null;
	/** The served value in case of a text Setting. */
	stringValue?: string | null;
	/** The served value in case of a whole number Setting. */
	intValue?: number | null;
	/** The served value in case of a decimal number Setting. */
	doubleValue?: number | null;
	/** The served Variation's identifier. */
	predefinedVariationId?: string | null;
};

/** The comparison operator which defines the relation between the comparison attribute and the comparison value. */
export type ConfigCatUserComparatorInput =
	| 'isOneOf'
	| 'isNotOneOf'
	| 'containsAnyOf'
	| 'doesNotContainAnyOf'
	| 'semVerIsOneOf'
	| 'semVerIsNotOneOf'
	| 'semVerLess'
	| 'semVerLessOrEquals'
	| 'semVerGreater'
	| 'semVerGreaterOrEquals'
	| 'numberEquals'
	| 'numberDoesNotEqual'
	| 'numberLess'
	| 'numberLessOrEquals'
	| 'numberGreater'
	| 'numberGreaterOrEquals'
	| 'sensitiveIsOneOf'
	| 'sensitiveIsNotOneOf'
	| 'dateTimeBefore'
	| 'dateTimeAfter'
	| 'sensitiveTextEquals'
	| 'sensitiveTextDoesNotEqual'
	| 'sensitiveTextStartsWithAnyOf'
	| 'sensitiveTextNotStartsWithAnyOf'
	| 'sensitiveTextEndsWithAnyOf'
	| 'sensitiveTextNotEndsWithAnyOf'
	| 'sensitiveArrayContainsAnyOf'
	| 'sensitiveArrayDoesNotContainAnyOf'
	| 'textEquals'
	| 'textDoesNotEqual'
	| 'textStartsWithAnyOf'
	| 'textNotStartsWithAnyOf'
	| 'textEndsWithAnyOf'
	| 'textNotEndsWithAnyOf'
	| 'arrayContainsAnyOf'
	| 'arrayDoesNotContainAnyOf';

export type ConfigCatWebHookHttpMethodInput = 'get' | 'post';

export type ConfigCatWebhookHeaderModelInput = {
	/** The HTTP header key. */
	key: string;
	/** The HTTP header value. */
	value: string;
	/** Indicates whether the header value is sensitive. */
	isSecure?: boolean;
};

/** Represent the Feature Management permission. */
export type ConfigCatAccessType = string;

/** Represents the permission group level change request approval permission. */
export type ConfigCatApprovalPermissionType = string;

export type ConfigCatApproveRequiredEnvironmentModel = {
	/** Identifier of the Environment. */
	environmentId?: string | null;
	/** Indicates that a mandatory approval is required in this Environment before changes are applied. */
	approveRequired?: boolean | null;
	/** Name of the Environment. */
	environmentName?: string | null;
};

export type ConfigCatAuditLogItemModel = {
	auditLogId?: number | null;
	auditLogDateTime?: string | null;
	auditLogTypeEnum?: ConfigCatAuditLogType | null;
	truncated?: boolean | null;
	modelVersion?: number | null;
	auditLogType?: string | null;
	userEmail?: string | null;
	userName?: string | null;
	where?: string | null;
	why?: string | null;
	actionTarget?: string | null;
	details?: string | null;
};

export type ConfigCatAuditLogItemModelPagedList = {
	paging?: ConfigCatPagingResponseInfo | null;
	data?: Array<ConfigCatAuditLogItemModel> | null;
};

/** A complete evaluation formula. */
export type ConfigCatAuditLogSettingValueV2EvaluationFormula = {
	defaultValue?: ConfigCatValueModel | null;
	/** Optional name of the predefined variation for the default value. */
	defaultValuePredefinedVariationName?: string | null;
	/** List of targeting rules that determine when different values should be returned. */
	targetingRules?: Array<ConfigCatAuditLogSettingValueV2EvaluationFormulaTargetingRuleModel> | null;
	/** Optional name of the user attribute for percentage-based user bucketing (for A/B testing). */
	percentageEvaluationAttribute?: string | null;
};

/** A condition that needs to be evaluated to determine if a targeting rule applies to a user. Conditions can be based on user attributes, segments, or prerequisite settings. */
export type ConfigCatAuditLogSettingValueV2EvaluationFormulaConditionModel = {
	conditionType?: ConfigCatConditionType | null;
	/** The name of the user attribute to compare. (For User Conditions.) */
	comparisonAttribute?: string | null;
	userComparator?: ConfigCatUserComparator | null;
	comparisonValue?: ConfigCatComparisonValueModel | null;
	segmentComparator?: ConfigCatSegmentComparator | null;
	/** The ID of the segment referenced in this condition. (For Segment Conditions.) */
	segmentId?: string | null;
	/** The name of the segment referenced in this condition. (For Segment Conditions.) */
	segmentName?: string | null;
	prerequisiteComparator?: ConfigCatPrerequisiteComparator | null;
	/** The ID of the prerequisite setting referenced. (For Flag Conditions.) */
	prerequisiteSettingId?: number | null;
	/** The key identifier of the prerequisite setting. (For Flag Conditions.) */
	prerequisiteSettingKey?: string | null;
	prerequisiteComparisonValue?: ConfigCatValueModel | null;
	/** Optional name of the predefined variation for the prerequisite comparison value. (For Flag Conditions.) */
	prerequisiteComparisonValuePredefinedVariationName?: string | null;
};

/** A percentage option for percentage-based user bucketing (for A/B testing), specifying a percentage range and the value to return. */
export type ConfigCatAuditLogSettingValueV2EvaluationFormulaPercentageOptionModel =
	{
		/** The percentage of users (0-100) who should receive the value. */
		percentage?: number | null;
		value?: ConfigCatValueModel | null;
		/** Optional name of the predefined variation for this percentage option. */
		valuePredefinedVariationName?: string | null;
	};

/** A targeting rule that specifies conditions and value(s) to return when those conditions are met. */
export type ConfigCatAuditLogSettingValueV2EvaluationFormulaTargetingRuleModel =
	{
		value?: ConfigCatValueModel | null;
		/** Optional name of the predefined variation for the value. */
		valuePredefinedVariationName?: string | null;
		/** List of conditions that must be satisfied for this targeting rule to apply. */
		conditions?: Array<ConfigCatAuditLogSettingValueV2EvaluationFormulaConditionModel> | null;
		/** List of percentage options when percentage-based user bucketing (for A/B testing) is used in the targeting rule. */
		percentageOptions?: Array<ConfigCatAuditLogSettingValueV2EvaluationFormulaPercentageOptionModel> | null;
	};

export type ConfigCatAuditLogType = string;

/** Model representing an activity/event in a Change Request's history. */
export type ConfigCatChangeRequestActivityModel = {
	/** Identifier of the Change Request activity. */
	changeRequestActivityId?: number | null;
	changeRequestActivityType?: ConfigCatChangeRequestActivityType | null;
	/** The UTC date and time when the activity occurred. */
	date?: string | null;
	/** Identifier of the user who triggered the activity. */
	userId?: string | null;
	/** Full name of the user who triggered the activity. */
	userFullName?: string | null;
	/** Email of the user who triggered the activity. */
	userEmail?: string | null;
	/** Detailed description of the activity. */
	details?: string | null;
	/** Optional error message if the activity failed. */
	error?: string | null;
};

/** The type of activity recorded on a Change Request. */
export type ConfigCatChangeRequestActivityType = string;

/** Model representing an approval on a Change Request. */
export type ConfigCatChangeRequestApprovalModel = {
	/** Identifier of the Change Request approval. */
	changeRequestApprovalId?: number | null;
	/** Email of the user who approved the Change Request. */
	userEmail?: string | null;
	/** Full name of the user who approved the Change Request. */
	userFullName?: string | null;
	/** The UTC date and time when the Change Request was approved. */
	approvedAt?: string | null;
	/** Optional UTC date and time when the approval was dismissed. */
	dismissedAt?: string | null;
};

/** Model representing a comment on a Change Request. */
export type ConfigCatChangeRequestCommentModel = {
	/** Identifier of the Change Request comment. */
	changeRequestCommentId?: number | null;
	/** Body content of the comment. */
	body?: string | null;
	/** The UTC date and time when the comment was created. */
	createdAt?: string | null;
	/** Email of the user who created the comment. */
	userEmail?: string | null;
	/** Full name of the user who created the comment. */
	userFullName?: string | null;
	/** Optional UTC date and time when the comment was last edited. */
	editedAt?: string | null;
};

/** Model representing an issue encountered with a Change Request. */
export type ConfigCatChangeRequestIssueModel = {
	/** Identifier of the Change Request issue. */
	changeRequestIssueId?: number | null;
	issueType?: ConfigCatChangeRequestIssueType | null;
	/** Description of the issue. */
	issueDetails?: string | null;
	/** The UTC date and time when the issue was detected. */
	issueDetectedAt?: string | null;
	/** Optional UTC date and time when the issue was fixed. */
	issueFixedAt?: string | null;
};

/** The type of issue encountered with a Change Request. */
export type ConfigCatChangeRequestIssueType = string;

/** Detailed Change Request model with all information including proposed changes, comments, and approvals. */
export type ConfigCatChangeRequestModel = {
	/** Identifier of the Change Request. */
	changeRequestId?: number | null;
	/** Identifier of the Config. */
	configId?: string | null;
	/** Identifier of the Environment. */
	environmentId?: string | null;
	changeRequestStatus?: ConfigCatChangeRequestStatus | null;
	/** Indicates whether the Change Request needs attention. */
	needsAttention?: boolean | null;
	/** Title of the Change Request. */
	title?: string | null;
	/** Optional notes describing the purpose of the Change Request. */
	reason?: string | null;
	/** Optional UTC date and time when the Change Request should be applied automatically. */
	applyAt?: string | null;
	/** The UTC date and time when the Change Request was created. */
	createdAt?: string | null;
	/** Email of the user who created the Change Request. */
	creatorUserEmail?: string | null;
	/** Full name of the user who created the Change Request. */
	creatorUserFullName?: string | null;
	/** Identifier of the creator user. */
	creatorUserId?: string | null;
	/** List of proposed setting values in the Change Request. */
	settingValues?: Array<ConfigCatChangeRequestProposedChangeModel> | null;
	/** List of comments on the Change Request. */
	comments?: Array<ConfigCatChangeRequestCommentModel> | null;
	/** Indicates whether the Change Request has been approved. */
	approved?: boolean | null;
	/** List of approvals for the Change Request. */
	approvals?: Array<ConfigCatChangeRequestApprovalModel> | null;
	/** List of activities (history) on the Change Request. */
	activities?: Array<ConfigCatChangeRequestActivityModel> | null;
	/** List of issues encountered with the Change Request. */
	changeRequestIssues?: Array<ConfigCatChangeRequestIssueModel> | null;
	/** Optional UTC date and time when the Change Request was applied. */
	appliedAt?: string | null;
	/** Identifier of the user who applied the Change Request. */
	appliedByUserId?: string | null;
	/** Email of the user who applied the Change Request. */
	appliedByUserEmail?: string | null;
	/** Full name of the user who applied the Change Request. */
	appliedByUserFullName?: string | null;
	/** Optional UTC date and time when the Change Request was closed. */
	closedAt?: string | null;
	/** Identifier of the user who closed the Change Request. */
	closedByUserId?: string | null;
	/** Email of the user who closed the Change Request. */
	closedByUserEmail?: string | null;
	/** Full name of the user who closed the Change Request. */
	closedByUserFullName?: string | null;
	/** Indicates whether approval flow is bypassed. */
	bypassApproval?: boolean | null;
	/** When true, email notifications are sent to team members with approval permission about this Change Request. */
	sendNotificationsToApprovers?: boolean | null;
};

/** Model representing proposed changes to a Setting included in a Change Request. */
export type ConfigCatChangeRequestProposedChangeModel = {
	/** Identifier of the Setting to change. */
	settingId?: number | null;
	/** Key identifier of the Setting. */
	settingKey?: string | null;
	/** Display name of the Setting. */
	settingName?: string | null;
	/** Optional hint or description for the Setting. */
	settingHint?: string | null;
	settingType?: ConfigCatSettingType | null;
	/** Indicates whether this setting should validate string values as JSON values. */
	isJson?: boolean | null;
	/** Indicates whether the proposed changes to the Setting are in conflict with concurrently published changes. */
	hasConflict?: boolean | null;
	originalEvaluationFormula?: ConfigCatAuditLogSettingValueV2EvaluationFormula | null;
	proposedEvaluationFormula?: ConfigCatAuditLogSettingValueV2EvaluationFormula | null;
};

/** Model containing setting formulas for a Change Request with feature flag limitations. */
export type ConfigCatChangeRequestProposedChangesModel = {
	featureFlagLimitations?: ConfigCatFeatureFlagLimitations | null;
	/** Collection of evaluation formulas for each Setting included in the Change Request. */
	proposedChanges?: Array<ConfigCatConfigSettingFormulaModel> | null;
};

/** The lifecycle status of a Change Request. */
export type ConfigCatChangeRequestStatus = string;

/** Summary of a Change Request with essential information for list views. */
export type ConfigCatChangeRequestSummaryModel = {
	/** Identifier of the Change Request. */
	changeRequestId?: number | null;
	changeRequestStatus?: ConfigCatChangeRequestStatus | null;
	/** Indicates whether the Change Request needs attention. */
	needsAttention?: boolean | null;
	/** Title of the Change Request. */
	title?: string | null;
	/** Optional notes describing the purpose of the Change Request. */
	reason?: string | null;
	/** Optional UTC date and time when the Change Request should be applied automatically. */
	applyAt?: string | null;
	/** The UTC date and time when the Change Request was created. */
	createdAt?: string | null;
	/** Email of the user who created the Change Request. */
	creatorUserEmail?: string | null;
	/** Full name of the user who created the Change Request. */
	creatorUserFullName?: string | null;
	/** Identifier of the creator user. */
	creatorUserId?: string | null;
	/** List of the keys of Settings affected by this Change Request. */
	affectedSettingKeys?: Array<string> | null;
	/** Number of comments on the Change Request. */
	commentCount?: number | null;
	/** Indicates whether the Change Request has been approved. */
	approved?: boolean | null;
	/** Number of conflicting settings in the Change Request. */
	conflictCount?: number | null;
	/** Indicates whether approval flow is bypassed. */
	bypassApproval?: boolean | null;
	/** Optional UTC date and time when the Change Request was applied. */
	appliedAt?: string | null;
	/** Identifier of the user who applied the Change Request. */
	appliedByUserId?: string | null;
	/** Email of the user who applied the Change Request. */
	appliedByUserEmail?: string | null;
	/** Full name of the user who applied the Change Request. */
	appliedByUserFullName?: string | null;
	/** Optional UTC date and time when the Change Request was closed. */
	closedAt?: string | null;
	/** Identifier of the user who closed the Change Request. */
	closedByUserId?: string | null;
	/** Email of the user who closed the Change Request. */
	closedByUserEmail?: string | null;
	/** Full name of the user who closed the Change Request. */
	closedByUserFullName?: string | null;
	/** When true, email notifications are sent to team members with approval permission about this Change Request. */
	sendNotificationsToApprovers?: boolean | null;
};

export type ConfigCatChangeRequestSummaryModelPagedList = {
	paging?: ConfigCatPagingResponseInfo | null;
	data?: Array<ConfigCatChangeRequestSummaryModel> | null;
};

/** Wrapper model for a paginated list of Change Requests. */
export type ConfigCatChangeRequestsModel = {
	changeRequests?: ConfigCatChangeRequestSummaryModelPagedList | null;
};

export type ConfigCatCodeReferenceModel = {
	/** The source control branch on where the scan was performed. (Source of the branch selector on the ConfigCat Dashboard) */
	branch?: string | null;
	/** The actual references to the given Feature Flag or Setting. */
	references?: Array<ConfigCatReferenceLinesModel> | null;
	/** The related commit's URL. */
	commitUrl?: string | null;
	/** The related commit's hash. */
	commitHash?: string | null;
	/** The date and time when the reference report was uploaded. */
	syncedAt?: string | null;
	/** The source control repository that contains the scanned code. */
	repository?: string | null;
	/** The identifier of the reference report. */
	codeReferenceId?: string | null;
	/** The code reference scanning tool's name. */
	uploader?: string | null;
};

export type ConfigCatComparisonValueListModel = {
	/** The actual comparison value. */
	value?: string | null;
	/** An optional hint for the comparison value. */
	hint?: string | null;
};

/** The value that the user object's attribute is compared to. */
export type ConfigCatComparisonValueModel = {
	/** The string representation of the comparison value. */
	stringValue?: string | null;
	/** The number representation of the comparison value. */
	doubleValue?: number | null;
	/** The list representation of the comparison value. */
	listValue?: Array<ConfigCatComparisonValueListModel> | null;
};

export type ConfigCatConditionModel = {
	userCondition?: ConfigCatUserConditionModel | null;
	segmentCondition?: ConfigCatSegmentConditionModel | null;
	prerequisiteFlagCondition?: ConfigCatPrerequisiteFlagConditionModel | null;
};

export type ConfigCatConditionType = string;

/** Details of the Config. */
export type ConfigCatConfigModel = {
	product?: ConfigCatProductModel | null;
	/** Identifier of the Config. */
	configId?: string | null;
	/** Name of the Config. */
	name?: string | null;
	/** Description of the Config. */
	description?: string | null;
	/** The order of the Config represented on the ConfigCat Dashboard. */
	order?: number | null;
	migratedConfigId?: string | null;
	evaluationVersion?: ConfigCatEvaluationVersion | null;
};

export type ConfigCatConfigSettingFormulaModel = {
	/** The version identifier of the last change made to the Feature Flag or Setting in the Environment. It can be used to make sure concurrent updates are not overwriting each other. If the version identifier does not match the current version, the update will be rejected with a 409 Conflict response. */
	lastVersionId?: string | null;
	defaultValue?: ConfigCatValueModel | null;
	/** The targeting rules of the Feature Flag or Setting. */
	targetingRules?: Array<ConfigCatTargetingRuleModel> | null;
	setting?: ConfigCatSettingDataV2Model | null;
	/** The last updated date and time when the Feature Flag or Setting. */
	updatedAt?: string | null;
	/** The user attribute used for percentage evaluation. If not set, it defaults to the `Identifier` user object attribute. */
	percentageEvaluationAttribute?: string | null;
	/** The email of the user who last updated the Feature Flag or Setting. */
	lastUpdaterUserEmail?: string | null;
	/** The name of the user who last updated the Feature Flag or Setting. */
	lastUpdaterUserFullName?: string | null;
	/** The integration links attached to the Feature Flag or Setting. */
	integrationLinks?: Array<ConfigCatIntegrationLinkModel> | null;
	/** The tags attached to the Feature Flag or Setting. */
	settingTags?: Array<ConfigCatSettingTagModel> | null;
	/** List of Feature Flag and Setting IDs where the actual Feature Flag or Setting is prerequisite. */
	settingIdsWherePrerequisite?: Array<number> | null;
	/** The number of change requests for the Feature Flag or Setting. */
	changeRequestCount?: number | null;
};

export type ConfigCatConfigSettingFormulasModel = {
	config?: ConfigCatConfigModel | null;
	environment?: ConfigCatEnvironmentModel | null;
	/** Indicates whether you have Read-only access to the Environment. */
	readOnly?: boolean | null;
	/** Evaluation descriptors of each updated Feature Flag and Setting. */
	settingFormulas?: Array<ConfigCatConfigSettingFormulaModel> | null;
	featureFlagLimitations?: ConfigCatFeatureFlagLimitations | null;
	/** Indicates that a mandatory approval is required for saving and publishing. */
	approveRequired?: boolean | null;
	/** Indicates whether the user can bypass the approval flow. */
	canBypassApproval?: boolean | null;
	/** Indicates that a mandatory note is required for saving and publishing. */
	reasonRequired?: boolean | null;
};

export type ConfigCatConfigSettingValueModel = {
	setting?: ConfigCatSettingDataModel | null;
	/** The last updated date and time when the Feature Flag or Setting. */
	updatedAt?: string | null;
	/** The email of the user who last updated the Feature Flag or Setting. */
	lastUpdaterUserEmail?: string | null;
	/** The name of the user who last updated the Feature Flag or Setting. */
	lastUpdaterUserFullName?: string | null;
	/** The integration links attached to the Feature Flag or Setting. */
	integrationLinks?: Array<ConfigCatIntegrationLinkModel> | null;
	/** The tags attached to the Feature Flag or Setting. */
	settingTags?: Array<ConfigCatSettingTagModel> | null;
	/** The targeting rule collection. */
	rolloutRules?: Array<ConfigCatRolloutRuleModel> | null;
	/** The percentage rule collection. */
	rolloutPercentageItems?: Array<ConfigCatRolloutPercentageItemModel> | null;
	/** The value to serve. It must respect the setting type. In some generated clients for strictly typed languages you may use double/float properties to handle integer values. */
	value?: ConfigCatSettingValueType | null;
};

export type ConfigCatConfigSettingValuesModel = {
	config?: ConfigCatConfigModel | null;
	environment?: ConfigCatEnvironmentModel | null;
	readOnly?: boolean | null;
	settingValues?: Array<ConfigCatConfigSettingValueModel> | null;
	featureFlagLimitations?: ConfigCatFeatureFlagLimitations | null;
};

/** The connection preferences for the proxy profile, including SDK poll interval and webhook proxy URL. */
export type ConfigCatConnectionPreferences = {
	/** The SDK poll interval in seconds that determines how often SDKs should fetch config JSON updates. */
	sdkPollInterval?: number | null;
	webhookNotification?: ConfigCatWebhookNotification | null;
};

export type ConfigCatDeleteIntegrationLinkModel = {
	hasRemainingIntegrationLink?: boolean | null;
};

export type ConfigCatDeletedSettingModel = {
	/** Key of the Feature Flag or Setting. */
	key?: string | null;
	/** Name of the Feature Flag or Setting. */
	name?: string | null;
	/** Description of the Feature Flag or Setting. */
	hint?: string | null;
	settingType?: ConfigCatSettingType | null;
};

/** Represents the detailed request and traffic usage for a single Config/Environment entry. */
export type ConfigCatDetailedStatisticV2Model = {
	/** The date for which the usage was recorded. */
	date?: string | null;
	/** The identifier of the Product associated with the usage. */
	productId?: string | null;
	/** The name of the Product associated with the usage. */
	productName?: string | null;
	/** The identifier of the Config associated with the usage. */
	configId?: string | null;
	/** The name of the Config associated with the usage. */
	configName?: string | null;
	/** The identifier of the Environment associated with the usage, if available. */
	environmentId?: string | null;
	/** The name of the Environment associated with the usage. */
	environmentName?: string | null;
	/** The SDK type that generated the usage. */
	sdk?: string | null;
	/** The SDK key used for the request. */
	sdkKey?: string | null;
	/** The number of requests recorded for the entry. */
	requestCount?: number | null;
	/** The total response payload size in kilobytes for the entry. */
	responseKiloBytes?: number | null;
};

/** Represent the environment specific Feature Management permission. */
export type ConfigCatEnvironmentAccessType = string;

/** Represents the environment specific change request approval permission. */
export type ConfigCatEnvironmentApprovalPermissionType = string;

/** Details of the Environment. */
export type ConfigCatEnvironmentModel = {
	product?: ConfigCatProductModel | null;
	/** Identifier of the Environment. */
	environmentId?: string | null;
	/** Name of the Environment. */
	name?: string | null;
	/** The configured color of the Environment. */
	color?: string | null;
	/** Description of the Environment. */
	description?: string | null;
	/** The order of the Environment represented on the ConfigCat Dashboard. */
	order?: number | null;
	/** Determines whether a mandatory reason must be given every time when the Feature Flags or Settings in the given Environment are saved. */
	reasonRequired?: boolean | null;
	/** Determines whether changes must be approved before they are applied in the given Environment. */
	approveRequired?: boolean | null;
};

/** Determines the evaluation version of a Config. Using `v2` enables the new features of Config V2 (https://configcat.com/docs/advanced/config-v2). */
export type ConfigCatEvaluationVersion = string;

/** Subscription limitations regarding Feature flag or Setting values and targeting. */
export type ConfigCatFeatureFlagLimitations = {
	/** Maximum number of percentage options a Feature Flag or Setting can have within a targeting rule. */
	maxPercentageOptionCount?: number | null;
	/** Maximum number of targeting rules a Feature Flag or Setting can have. */
	maxTargetingRuleCount?: number | null;
	/** Maximum length of a text comparison value. */
	maxComparisonValueLength?: number | null;
	/** Maximum item count of a list comparison value. */
	maxComparisonValueListLength?: number | null;
	/** Maximum length of a list comparison value's item. */
	maxComparisonValueListItemLength?: number | null;
	/** Maximum length of a text Setting's value. */
	maxStringFlagValueLength?: number | null;
	/** Maximum number of `AND` conditions a Feature Flag or Setting can have within a targeting rule. */
	maxConditionPerTargetingRuleCount?: number | null;
};

export type ConfigCatIntegrationLinkDetail = {
	product?: ConfigCatProductModel | null;
	config?: ConfigCatConfigModel | null;
	environment?: ConfigCatEnvironmentModel | null;
	setting?: ConfigCatSettingDataModel | null;
	readOnly?: boolean | null;
	status?: string | null;
};

export type ConfigCatIntegrationLinkDetailsModel = {
	details?: Array<ConfigCatIntegrationLinkDetail> | null;
	allIntegrationLinkCount?: number | null;
};

export type ConfigCatIntegrationLinkModel = {
	key?: string | null;
	description?: string | null;
	integrationLinkType?: ConfigCatIntegrationLinkType | null;
	url?: string | null;
};

export type ConfigCatIntegrationLinkType = string;

/** Details of the Integration. */
export type ConfigCatIntegrationModel = {
	product?: ConfigCatProductModel | null;
	/** Identifier of the Integration. */
	integrationId?: string | null;
	/** Name of the Integration. */
	name?: string | null;
	integrationType?: ConfigCatIntegrationType | null;
	/** Parameters of the Integration. */
	parameters?: { [key: string]: string } | null;
	/** List of Environment IDs that are connected with this Integration. If the list is empty, all of the Environments are connected. */
	environmentIds?: Array<string> | null;
	/** List of Config IDs that are connected with this Integration. If the list is empty, all of the Configs are connected. */
	configIds?: Array<string> | null;
};

export type ConfigCatIntegrationType = string;

export type ConfigCatIntegrationsModel = {
	/** The Integrations of the Product. */
	integrations?: Array<ConfigCatIntegrationModel> | null;
};

export type ConfigCatInvitationModel = {
	/** The identifier of the Invitation. */
	invitationId?: string | null;
	/** The invited user's email address. */
	email?: string | null;
	/** The identifier of the Permission Group the user was invited to. */
	permissionGroupId?: number | null;
	/** Creation time of the Invitation. */
	createdAt?: string | null;
	/** Determines whether the Invitation is expired. */
	expired?: boolean | null;
};

/** Determines the Feature Flag key generation mode. */
export type ConfigCatKeyGenerationMode = string;

export type ConfigCatMeModel = {
	id?: string | null;
	email?: string | null;
	fullName?: string | null;
};

export type ConfigCatMemberModel = {
	/** Identifier of the Member. */
	userId?: string | null;
	/** Identifier of the Product where the Member has access. */
	productId?: string | null;
	/** Identifier of the Member's Permission Group. */
	permissionGroupId?: number | null;
	/** Name of the Member. */
	fullName?: string | null;
	/** Email of the Member. */
	email?: string | null;
};

/** Describes an Organization Admin. */
export type ConfigCatOrganizationAdminModel = {
	/** Identifier of the Organization Admin. */
	userId?: string | null;
	/** Name of the Organization Admin. */
	fullName?: string | null;
	/** Email of the OrganizationAdmin. */
	email?: string | null;
	/** Determines whether 2FA is enabled for the Organization Admin. */
	twoFactorEnabled?: boolean | null;
};

export type ConfigCatOrganizationInvitationModel = {
	/** The identifier of the Invitation. */
	invitationId?: string | null;
	/** The invited user's email address. */
	email?: string | null;
	/** The identifier of the Product the user was invited to. */
	productId?: string | null;
	/** The name of the Product the user was invited to. */
	productName?: string | null;
	/** The identifier of the Permission Group the user was invited to. */
	permissionGroupId?: number | null;
	/** Creation time of the Invitation. */
	createdAt?: string | null;
	/** Determines whether the Invitation is expired. */
	expired?: boolean | null;
	/** Expiration time of the Invitation. */
	expires?: string | null;
};

export type ConfigCatOrganizationLimitations = {
	/** Maximum number of percentage options a Feature Flag or Setting can have within a targeting rule. */
	maxPercentageOptionCount?: number | null;
	/** Maximum number of targeting rules a Feature Flag or Setting can have. */
	maxTargetingRuleCount?: number | null;
	/** Maximum length of a text comparison value. */
	maxComparisonValueLength?: number | null;
	/** Maximum item count of a list comparison value. */
	maxComparisonValueListLength?: number | null;
	/** Maximum length of a list comparison value's item. */
	maxComparisonValueListItemLength?: number | null;
	/** Maximum length of a text Setting's value. */
	maxStringFlagValueLength?: number | null;
	/** Maximum number of `AND` conditions a Feature Flag or Setting can have within a targeting rule. */
	maxConditionPerTargetingRuleCount?: number | null;
	/** The maximum number of predefined variations allowed for a Feature Flag or Setting. */
	maxPredefinedVariations?: number | null;
};

/** Describes an Organization Member. */
export type ConfigCatOrganizationMemberModel = {
	/** Identifier of the Organization Admin. */
	userId?: string | null;
	/** Name of the Organization Admin. */
	fullName?: string | null;
	/** Email of the OrganizationAdmin. */
	email?: string | null;
	/** Determines whether 2FA is enabled for the Organization Admin. */
	twoFactorEnabled?: boolean | null;
	/** The permissions of the Member. */
	permissions?: Array<ConfigCatOrganizationPermissionModel> | null;
};

export type ConfigCatOrganizationMembersModel = {
	/** List of Organization Admins. */
	admins?: Array<ConfigCatOrganizationAdminModel> | null;
	/** List of Billing Managers. */
	billingManagers?: Array<ConfigCatOrganizationAdminModel> | null;
	/** List of Organization Members. */
	members?: Array<ConfigCatOrganizationMemberModel> | null;
};

/** Details of the Organization. */
export type ConfigCatOrganizationModel = {
	/** Identifier of the Organization. */
	organizationId?: string | null;
	/** Name of the Organization. */
	name?: string | null;
};

/** Represents the aggregated monthly usage statistics for an Organization. */
export type ConfigCatOrganizationMonthlyStatisticV2Model = {
	/** The date for which the aggregate statistics are reported. */
	date?: string | null;
	/** The total request volume in millions for the period. */
	millionRequestCount?: number | null;
	/** The total network traffic in megabytes for the period. */
	responseMegaBytes?: number | null;
	/** Indicates whether the request quota was exceeded. */
	overLimit?: boolean | null;
	/** Indicates whether the network traffic quota was exceeded. */
	overNetworkTrafficLimit?: boolean | null;
	/** The monthly request quota limit in millions. */
	millionRequestLimitPerMonth?: number | null;
	/** The monthly network traffic quota limit in gigabytes. */
	networkTrafficGigaByteLimitPerMonth?: number | null;
	/** The number of Public API calls recorded for the period. */
	publicApiCallCount?: number | null;
};

/** Describes the Member's Permission Group within a Product. */
export type ConfigCatOrganizationPermissionGroupModel = {
	/** Identifier of the Member's Permission Group. */
	permissionGroupId?: number | null;
	/** Name of the Member's Permission Group. */
	name?: string | null;
};

/** Describes the Member's permission. */
export type ConfigCatOrganizationPermissionModel = {
	product?: ConfigCatOrganizationProductModel | null;
	permissionGroup?: ConfigCatOrganizationPermissionGroupModel | null;
};

/** Describes the Member's Product. */
export type ConfigCatOrganizationProductModel = {
	/** Identifier of the Member's Product. */
	productId?: string | null;
	/** Name of the Member's Product. */
	name?: string | null;
};

export type ConfigCatPagingResponseInfo = {
	currentPage?: number | null;
	totalPages?: number | null;
	pageSize?: number | null;
	totalCount?: number | null;
	hasPrevious?: boolean | null;
	hasNext?: boolean | null;
};

export type ConfigCatPercentageOptionModel = {
	/** A number between 0 and 100 that represents a randomly allocated fraction of the users. */
	percentage?: number | null;
	value?: ConfigCatValueModel | null;
};

export type ConfigCatPermissionGroupEnvironmentAccessModel = {
	/** Identifier of the Environment. */
	environmentId?: string | null;
	/** Name of the Environment. */
	name?: string | null;
	/** Color of the Environment. */
	color?: string | null;
	/** Description of the Environment. */
	description?: string | null;
	/** The order of the Environment represented on the ConfigCat Dashboard. */
	order?: number | null;
	/** Determines whether a mandatory reason must be given every time when the Feature Flags or Settings in the given Environment are saved. */
	reasonRequired?: boolean | null;
	/** Determines whether changes must be approved before they are applied in the given Environment. */
	approveRequired?: boolean | null;
	environmentAccessType?: ConfigCatEnvironmentAccessType | null;
};

export type ConfigCatPermissionGroupEnvironmentApprovalPermissionModel = {
	/** Identifier of the Environment. */
	environmentId?: string | null;
	environmentApprovalPermissionType?: ConfigCatEnvironmentApprovalPermissionType | null;
};

export type ConfigCatPermissionGroupModel = {
	/** Identifier of the Permission Group. */
	permissionGroupId?: number | null;
	/** Name of the Permission Group. */
	name?: string | null;
	/** Group members can manage team members. */
	canManageMembers?: boolean | null;
	/** Group members can create/update Configs. */
	canCreateOrUpdateConfig?: boolean | null;
	/** Group members can delete Configs. */
	canDeleteConfig?: boolean | null;
	/** Group members can create/update Environments. */
	canCreateOrUpdateEnvironment?: boolean | null;
	/** Group members can delete Environments. */
	canDeleteEnvironment?: boolean | null;
	/** Group members can create/update Feature Flags and Settings. */
	canCreateOrUpdateSetting?: boolean | null;
	/** Group members can attach/detach Tags to Feature Flags and Settings. */
	canTagSetting?: boolean | null;
	/** Group members can delete Feature Flags and Settings. */
	canDeleteSetting?: boolean | null;
	/** Group members can create/update Tags. */
	canCreateOrUpdateTag?: boolean | null;
	/** Group members can delete Tags. */
	canDeleteTag?: boolean | null;
	/** Group members can create/update/delete Webhooks. */
	canManageWebhook?: boolean | null;
	/** Group members can use the export/import feature. */
	canUseExportImport?: boolean | null;
	/** Group members can update Product preferences. */
	canManageProductPreferences?: boolean | null;
	/** Group members can add and configure integrations. */
	canManageIntegrations?: boolean | null;
	/** Group members has access to SDK keys. */
	canViewSdkKey?: boolean | null;
	/** Group members can rotate SDK keys. */
	canRotateSdkKey?: boolean | null;
	/** Group members can create/update Segments. */
	canCreateOrUpdateSegments?: boolean | null;
	/** Group members can delete Segments. */
	canDeleteSegments?: boolean | null;
	/** Group members has access to audit logs. */
	canViewProductAuditLog?: boolean | null;
	/** Group members has access to product statistics. */
	canViewProductStatistics?: boolean | null;
	/** Group members can disable two-factor authentication for other members. */
	canDisable2FA?: boolean | null;
	accessType?: ConfigCatAccessType | null;
	newEnvironmentAccessType?: ConfigCatEnvironmentAccessType | null;
	/** List of environment specific permissions. */
	environmentAccesses?: Array<ConfigCatPermissionGroupEnvironmentAccessModel> | null;
	product?: ConfigCatProductModel | null;
	approvalPermissionType?: ConfigCatApprovalPermissionType | null;
	newEnvironmentApprovalPermissionType?: ConfigCatEnvironmentApprovalPermissionType | null;
	/** List of environment specific approval permissions. */
	environmentApprovalPermissions?: Array<ConfigCatPermissionGroupEnvironmentApprovalPermissionModel> | null;
};

export type ConfigCatPredefinedVariationChangeRequestUsageModel = {
	changeRequestId?: number | null;
	changeRequestTitle?: string | null;
	settingId?: number | null;
	environmentId?: string | null;
};

export type ConfigCatPredefinedVariationEnvironmentModel = {
	/** The identifier of the Environment. */
	environmentId?: string | null;
	/** The name of the Environment. */
	name?: string | null;
	accessType?: ConfigCatEnvironmentAccessType | null;
};

/** A Predefined Variation. */
export type ConfigCatPredefinedVariationModel = {
	value?: ConfigCatPredefinedVariationValueModel | null;
	/** The name of the Predefined Variation, shown on the Dashboard UI. If not set, the Value will be shown. */
	name?: string | null;
	/** The name of the Predefined Variation, shown on the Dashboard UI. If not set, the Value will be shown. */
	hint?: string | null;
	/** The Predefined Variation's identifier. */
	predefinedVariationId?: string | null;
};

export type ConfigCatPredefinedVariationUsageModel = {
	settingId?: number | null;
	environmentId?: string | null;
};

/** Represents the value of a Predefined Variation. */
export type ConfigCatPredefinedVariationValueModel = {
	/** The served value in case of a boolean Feature Flag. */
	boolValue?: boolean | null;
	/** The served value in case of a text Setting. */
	stringValue?: string | null;
	/** The served value in case of a whole number Setting. */
	intValue?: number | null;
	/** The served value in case of a decimal number Setting. */
	doubleValue?: number | null;
};

export type ConfigCatPredefinedVariationWithUsagesModel = {
	value?: ConfigCatPredefinedVariationValueModel | null;
	/** The name of the Predefined Variation, shown on the Dashboard UI. If not set, the Value will be shown. */
	name?: string | null;
	/** The name of the Predefined Variation, shown on the Dashboard UI. If not set, the Value will be shown. */
	hint?: string | null;
	/** The Predefined Variation's identifier. */
	predefinedVariationId?: string | null;
	/** The Feature Flag or Setting Variation's usages in the given Environments. */
	usages?: Array<ConfigCatPredefinedVariationUsageModel> | null;
	/** The Feature Flag or Setting Variation's usages in the Environments you don't have access to. */
	usagesInOtherEnvironments?: number | null;
	/** The Feature Flag or Setting Variation's usages in the given Change Requests. */
	changeRequestUsages?: Array<ConfigCatPredefinedVariationChangeRequestUsageModel> | null;
	/** The Feature Flag or Setting Variation's usages in the Change Requests you don't have access to. */
	changeRequestUsagesInOtherEnvironments?: number | null;
};

export type ConfigCatPredefinedVariationsModel = {
	/** The Feature Flag or Setting's Variations. */
	predefinedVariations?: Array<ConfigCatPredefinedVariationModel> | null;
	/** The maximum number of predefined variations allowed for the Feature Flag or Setting. */
	maxPredefinedVariations?: number | null;
};

export type ConfigCatPredefinedVariationsWithUsagesModel = {
	/** Key of the Feature Flag or Setting. */
	settingKey?: string | null;
	settingType?: ConfigCatSettingType | null;
	/** The Feature Flag or Setting's Variations. */
	predefinedVariations?: Array<ConfigCatPredefinedVariationWithUsagesModel> | null;
	/** The Environment descriptors for the Variations' usages. */
	environments?: Array<ConfigCatPredefinedVariationEnvironmentModel> | null;
	/** The maximum number of predefined variations allowed for the Feature Flag or Setting. */
	maxPredefinedVariations?: number | null;
};

export type ConfigCatPreferencesModel = {
	/** Indicates that a mandatory note required for saving and publishing. */
	reasonRequired?: boolean | null;
	keyGenerationMode?: ConfigCatKeyGenerationMode | null;
	/** Indicates whether a variation ID's must be shown on the ConfigCat Dashboard. */
	showVariationId?: boolean | null;
	/** List of Environments where mandatory note must be set before saving and publishing. */
	reasonRequiredEnvironments?: Array<ConfigCatReasonRequiredEnvironmentModel> | null;
	/** Indicates whether Feature flags and Settings must have a hint. */
	mandatorySettingHint?: boolean | null;
	/** Indicates that a mandatory approval is required for saving and publishing. */
	approveRequired?: boolean | null;
	/** List of Environments where mandatory approval must be given before changes are applied. */
	approveRequiredEnvironments?: Array<ConfigCatApproveRequiredEnvironmentModel> | null;
};

/** Prerequisite flag comparison operator used during the evaluation process. */
export type ConfigCatPrerequisiteComparator = string;

/** Describes a condition that is based on a prerequisite flag. */
export type ConfigCatPrerequisiteFlagConditionModel = {
	/** The prerequisite flag's identifier. */
	prerequisiteSettingId?: number | null;
	comparator?: ConfigCatPrerequisiteComparator | null;
	prerequisiteComparisonValue?: ConfigCatValueModel | null;
};

/** Details of the Product. */
export type ConfigCatProductModel = {
	organization?: ConfigCatOrganizationModel | null;
	/** Identifier of the Product. */
	productId?: string | null;
	/** Name of the Product. */
	name?: string | null;
	/** Description of the Product. */
	description?: string | null;
	/** The order of the Product represented on the ConfigCat Dashboard. Determined from an ascending sequence of integers. */
	order?: number | null;
	/** Determines whether a mandatory reason must be given every time when the Feature Flags or Settings within a Product are saved. */
	reasonRequired?: boolean | null;
	/** Determines whether changes must be approved before they are applied within a Product. */
	approveRequired?: boolean | null;
};

/** Represents the aggregated monthly usage statistics for a Product. */
export type ConfigCatProductMonthlyStatisticV2Model = {
	/** The identifier of the Product associated with the statistics. */
	productId?: string | null;
	/** The date for which the statistics are reported. */
	date?: string | null;
	/** The total request volume in millions for the Product. */
	millionRequestCount?: number | null;
	/** The total network traffic in megabytes for the Product. */
	responseMegaBytes?: number | null;
};

export type ConfigCatProxyProfileListModel = {
	/** The list of proxy profiles. */
	profiles?: Array<ConfigCatProxyProfileModel> | null;
};

export type ConfigCatProxyProfileModel = {
	/** The unique identifier of the proxy profile. */
	proxyProfileId?: string | null;
	/** The name of the proxy profile. */
	name?: string | null;
	/** The description of the proxy profile. */
	description?: string | null;
	/** The date and time when the proxy profile was last accessed. */
	lastAccessedAt?: string | null;
	connectionPreferences?: ConfigCatConnectionPreferences | null;
	sdkKeySelectionRules?: Array<ConfigCatProxyProfileSelectionRule> | null;
};

export type ConfigCatProxyProfileSdkKeyItem = {
	/** The primary SDK Key of the Config / Environment pair selected for the Proxy Profile. */
	primarySdkKey?: string | null;
	/** The secondary SDK Key of the Config / Environment pair selected for the Proxy Profile. */
	secondarySdkKey?: string | null;
	/** The SDK ID identifying the Config / Environment pair selected for the Proxy Profile. */
	sdkId?: string | null;
	/** The identifier of the Config associated with the SDK key. */
	configId?: string | null;
	/** The identifier of the Environment associated with the SDK key. */
	environmentId?: string | null;
};

export type ConfigCatProxyProfileSdkKeysListModel = {
	/** The list of SDK keys (with additional metadata) selected for the Proxy Profile. */
	items?: Array<ConfigCatProxyProfileSdkKeyItem> | null;
};

export type ConfigCatProxyProfileSecretModel = {
	/** The secret token associated with the proxy profile. */
	secretToken?: string | null;
};

export type ConfigCatProxyProfileSelectionRule = {
	kind?: ConfigCatSelectionRuleKind | null;
	/** Defines the filter for matching Products by their unique identifier. */
	productIdFilter?: string | null;
	/** Defines the filter for matching Configs by their unique identifier. */
	configIdFilter?: string | null;
	/** Defines the filter for matching Environments by their unique identifier. */
	environmentIdFilter?: string | null;
	/** Specifies a filter to match Product names in the proxy profile selection rule. It accepts wildcards (*). */
	productNameMatchFilter?: string | null;
	/** Specifies a filter to match Config names in the proxy profile selection rule. It accepts wildcards (*). */
	configNameMatchFilter?: string | null;
	/** Specifies a filter to match Environment names in the proxy profile selection rule. It accepts wildcards (*). */
	environmentNameMatchFilter?: string | null;
};

export type ConfigCatReasonRequiredEnvironmentModel = {
	/** Identifier of the Environment. */
	environmentId?: string | null;
	/** Indicates that a mandatory note is required in this Environment for saving and publishing. */
	reasonRequired?: boolean | null;
	/** Name of the Environment. */
	environmentName?: string | null;
};

/** Determines a code reference line. */
export type ConfigCatReferenceLineModel = {
	/** The content of the reference line. */
	lineText?: string | null;
	/** The line number. */
	lineNumber?: number | null;
};

export type ConfigCatReferenceLinesModel = {
	/** The file's name in where the code reference has been found. (Appears on the ConfigCat Dashboard) */
	file?: string | null;
	/** The file's url. (Used to point to the file on the repository's website) */
	fileUrl?: string | null;
	/** The lines before the actual reference line. */
	preLines?: Array<ConfigCatReferenceLineModel> | null;
	/** The lines after the actual reference line. */
	postLines?: Array<ConfigCatReferenceLineModel> | null;
	referenceLine?: ConfigCatReferenceLineModel | null;
};

export type ConfigCatRolloutPercentageItemModel = {
	/** The percentage value for the rule. */
	percentage?: number | null;
	/** The value to serve when the user falls in the percentage rule. It must respect the setting type. In some generated clients for strictly typed languages you may use double/float properties to handle integer values. */
	value?: ConfigCatSettingValueType | null;
};

/** The comparison operator the evaluation process must use when it compares the given user attribute's value with the comparison value. */
export type ConfigCatRolloutRuleComparator = string;

export type ConfigCatRolloutRuleModel = {
	/** The user attribute to compare. */
	comparisonAttribute?: string | null;
	comparator?: ConfigCatRolloutRuleComparator | null;
	/** The value to compare against. */
	comparisonValue?: string | null;
	/** The value to serve when the comparison matches. It must respect the setting type. In some generated clients for strictly typed languages you may use double/float properties to handle integer values. */
	value?: ConfigCatSettingValueType | null;
	segmentComparator?: ConfigCatSegmentComparator | null;
	/** The segment to compare against. */
	segmentId?: string | null;
};

export type ConfigCatSdkKeysModel = {
	/** The primary SDK key. */
	primary?: string | null;
	/** The secondary SDK key. */
	secondary?: string | null;
};

/** The segment comparison operator used during the evaluation process. */
export type ConfigCatSegmentComparator = string;

/** Describes a condition that is based on a segment. */
export type ConfigCatSegmentConditionModel = {
	/** The segment's identifier. */
	segmentId?: string | null;
	comparator?: ConfigCatSegmentComparator | null;
};

export type ConfigCatSegmentListModel = {
	product?: ConfigCatProductModel | null;
	/** Identifier of the Segment. */
	segmentId?: string | null;
	/** Name of the Segment. */
	name?: string | null;
	/** Description of the Segment. */
	description?: string | null;
	/** The email of the user who created the Segment. */
	creatorEmail?: string | null;
	/** The name of the user who created the Segment. */
	creatorFullName?: string | null;
	/** The date and time when the Segment was created. */
	createdAt?: string | null;
	/** The email of the user who last updated the Segment. */
	lastUpdaterEmail?: string | null;
	/** The name of the user who last updated the Segment. */
	lastUpdaterFullName?: string | null;
	/** The date and time when the Segment was last updated. */
	updatedAt?: string | null;
	/** Determines how many Feature Flags and Settings are using the Segment. */
	usage?: number | null;
};

export type ConfigCatSegmentModel = {
	product?: ConfigCatProductModel | null;
	/** Identifier of the Segment. */
	segmentId?: string | null;
	/** Name of the Segment. */
	name?: string | null;
	/** Description of the Segment. */
	description?: string | null;
	/** The email of the user who created the Segment. */
	creatorEmail?: string | null;
	/** The name of the user who created the Segment. */
	creatorFullName?: string | null;
	/** The date and time when the Segment was created. */
	createdAt?: string | null;
	/** The email of the user who last updated the Segment. */
	lastUpdaterEmail?: string | null;
	/** The name of the user who last updated the Segment. */
	lastUpdaterFullName?: string | null;
	/** The date and time when the Segment was last updated. */
	updatedAt?: string | null;
	/** The user's attribute the evaluation process must take into account. */
	comparisonAttribute?: string | null;
	comparator?: ConfigCatRolloutRuleComparator | null;
	/** The value to compare with the given user attribute's value. */
	comparisonValue?: string | null;
};

/** Defines the types of SDK selection rules that can be applied to proxy profiles. */
export type ConfigCatSelectionRuleKind = string;

/** Metadata of a Feature Flag or Setting. */
export type ConfigCatSettingDataModel = {
	/** Identifier of the Feature Flag or Setting. */
	settingId?: number | null;
	/** Key of the Feature Flag or Setting. */
	key?: string | null;
	/** Name of the Feature Flag or Setting. */
	name?: string | null;
	/** Description of the Feature Flag or Setting. */
	hint?: string | null;
	settingType?: ConfigCatSettingType | null;
	/** Indicates whether this setting should validate string values as JSON values. */
	isJson?: boolean | null;
	/** The order of the Feature Flag or Setting represented on the ConfigCat Dashboard. */
	order?: number | null;
	/** The creation time of the Feature Flag or Setting. */
	createdAt?: string | null;
	/** The user's email address who created the Feature Flag or Setting. */
	creatorEmail?: string | null;
	/** The user's name who created the Feature Flag or Setting. */
	creatorFullName?: string | null;
	isWatching?: boolean | null;
};

/** Metadata of a Feature Flag or Setting. */
export type ConfigCatSettingDataV2Model = {
	/** Identifier of the Feature Flag or Setting. */
	settingId?: number | null;
	/** Key of the Feature Flag or Setting. */
	key?: string | null;
	/** Name of the Feature Flag or Setting. */
	name?: string | null;
	/** Description of the Feature Flag or Setting. */
	hint?: string | null;
	settingType?: ConfigCatSettingType | null;
	/** Indicates whether this setting should validate string values as JSON values. */
	isJson?: boolean | null;
	/** The order of the Feature Flag or Setting represented on the ConfigCat Dashboard. */
	order?: number | null;
	/** The creation time of the Feature Flag or Setting. */
	createdAt?: string | null;
	/** The user's email address who created the Feature Flag or Setting. */
	creatorEmail?: string | null;
	/** The user's name who created the Feature Flag or Setting. */
	creatorFullName?: string | null;
	/** A collection of Variations for a Feature Flag or Setting. */
	predefinedVariations?: Array<ConfigCatPredefinedVariationModel> | null;
	isWatching?: boolean | null;
};

export type ConfigCatSettingFormulaModel = {
	/** The version identifier of the last change made to the Feature Flag or Setting in the Environment. It can be used to make sure concurrent updates are not overwriting each other. If the version identifier does not match the current version, the update will be rejected with a 409 Conflict response. */
	lastVersionId?: string | null;
	defaultValue?: ConfigCatValueModel | null;
	/** The targeting rules of the Feature Flag or Setting. */
	targetingRules?: Array<ConfigCatTargetingRuleModel> | null;
	setting?: ConfigCatSettingDataV2Model | null;
	/** The last updated date and time when the Feature Flag or Setting. */
	updatedAt?: string | null;
	/** The user attribute used for percentage evaluation. If not set, it defaults to the `Identifier` user object attribute. */
	percentageEvaluationAttribute?: string | null;
	/** The email of the user who last updated the Feature Flag or Setting. */
	lastUpdaterUserEmail?: string | null;
	/** The name of the user who last updated the Feature Flag or Setting. */
	lastUpdaterUserFullName?: string | null;
	/** The integration links attached to the Feature Flag or Setting. */
	integrationLinks?: Array<ConfigCatIntegrationLinkModel> | null;
	/** The tags attached to the Feature Flag or Setting. */
	settingTags?: Array<ConfigCatSettingTagModel> | null;
	/** List of Feature Flag and Setting IDs where the actual Feature Flag or Setting is prerequisite. */
	settingIdsWherePrerequisite?: Array<number> | null;
	/** The number of change requests for the Feature Flag or Setting. */
	changeRequestCount?: number | null;
	config?: ConfigCatConfigModel | null;
	environment?: ConfigCatEnvironmentModel | null;
	/** Indicates whether you have Read-only access to the Environment. */
	readOnly?: boolean | null;
	featureFlagLimitations?: ConfigCatFeatureFlagLimitations | null;
	/** Indicates that a mandatory approval is required for saving and publishing. */
	approveRequired?: boolean | null;
	/** Indicates whether the user can bypass the approval flow. */
	canBypassApproval?: boolean | null;
	/** Indicates that a mandatory note required for saving and publishing. */
	reasonRequired?: boolean | null;
};

/** Metadata of a Feature Flag or Setting. */
export type ConfigCatSettingModel = {
	/** Identifier of the Feature Flag or Setting. */
	settingId?: number | null;
	/** Key of the Feature Flag or Setting. */
	key?: string | null;
	/** Name of the Feature Flag or Setting. */
	name?: string | null;
	/** Description of the Feature Flag or Setting. */
	hint?: string | null;
	/** The order of the Feature Flag or Setting represented on the ConfigCat Dashboard. */
	order?: number | null;
	settingType?: ConfigCatSettingType | null;
	/** Indicates whether this setting should validate string values as JSON values. */
	isJson?: boolean | null;
	/** Identifier of the Feature Flag's Config. */
	configId?: string | null;
	/** Name of the Feature Flag's Config. */
	configName?: string | null;
	/** The creation time of the Feature Flag or Setting. */
	createdAt?: string | null;
	/** The tags attached to the Feature Flag or Setting. */
	tags?: Array<ConfigCatTagModel> | null;
	/** The Feature Flag or Setting's Variations. */
	predefinedVariations?: Array<ConfigCatPredefinedVariationModel> | null;
};

export type ConfigCatSettingTagModel = {
	settingTagId?: number | null;
	tagId?: number | null;
	name?: string | null;
	color?: string | null;
};

/** The type of the Feature Flag or Setting. */
export type ConfigCatSettingType = string;

export type ConfigCatSettingValueModel = {
	setting?: ConfigCatSettingDataModel | null;
	/** The last updated date and time when the Feature Flag or Setting. */
	updatedAt?: string | null;
	/** The email of the user who last updated the Feature Flag or Setting. */
	lastUpdaterUserEmail?: string | null;
	/** The name of the user who last updated the Feature Flag or Setting. */
	lastUpdaterUserFullName?: string | null;
	/** The integration links attached to the Feature Flag or Setting. */
	integrationLinks?: Array<ConfigCatIntegrationLinkModel> | null;
	/** The tags attached to the Feature Flag or Setting. */
	settingTags?: Array<ConfigCatSettingTagModel> | null;
	/** The targeting rule collection. */
	rolloutRules?: Array<ConfigCatRolloutRuleModel> | null;
	/** The percentage rule collection. */
	rolloutPercentageItems?: Array<ConfigCatRolloutPercentageItemModel> | null;
	/** The value to serve. It must respect the setting type. In some generated clients for strictly typed languages you may use double/float properties to handle integer values. */
	value?: ConfigCatSettingValueType | null;
	config?: ConfigCatConfigModel | null;
	environment?: ConfigCatEnvironmentModel | null;
	featureFlagLimitations?: ConfigCatFeatureFlagLimitations | null;
	readOnly?: boolean | null;
};

export type ConfigCatSettingValueType = boolean | string | number;

export type ConfigCatStaleFlagConfigModel = {
	/** Identifier of the Config. */
	configId?: string | null;
	/** Name of the Config. */
	name?: string | null;
	evaluationVersion?: ConfigCatEvaluationVersion | null;
	/** Config has code references uploaded. */
	hasCodeReferences?: boolean | null;
	/** Stale feature flags. */
	settings?: Array<ConfigCatStaleFlagSettingModel> | null;
};

export type ConfigCatStaleFlagEnvironmentModel = {
	/** Identifier of the Environment. */
	environmentId?: string | null;
	/** Name of the Environment. */
	name?: string | null;
};

export type ConfigCatStaleFlagProductModel = {
	/** Identifier of the Product. */
	productId?: string | null;
	/** Name of the Product. */
	name?: string | null;
	/** Configs that contain stale feature flags. */
	configs?: Array<ConfigCatStaleFlagConfigModel> | null;
	/** Environment list. */
	environments?: Array<ConfigCatStaleFlagEnvironmentModel> | null;
};

export type ConfigCatStaleFlagSettingModel = {
	/** Identifier of the Feature Flag or Setting. */
	settingId?: number | null;
	/** Name of the Feature Flag or Setting. */
	name?: string | null;
	/** Key of the Feature Flag or Setting. */
	key?: string | null;
	/** Description of the Feature Flag or Setting. */
	hint?: string | null;
	/** Feature Flag or Setting has code references uploaded. */
	hasCodeReferences?: boolean | null;
	/** The tags' identifiers attached to the Feature Flag or Setting. */
	tags?: Array<ConfigCatStaleFlagSettingTagModel> | null;
	/** Environment level feature flag stale data. */
	settingValues?: Array<ConfigCatStaleFlagSettingValueModel> | null;
};

export type ConfigCatStaleFlagSettingTagModel = {
	tagId?: number | null;
	settingTagId?: number | null;
};

export type ConfigCatStaleFlagSettingValueModel = {
	/** Identifier of the Environment. */
	environmentId?: string | null;
	/** The last updated date and time when the Feature Flag or Setting. */
	updatedAt?: string | null;
	/** Is the feature flag considered stale in the environment. */
	isStale?: boolean | null;
};

/** Represents the monthly usage and quota statistics for an Organization. */
export type ConfigCatStatisticsV2Model = {
	/** Indicates whether the Organization has a connected application. */
	hasConnectedApplication?: boolean | null;
	/** The monthly request quota limit in millions. */
	millionRequestLimitPerMonth?: number | null;
	/** The monthly network traffic quota limit in gigabytes. */
	networkTrafficGigaByteLimitPerMonth?: number | null;
	/** The aggregated monthly statistics for the Organization. */
	organizationStatistics?: Array<ConfigCatOrganizationMonthlyStatisticV2Model> | null;
	/** The aggregated monthly statistics for Products within the scope. */
	productStatistics?: Array<ConfigCatProductMonthlyStatisticV2Model> | null;
	/** The detailed per-day, per-Config, per-Environment usage statistics. */
	detailedStatistics?: Array<ConfigCatDetailedStatisticV2Model> | null;
};

export type ConfigCatTagModel = {
	product?: ConfigCatProductModel | null;
	/** Identifier of the Tag. */
	tagId?: number | null;
	/** Name of the Tag. */
	name?: string | null;
	/** The configured color of the Tag. */
	color?: string | null;
};

export type ConfigCatTargetingRuleModel = {
	/** The list of conditions that are combined with logical AND operators. It can be one of the following: - User condition - Segment condition - Prerequisite flag condition */
	conditions?: Array<ConfigCatConditionModel> | null;
	/** The percentage options from where the evaluation process will choose a value based on the flag's percentage evaluation attribute. */
	percentageOptions?: Array<ConfigCatPercentageOptionModel> | null;
	value?: ConfigCatValueModel | null;
};

/** The comparison operator which defines the relation between the comparison attribute and the comparison value. */
export type ConfigCatUserComparator = string;

/** Describes a condition that is based on user attributes. */
export type ConfigCatUserConditionModel = {
	/** The User Object attribute that the condition is based on. Can be "User ID", "Email", "Country" or any custom attribute. */
	comparisonAttribute?: string | null;
	comparator?: ConfigCatUserComparator | null;
	comparisonValue?: ConfigCatComparisonValueModel | null;
};

/** Represents the value of a Feature Flag or Setting. */
export type ConfigCatValueModel = {
	/** The served value in case of a boolean Feature Flag. */
	boolValue?: boolean | null;
	/** The served value in case of a text Setting. */
	stringValue?: string | null;
	/** The served value in case of a whole number Setting. */
	intValue?: number | null;
	/** The served value in case of a decimal number Setting. */
	doubleValue?: number | null;
	/** The served Variation's identifier. */
	predefinedVariationId?: string | null;
};

export type ConfigCatWebHookHttpMethod = string;

/** The Config where the applied changes will invoke the Webhook. */
export type ConfigCatWebhookConfig = {
	/** The Config's name. */
	name?: string | null;
	/** The Config's identifier. */
	configId?: string | null;
};

/** The Environment where the applied changes will invoke the Webhook. */
export type ConfigCatWebhookEnvironment = {
	/** The Environment's name. */
	name?: string | null;
	/** The Environment's identifier. */
	environmentId?: string | null;
};

export type ConfigCatWebhookHeaderResponseModel = {
	/** The HTTP header key. */
	key?: string | null;
	/** The HTTP header value. */
	value?: string | null;
	/** Indicates whether the header value is sensitive. */
	isSecure?: boolean | null;
};

/** The webhook notification settings, including the proxy URL and signing keys. */
export type ConfigCatWebhookNotification = {
	/** The webhook proxy URL for receiving config JSON change notifications. */
	webhookProxyUrl?: string | null;
	/** The primary signing key used for verifying the authenticity of webhook requests. */
	signingKey1?: string | null;
	/** The secondary signing key used for verifying the authenticity of webhook requests. */
	signingKey2?: string | null;
};

export type ConfigCatWebhookResponseModel = {
	/** The identifier of the Webhook. */
	webhookId?: number | null;
	/** The URL of the Webhook. */
	url?: string | null;
	httpMethod?: ConfigCatWebHookHttpMethod | null;
	/** The HTTP body content. */
	content?: string | null;
	/** List of HTTP headers that the Webhook must send. */
	webHookHeaders?: Array<ConfigCatWebhookHeaderResponseModel> | null;
	config?: ConfigCatWebhookConfig | null;
	environment?: ConfigCatWebhookEnvironment | null;
};

export type ConfigCatWebhookSigningKeysModel = {
	/** The first signing key. */
	key1?: string | null;
	/** The second signing key. */
	key2?: string | null;
};

export type ConfigCatOperationInputs = {
	'auditLogs.list': {
		/** The identifier of the Product. */
		productId: string;
		/** The identifier of the Config. */
		configId?: string;
		/** The identifier of the Environment. */
		environmentId?: string;
		/** Filter Audit logs by Audit log type. */
		auditLogType?: ConfigCatAuditLogTypeInput | null;
		/** Filter Audit logs by starting UTC date. */
		fromUtcDateTime?: string;
		/** Filter Audit logs by ending UTC date. */
		toUtcDateTime?: string;
		/** Page number (min: 1, max: 1000000). */
		pageNumber?: number;
		/** Page size (min: 1, max: 100). */
		pageSize?: number;
	};
	'changeRequests.apply': {
		/** The identifier of the Change Request. */
		changeRequestId: number;
	};
	'changeRequests.approve': {
		/** The identifier of the Change Request. */
		changeRequestId: number;
	};
	'changeRequests.claimOwnership': {
		/** The identifier of the Change Request. */
		changeRequestId: number;
	};
	'changeRequests.close': {
		/** The identifier of the Change Request. */
		changeRequestId: number;
	};
	'changeRequests.comments.create': {
		/** The identifier of the Change Request. */
		changeRequestId: number;
		/** The comment body. */
		body: string;
	};
	'changeRequests.comments.delete': {
		/** The identifier of the Change Request comment. */
		commentId: number;
	};
	'changeRequests.comments.update': {
		/** The identifier of the Change Request comment. */
		commentId: number;
		/** The updated comment body. */
		body: string;
	};
	'changeRequests.create': {
		/** The identifier of the Config. */
		configId: string;
		/** The identifier of the Environment. */
		environmentId: string;
		/** The title of the Change Request. */
		title: string;
		/** The optional notes describing the purpose of the Change Request. This will appear in the Audit Log (in the Notes section when you expand the corresponding entry) upon applying the change request. */
		reason?: string | null;
		/** The optional UTC date and time when the scheduled Change Request should be applied automatically. */
		applyAt?: string | null;
		/** When true, bypasses required approval checks for scheduled changes. */
		bypassApproval?: boolean;
		/** When true, email notifications are sent to team members with approval permission about this Change Request. */
		sendNotificationsToApprovers?: boolean;
		/** The list of models describing the proposed changes to the Settings included in the new Change Request. */
		proposedChanges?: Array<ConfigCatCreateChangeRequestProposedChangeModelInput>;
	};
	'changeRequests.get': {
		/** The identifier of the Change Request. */
		changeRequestId: number;
	};
	'changeRequests.list': {
		/** The identifier of the Product. */
		productId: string;
		/** Filter Change Requests by Config identifier. */
		configId?: string;
		/** Filter Change Requests by Environment identifier. */
		environmentId?: string;
		/** Filter Change Requests by Setting identifier. */
		settingId?: number;
		/** Filter Change Requests by status values. */
		changeRequestStatusFilter?: Array<ConfigCatChangeRequestStatusInput>;
		/** Filter Change Requests by schedule state. */
		scheduleFilter?: ConfigCatChangeRequestScheduleFilterInput;
		/** Filter Change Requests by approval requirement. */
		approveRequiredFilter?: ConfigCatChangeRequestApproveRequiredFilterInput;
		/** Filter Change Requests by whether they need attention. */
		needsAttentionFilter?: ConfigCatNeedsAttentionFilterInput;
		/** Page number (min: 1, max: 1000000). */
		pageNumber?: number;
		/** Page size (min: 1, max: 100). */
		pageSize?: number;
	};
	'changeRequests.proposedChanges.delete': {
		/** The identifier of the Change Request. */
		changeRequestId: number;
		/** The identifier of the Setting. */
		settingId: number;
	};
	'changeRequests.proposedChanges.list': {
		/** The identifier of the Change Request. */
		changeRequestId: number;
		/** The optional identifier of the Setting. */
		settingId?: number;
	};
	'changeRequests.proposedChanges.replace': {
		/** The identifier of the Change Request. */
		changeRequestId: number;
		/** The optional identifier of the Setting. */
		settingId?: number;
		/** The setting values to update on the Change Request. */
		proposedChanges?: Array<ConfigCatUpdateEvaluationFormulaWithLatestVersionModelInput>;
		/** When true, skips conflict (LatestVersionId) checking. */
		forced?: boolean;
	};
	'changeRequests.proposedChanges.resolveConflicts': {
		/** The identifier of the Change Request. */
		changeRequestId: number;
		/** The identifier of the Setting. */
		settingId: number;
		proposedChange: ConfigCatUpdateEvaluationFormulaWithLatestVersionModelInput;
	};
	'changeRequests.removeApproval': {
		/** The identifier of the Change Request. */
		changeRequestId: number;
	};
	'changeRequests.update': {
		/** The identifier of the Change Request. */
		changeRequestId: number;
		/** The updated title of the Change Request. */
		title: string;
		/** The updated optional notes describing the purpose of the Change Request. */
		reason?: string | null;
		/** The updated optional UTC date and time when the Change Request should be applied automatically. */
		applyAt?: string | null;
		/** The updated bypass-approval flag for scheduled changes. */
		bypassApproval?: boolean | null;
	};
	'codeReferences.deleteReports': {
		/** The Config's identifier from where the reports should be deleted. */
		configId: string;
		/** The source control repository which's reports should be deleted. */
		repository: string;
		/** If it's set, only this branch's reports belonging to the given repository will be deleted. */
		branch?: string | null;
		/** If it's set, only this setting's reports belonging to the given repository will be deleted. */
		settingId?: number | null;
	};
	'codeReferences.upload': {
		/** The Config's identifier the scanning was performed against. */
		configId: string;
		/** The source control repository that contains the scanned code. (Source of the repository selector on the ConfigCat Dashboard) */
		repository: string;
		/** The source control branch on where the scan was performed. (Source of the branch selector on the ConfigCat Dashboard) */
		branch: string;
		/** The related commit's URL. (Appears on the ConfigCat Dashboard) */
		commitUrl?: string | null;
		/** The related commit's hash. (Appears on the ConfigCat Dashboard) */
		commitHash?: string | null;
		/** The scanning tool's name. (Appears on the ConfigCat Dashboard) */
		uploader?: string | null;
		/** The currently active branches of the repository. Each previously uploaded report that belongs to a non-reported active branch is being deleted. */
		activeBranches?: Array<string>;
		/** The actual code reference collection. */
		flagReferences?: Array<ConfigCatFlagReferenceInput>;
	};
	'configs.create': {
		/** The identifier of the Product. */
		productId: string;
		/** The name of the Config. */
		name: string;
		/** The description of the Config. */
		description?: string | null;
		/** The order of the Config represented on the ConfigCat Dashboard. Determined from an ascending sequence of integers. */
		order?: number | null;
		evaluationVersion?: ConfigCatEvaluationVersionInput;
	};
	'configs.delete': {
		/** The identifier of the Config. */
		configId: string;
	};
	'configs.deletedSettings.list': {
		/** The identifier of the Config. */
		configId: string;
	};
	'configs.get': {
		/** The identifier of the Config. */
		configId: string;
	};
	'configs.list': {
		/** The identifier of the Product. */
		productId: string;
	};
	'configs.update': {
		/** The identifier of the Config. */
		configId: string;
		/** The name of the Config. */
		name?: string | null;
		/** The description of the Config. */
		description?: string | null;
		/** The order of the Config represented on the ConfigCat Dashboard. Determined from an ascending sequence of integers. */
		order?: number | null;
	};
	'environments.create': {
		/** The identifier of the Product. */
		productId: string;
		/** The name of the Environment. */
		name: string;
		/** The color of the Environment. RGB or HTML color codes are allowed. */
		color?: string | null;
		/** The description of the Environment. */
		description?: string | null;
		/** The order of the Environment represented on the ConfigCat Dashboard. Determined from an ascending sequence of integers. */
		order?: number | null;
	};
	'environments.delete': {
		/** The identifier of the Environment. */
		environmentId: string;
		/** An optional flag which indicates whether the audit log records related to the environment should be deleted or not. */
		cleanupAuditLogs?: boolean;
	};
	'environments.get': {
		/** The identifier of the Environment. */
		environmentId: string;
	};
	'environments.list': {
		/** The identifier of the Product. */
		productId: string;
	};
	'environments.update': {
		/** The identifier of the Environment. */
		environmentId: string;
		/** The name of the Environment. */
		name?: string | null;
		/** The color of the Environment. RGB or HTML color codes are allowed. */
		color?: string | null;
		/** The description of the Environment. */
		description?: string | null;
		/** The order of the Environment represented on the ConfigCat Dashboard. Determined from an ascending sequence of integers. */
		order?: number | null;
	};
	'integrationLinks.delete': {
		/** The identifier of the Environment. */
		environmentId: string;
		/** The id of the Setting. */
		settingId: number;
		/** The integration's type. */
		integrationLinkType: ConfigCatIntegrationLinkTypeInput;
		/** The key of the integration link. */
		key: string;
	};
	'integrationLinks.getDetails': {
		/** The integration link's type. */
		integrationLinkType: ConfigCatIntegrationLinkTypeInput;
		/** The key of the integration link. */
		key: string;
	};
	'integrationLinks.upsert': {
		/** The identifier of the Environment. */
		environmentId: string;
		/** The id of the Setting. */
		settingId: number;
		/** The integration link's type. */
		integrationLinkType: ConfigCatIntegrationLinkTypeInput;
		/** The key of the integration link. */
		key: string;
		description?: string | null;
		url?: string | null;
	};
	'integrations.create': {
		/** The identifier of the Product. */
		productId: string;
		integrationType: ConfigCatIntegrationTypeInput;
		/** Name of the Integration. */
		name: string;
		/** Parameters of the Integration. */
		parameters: { [key: string]: string };
		/** List of Environment IDs that are connected with this Integration. If the list is empty, all the Environments are connected. */
		environmentIds: Array<string>;
		/** List of Config IDs that are connected with this Integration. If the list is empty, all the Configs are connected. */
		configIds: Array<string>;
	};
	'integrations.delete': {
		/** The identifier of the Integration. */
		integrationId: string;
	};
	'integrations.get': {
		/** The identifier of the Integration. */
		integrationId: string;
	};
	'integrations.list': {
		/** The identifier of the Product. */
		productId: string;
	};
	'integrations.update': {
		/** The identifier of the Integration. */
		integrationId: string;
		/** Name of the Integration. */
		name: string;
		/** Parameters of the Integration. */
		parameters: { [key: string]: string };
		/** List of Environment IDs that are connected with this Integration. If the list is empty, all the Environments are connected. */
		environmentIds: Array<string>;
		/** List of Config IDs that are connected with this Integration. If the list is empty, all the Configs are connected. */
		configIds: Array<string>;
	};
	'invitations.delete': {
		/** The identifier of the Invitation. */
		invitationId: string;
	};
	'me.get': Record<string, never>;
	'organizations.auditLogs.list': {
		/** The identifier of the Organization. */
		organizationId: string;
		/** The identifier of the Product. */
		productId?: string;
		/** The identifier of the Config. */
		configId?: string;
		/** The identifier of the Environment. */
		environmentId?: string;
		/** Filter Audit logs by Audit log type. */
		auditLogType?: ConfigCatAuditLogTypeInput | null;
		/** Filter Audit logs by starting UTC date. */
		fromUtcDateTime?: string;
		/** Filter Audit logs by ending UTC date. */
		toUtcDateTime?: string;
		/** Page number (min: 1, max: 1000000). */
		pageNumber?: number;
		/** Page size (min: 1, max: 100). */
		pageSize?: number;
	};
	'organizations.getLimitations': {
		/** The identifier of the Organization. */
		organizationId: string;
	};
	'organizations.getUsage': {
		/** The identifier of the Organization. */
		organizationId: string;
		/** The identifier of the Product to filter statistics for. */
		productId?: string;
	};
	'organizations.invitations.list': {
		/** The identifier of the Organization. */
		organizationId: string;
	};
	'organizations.list': Record<string, never>;
	'organizations.members.delete': {
		/** The identifier of the Organization. */
		organizationId: string;
		/** The identifier of the Member. */
		userId: string;
	};
	'organizations.members.list': {
		/** The identifier of the Organization. */
		organizationId: string;
	};
	'organizations.members.updatePermissions': {
		/** The identifier of the Organization. */
		organizationId: string;
		/** The identifier of the Member. */
		userId: string;
		/** List of Permission Group identifiers to where the Member should be added. */
		permissionGroupIds?: Array<number> | null;
		/** Indicates that the member must be Organization Admin. */
		isAdmin?: boolean | null;
		/** Indicates that the member must be Billing Manager. */
		isBillingManager?: boolean | null;
		/** When `true`, the member will be removed from those Permission Groups that are not listed in the `permissionGroupIds` field. */
		removeFromPermissionGroupsWhereIdNotSet?: boolean;
	};
	'permissionGroups.create': {
		/** The identifier of the Product. */
		productId: string;
		/** Name of the Permission Group. */
		name: string;
		/** Group members can manage team members. */
		canManageMembers?: boolean;
		/** Group members can create/update Configs. */
		canCreateOrUpdateConfig?: boolean;
		/** Group members can delete Configs. */
		canDeleteConfig?: boolean;
		/** Group members can create/update Environments. */
		canCreateOrUpdateEnvironment?: boolean;
		/** Group members can delete Environments. */
		canDeleteEnvironment?: boolean;
		/** Group members can create/update Feature Flags and Settings. */
		canCreateOrUpdateSetting?: boolean;
		/** Group members can attach/detach Tags to Feature Flags and Settings. */
		canTagSetting?: boolean;
		/** Group members can delete Feature Flags and Settings. */
		canDeleteSetting?: boolean;
		/** Group members can create/update Tags. */
		canCreateOrUpdateTag?: boolean;
		/** Group members can delete Tags. */
		canDeleteTag?: boolean;
		/** Group members can create/update/delete Webhooks. */
		canManageWebhook?: boolean;
		/** Group members can use the export/import feature. */
		canUseExportImport?: boolean;
		/** Group members can update Product preferences. */
		canManageProductPreferences?: boolean;
		/** Group members can add and configure integrations. */
		canManageIntegrations?: boolean;
		/** Group members has access to SDK keys. */
		canViewSdkKey?: boolean;
		/** Group members can rotate SDK keys. */
		canRotateSdkKey?: boolean;
		/** Group members can create/update Segments. */
		canCreateOrUpdateSegments?: boolean;
		/** Group members can delete Segments. */
		canDeleteSegments?: boolean;
		/** Group members has access to audit logs. */
		canViewProductAuditLog?: boolean;
		/** Group members has access to product statistics. */
		canViewProductStatistics?: boolean;
		accessType?: ConfigCatAccessTypeInput;
		newEnvironmentAccessType?: ConfigCatEnvironmentAccessTypeInput;
		/** List of environment specific permissions. */
		environmentAccesses?: Array<ConfigCatCreateOrUpdateEnvironmentAccessModelInput> | null;
		approvalPermissionType?: ConfigCatApprovalPermissionTypeInput;
		newEnvironmentApprovalPermissionType?: ConfigCatEnvironmentApprovalPermissionTypeInput;
		/** List of environment specific change request approval permissions. */
		environmentApprovalPermissions?: Array<ConfigCatCreateOrUpdateEnvironmentApprovalPermissionModelInput> | null;
		/** Group members can disable two-factor authentication for other members. */
		canDisable2FA?: boolean;
	};
	'permissionGroups.delete': {
		/** The identifier of the Permission Group. */
		permissionGroupId: number;
	};
	'permissionGroups.get': {
		/** The identifier of the Permission Group. */
		permissionGroupId: number;
	};
	'permissionGroups.list': {
		/** The identifier of the Product. */
		productId: string;
	};
	'permissionGroups.update': {
		/** The identifier of the Permission Group. */
		permissionGroupId: number;
		/** Name of the Permission Group. */
		name?: string | null;
		/** Group members can manage team members. */
		canManageMembers?: boolean | null;
		/** Group members can create/update Configs. */
		canCreateOrUpdateConfig?: boolean | null;
		/** Group members can delete Configs. */
		canDeleteConfig?: boolean | null;
		/** Group members can create/update Environments. */
		canCreateOrUpdateEnvironment?: boolean | null;
		/** Group members can delete Environments. */
		canDeleteEnvironment?: boolean | null;
		/** Group members can create/update Feature Flags and Settings. */
		canCreateOrUpdateSetting?: boolean | null;
		/** Group members can attach/detach Tags to Feature Flags and Settings. */
		canTagSetting?: boolean | null;
		/** Group members can delete Feature Flags and Settings. */
		canDeleteSetting?: boolean | null;
		/** Group members can create/update Tags. */
		canCreateOrUpdateTag?: boolean | null;
		/** Group members can delete Tags. */
		canDeleteTag?: boolean | null;
		/** Group members can create/update/delete Webhooks. */
		canManageWebhook?: boolean | null;
		/** Group members can use the export/import feature. */
		canUseExportImport?: boolean | null;
		/** Group members can update Product preferences. */
		canManageProductPreferences?: boolean | null;
		/** Group members can add and configure integrations. */
		canManageIntegrations?: boolean | null;
		/** Group members has access to SDK keys. */
		canViewSdkKey?: boolean | null;
		/** Group members can rotate SDK keys. */
		canRotateSdkKey?: boolean | null;
		/** Group members can create/update Segments. */
		canCreateOrUpdateSegments?: boolean | null;
		/** Group members can delete Segments. */
		canDeleteSegments?: boolean | null;
		/** Group members has access to audit logs. */
		canViewProductAuditLog?: boolean | null;
		/** Group members has access to product statistics. */
		canViewProductStatistics?: boolean | null;
		/** Group members can disable two-factor authentication for other members. */
		canDisable2FA?: boolean | null;
		accessType?: ConfigCatAccessTypeInput | null;
		newEnvironmentAccessType?: ConfigCatEnvironmentAccessTypeInput | null;
		/** List of environment specific permissions. */
		environmentAccesses?: Array<ConfigCatCreateOrUpdateEnvironmentAccessModelInput> | null;
		approvalPermissionType?: ConfigCatApprovalPermissionTypeInput | null;
		newEnvironmentApprovalPermissionType?: ConfigCatEnvironmentApprovalPermissionTypeInput | null;
		/** List of environment specific change request approval permissions. */
		environmentApprovalPermissions?: Array<ConfigCatCreateOrUpdateEnvironmentApprovalPermissionModelInput> | null;
	};
	'products.create': {
		/** The identifier of the Organization. */
		organizationId: string;
		/** The name of the Product. */
		name: string;
		/** The description of the Product. */
		description?: string | null;
		/** The order of the Product represented on the ConfigCat Dashboard. Determined from an ascending sequence of integers. */
		order?: number | null;
	};
	'products.delete': {
		/** The identifier of the Product. */
		productId: string;
	};
	'products.get': {
		/** The identifier of the Product. */
		productId: string;
	};
	'products.invitations.list': {
		/** The identifier of the Product. */
		productId: string;
	};
	'products.list': Record<string, never>;
	'products.members.delete': {
		/** The identifier of the Product. */
		productId: string;
		/** The identifier of the Member. */
		userId: string;
	};
	'products.members.invite': {
		/** The identifier of the Product. */
		productId: string;
		/** List of email addresses to invite. */
		emails: Array<string>;
		/** Identifier of the Permission Group to where the invited users should be added. */
		permissionGroupId: number;
	};
	'products.members.list': {
		/** The identifier of the Product. */
		productId: string;
	};
	'products.preferences.get': {
		/** The identifier of the Product. */
		productId: string;
	};
	'products.preferences.update': {
		/** The identifier of the Product. */
		productId: string;
		/** Indicates that a mandatory note is required for saving and publishing. */
		reasonRequired?: boolean | null;
		keyGenerationMode?: ConfigCatKeyGenerationModeInput | null;
		/** Indicates whether a variation ID's must be shown on the ConfigCat Dashboard. */
		showVariationId?: boolean | null;
		/** Indicates whether Feature flags and Settings must have a hint. */
		mandatorySettingHint?: boolean | null;
		/** List of Environments where mandatory note must be set before saving and publishing. */
		reasonRequiredEnvironments?: Array<ConfigCatUpdateReasonRequiredEnvironmentModelInput> | null;
		/** Indicates that a mandatory approval is required before changes are applied. */
		approveRequired?: boolean | null;
		/** List of Environments where mandatory approval must be given before changes are applied. */
		approveRequiredEnvironments?: Array<ConfigCatUpdateApproveRequiredEnvironmentModelInput> | null;
	};
	'products.update': {
		/** The identifier of the Product. */
		productId: string;
		/** The name of the Product. */
		name?: string | null;
		/** The description of the Product. */
		description?: string | null;
		/** The order of the Product represented on the ConfigCat Dashboard. Determined from an ascending sequence of integers. */
		order?: number | null;
	};
	'proxyProfiles.create': {
		/** The identifier of the Organization. */
		organizationId: string;
		/** The name of the proxy profile. */
		name: string;
		/** The description of the proxy profile. */
		description?: string | null;
		connectionPreferences?: ConfigCatCreateOrUpdateConnectionPreferencesInput | null;
		/** A collection of selection rules that determine the SDK keys applicable for a proxy profile. */
		sdkKeySelectionRules?: Array<ConfigCatUpdateProxyProfileSelectionRuleInput> | null;
	};
	'proxyProfiles.delete': {
		/** The identifier of the Proxy Profile. */
		proxyProfileId: string;
	};
	'proxyProfiles.generateSecret': {
		/** The identifier of the Proxy Profile. */
		proxyProfileId: string;
	};
	'proxyProfiles.get': {
		/** The identifier of the Proxy Profile. */
		proxyProfileId: string;
	};
	'proxyProfiles.list': {
		/** The identifier of the Organization. */
		organizationId: string;
	};
	'proxyProfiles.replace': {
		/** The identifier of the Proxy Profile. */
		proxyProfileId: string;
		/** The name of the proxy profile. */
		name: string;
		/** The description of the proxy profile. */
		description?: string | null;
		connectionPreferences?: ConfigCatCreateOrUpdateConnectionPreferencesInput | null;
		/** A collection of selection rules that determine the SDK keys applicable for a proxy profile. */
		sdkKeySelectionRules?: Array<ConfigCatUpdateProxyProfileSelectionRuleInput> | null;
	};
	'proxyProfiles.sdkKeys.deselect': {
		/** The identifier of the Proxy Profile. */
		proxyProfileId: string;
		/** The list of Config / Environment pairs. By only setting a `configId` means all Environments of that Config will be included. Similarly, by only setting an `environmentId` means all Configs with that Environment will be included. */
		items: Array<ConfigCatProxyProfileSdkKeyRequestItemInput>;
	};
	'proxyProfiles.sdkKeys.list': {
		/** The identifier of the Proxy Profile. */
		proxyProfileId: string;
	};
	'proxyProfiles.sdkKeys.select': {
		/** The identifier of the Proxy Profile. */
		proxyProfileId: string;
		/** The list of Config / Environment pairs. By only setting a `configId` means all Environments of that Config will be included. Similarly, by only setting an `environmentId` means all Configs with that Environment will be included. */
		items: Array<ConfigCatProxyProfileSdkKeyRequestItemInput>;
	};
	'proxyProfiles.update': {
		/** The identifier of the Proxy Profile. */
		proxyProfileId: string;
		operations: Array<ConfigCatJsonPatchOperationInput>;
	};
	'sdkKeys.get': {
		/** The identifier of the Config. */
		configId: string;
		/** The identifier of the Environment. */
		environmentId: string;
	};
	'segments.create': {
		/** The identifier of the Product. */
		productId: string;
		/** Name of the Segment. */
		name: string;
		/** Description of the Segment. */
		description?: string | null;
		/** The user's attribute the evaluation process must take into account. */
		comparisonAttribute: string;
		comparator: ConfigCatRolloutRuleComparatorInput;
		/** The value to compare with the given user attribute's value. */
		comparisonValue: string;
	};
	'segments.delete': {
		/** The identifier of the Segment. */
		segmentId: string;
	};
	'segments.get': {
		/** The identifier of the Segment. */
		segmentId: string;
	};
	'segments.list': {
		/** The identifier of the Product. */
		productId: string;
	};
	'segments.update': {
		/** The identifier of the Segment. */
		segmentId: string;
		name?: string | null;
		description?: string | null;
		comparisonAttribute?: string | null;
		comparator?: ConfigCatRolloutRuleComparatorInput | null;
		comparisonValue?: string | null;
	};
	'settingFormulas.get': {
		/** The identifier of the Environment. */
		environmentId: string;
		/** The id of the Setting. */
		settingId: number;
	};
	'settingFormulas.list': {
		/** The identifier of the Config. */
		configId: string;
		/** The identifier of the Environment. */
		environmentId: string;
	};
	'settingFormulas.replace': {
		/** The identifier of the Environment. */
		environmentId: string;
		/** The id of the Setting. */
		settingId: number;
		/** The reason note for the Audit Log if the Product's "Config changes require a reason" preference is turned on. */
		reason?: string;
		/** Whether to bypass the approval process and directly apply the change. This is only applicable for users with bypass approval permission. */
		bypassApproval?: boolean;
		/** Optional. The version identifier of the last change made to the Feature Flag or Setting in the Environment. It can be used to make sure concurrent updates are not overwriting each other. If provided and the version identifier does not match the current version, the update will be rejected with a… */
		latestVersionId?: string;
		defaultValue: ConfigCatUpdateValueModelInput;
		/** The targeting rules of the Feature Flag or Setting. */
		targetingRules?: Array<ConfigCatUpdateTargetingRuleModelInput> | null;
		/** The user attribute used for percentage evaluation. If not set, it defaults to the `Identifier` user object attribute. */
		percentageEvaluationAttribute?: string | null;
	};
	'settingFormulas.update': {
		/** The identifier of the Environment. */
		environmentId: string;
		/** The id of the Setting. */
		settingId: number;
		/** The reason note for the Audit Log if the Product's "Config changes require a reason" preference is turned on. */
		reason?: string;
		/** Whether to bypass the approval process and directly apply the change. This is only applicable for users with bypass approval permission. */
		bypassApproval?: boolean;
		/** Optional. The version identifier of the last change made to the Feature Flag or Setting in the Environment. It can be used to make sure concurrent updates are not overwriting each other. If provided and the version identifier does not match the current version, the update will be rejected with a… */
		latestVersionId?: string;
		operations: Array<ConfigCatJsonPatchOperationInput>;
	};
	'settingFormulas.updateMany': {
		/** The identifier of the Config. */
		configId: string;
		/** The identifier of the Environment. */
		environmentId: string;
		/** The reason note for the Audit Log if the Product's "Config changes require a reason" preference is turned on. */
		reason?: string;
		/** Whether to bypass the approval process and directly apply the change. This is only applicable for users with bypass approval permission. */
		bypassApproval?: boolean;
		/** Optional. The version identifier of the last change made to the Feature Flag or Setting in the Environment. It can be used to make sure concurrent updates are not overwriting each other. If provided and the version identifier does not match the current version, the update will be rejected with a… */
		latestVersionId?: string;
		/** Evaluation descriptors of each updated Feature Flag and Setting. */
		updateFormulas?: Array<ConfigCatUpdateEvaluationFormulaWithIdModelInput>;
	};
	'settingValues.get': {
		/** The identifier of the Environment. */
		environmentId: string;
		/** The id of the Setting. */
		settingId: number;
	};
	'settingValues.list': {
		/** The identifier of the Config. */
		configId: string;
		/** The identifier of the Environment. */
		environmentId: string;
	};
	'settingValues.replace': {
		/** The identifier of the Environment. */
		environmentId: string;
		/** The id of the Setting. */
		settingId: number;
		/** The reason note for the Audit Log if the Product's "Config changes require a reason" preference is turned on. */
		reason?: string;
		/** The targeting rule collection. */
		rolloutRules?: Array<ConfigCatUpdateRolloutRuleModelInput>;
		/** The percentage rule collection. */
		rolloutPercentageItems?: Array<ConfigCatUpdateRolloutPercentageItemModelInput>;
		/** The value to serve. It must respect the setting type. In some generated clients for strictly typed languages you may use double/float properties to handle integer values. */
		value: ConfigCatSettingValueTypeInput;
	};
	'settingValues.replaceMany': {
		/** The identifier of the Config. */
		configId: string;
		/** The identifier of the Environment. */
		environmentId: string;
		/** The reason note for the Audit Log if the Product's "Config changes require a reason" preference is turned on. */
		reason?: string;
		/** The values to update. */
		settingValues?: Array<ConfigCatUpdateSettingValueWithSettingIdModelInput>;
	};
	'settingValues.update': {
		/** The identifier of the Environment. */
		environmentId: string;
		/** The id of the Setting. */
		settingId: number;
		/** The reason note for the Audit Log if the Product's "Config changes require a reason" preference is turned on. */
		reason?: string;
		operations: Array<ConfigCatJsonPatchOperationInput>;
	};
	'settings.codeReferences.list': {
		/** The identifier of the Feature Flag or Setting. */
		settingId: number;
	};
	'settings.create': {
		/** The identifier of the Config. */
		configId: string;
		/** The name of the Feature Flag or Setting. */
		name: string;
		/** A short description for the setting, shown on the Dashboard UI. */
		hint?: string | null;
		/** The IDs of the tags which are attached to the setting. */
		tags?: Array<number> | null;
		/** The order of the Setting represented on the ConfigCat Dashboard. Determined from an ascending sequence of integers. */
		order?: number | null;
		/** Indicates whether this setting should validate string values as JSON values. */
		isJson?: boolean | null;
		/** The key of the Feature Flag or Setting. */
		key: string;
		settingType: ConfigCatSettingTypeInput;
		/** The Feature Flag or Setting's Variations. */
		predefinedVariations?: Array<ConfigCatCreatePredefinedVariationModelInput> | null;
		/** Optional, initial value of the Feature Flag or Setting in the given Environments. Only one of the SettingIdToInitFrom or the InitialValues properties can be set. */
		initialValues?: Array<ConfigCatInitialValueInput> | null;
		/** Optional, the SettingId to initialize the values and tags of the Feature Flag or Setting from. Only can be set if you have at least ReadOnly access in all the Environments. Only one of the SettingIdToInitFrom or the InitialValues properties can be set. */
		settingIdToInitFrom?: number | null;
	};
	'settings.delete': {
		/** The identifier of the Setting. */
		settingId: number;
	};
	'settings.get': {
		/** The identifier of the Setting. */
		settingId: number;
	};
	'settings.list': {
		/** The identifier of the Config. */
		configId: string;
	};
	'settings.predefinedVariations.get': {
		/** The identifier of the Setting. */
		settingId: number;
	};
	'settings.predefinedVariations.replace': {
		/** The identifier of the Setting. */
		settingId: number;
		/** A collection of Predefined Variations. */
		predefinedVariations: Array<ConfigCatUpdatePredefinedVariationModelInput>;
	};
	'settings.replace': {
		/** The identifier of the Setting. */
		settingId: number;
		/** The name of the Feature Flag or Setting. */
		name: string;
		/** A short description for the setting, shown on the Dashboard UI. */
		hint?: string | null;
		/** The IDs of the tags which are attached to the setting. */
		tags?: Array<number> | null;
		/** The order of the Setting represented on the ConfigCat Dashboard. Determined from an ascending sequence of integers. */
		order?: number | null;
		/** Indicates whether this setting should validate string values as JSON values. */
		isJson?: boolean | null;
	};
	'settings.update': {
		/** The identifier of the Setting. */
		settingId: number;
		operations: Array<ConfigCatJsonPatchOperationInput>;
	};
	'staleFlags.list': {
		/** The identifier of the Product. */
		productId: string;
		/** The scope of the report. */
		scope?: ConfigCatStaleFlagReminderScopeInput;
		/** The inactivity in days after a feature flag should be considered stale. */
		staleFlagAgeDays?: number;
		/** Consider a feature flag as stale if the feature flag is stale in all/any of the environments. */
		staleFlagStaleInEnvironmentsType?: ConfigCatStaleFlagStaleInEnvironmentsTypeInput;
		/** Ignore environment identifiers from the report. */
		ignoredEnvironmentIds?: Array<string>;
		/** Ignore feature flags from the report based on their tag identifiers. */
		ignoredTagIds?: Array<number>;
	};
	'tags.create': {
		/** The identifier of the Organization. */
		productId: string;
		/** Name of the Tag. */
		name: string;
		/** Color of the Tag. Possible values: `panther`, `whale`, `salmon`, `lizard`, `canary`, `koala`, or any HTML color code. */
		color?: string | null;
	};
	'tags.delete': {
		/** The identifier of the Tag. */
		tagId: number;
	};
	'tags.get': {
		/** The identifier of the Tag. */
		tagId: number;
	};
	'tags.list': {
		/** The identifier of the Product. */
		productId: string;
	};
	'tags.settings.list': {
		/** The identifier of the Tag. */
		tagId: number;
	};
	'tags.update': {
		/** The identifier of the Tag. */
		tagId: number;
		/** Name of the Tag. */
		name?: string | null;
		/** Color of the Tag. Possible values: `panther`, `whale`, `salmon`, `lizard`, `canary`, `koala`, or any HTML color code. */
		color?: string | null;
	};
	'webhooks.create': {
		/** The identifier of the Config. */
		configId: string;
		/** The identifier of the Environment. */
		environmentId: string;
		/** The URL of the Webhook. */
		url: string;
		/** The HTTP body content. */
		content?: string | null;
		httpMethod?: ConfigCatWebHookHttpMethodInput | null;
		/** List of HTTP headers. */
		webHookHeaders?: Array<ConfigCatWebhookHeaderModelInput> | null;
	};
	'webhooks.delete': {
		/** The identifier of the Webhook. */
		webhookId: number;
	};
	'webhooks.get': {
		/** The identifier of the Webhook. */
		webhookId: number;
	};
	'webhooks.getSigningKeys': {
		/** The identifier of the Webhook. */
		webhookId: number;
	};
	'webhooks.list': {
		/** The identifier of the Product. */
		productId: string;
	};
	'webhooks.replace': {
		/** The identifier of the Webhook. */
		webhookId: number;
		/** The URL of the Webhook. */
		url: string;
		/** The HTTP body content. */
		content?: string | null;
		httpMethod?: ConfigCatWebHookHttpMethodInput | null;
		/** List of HTTP headers. */
		webHookHeaders?: Array<ConfigCatWebhookHeaderModelInput> | null;
	};
	'webhooks.update': {
		/** The identifier of the Webhook. */
		webhookId: number;
		operations: Array<ConfigCatJsonPatchOperationInput>;
	};
};

export type ConfigCatOperationOutputs = {
	'auditLogs.list': ConfigCatAuditLogItemModelPagedList;
	'changeRequests.apply': ConfigCatChangeRequestModel;
	'changeRequests.approve': ConfigCatChangeRequestModel;
	'changeRequests.claimOwnership': ConfigCatChangeRequestModel;
	'changeRequests.close': ConfigCatChangeRequestModel;
	'changeRequests.comments.create': ConfigCatChangeRequestCommentModel;
	'changeRequests.comments.delete': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'changeRequests.comments.update': ConfigCatChangeRequestCommentModel;
	'changeRequests.create': ConfigCatChangeRequestModel;
	'changeRequests.get': ConfigCatChangeRequestModel;
	'changeRequests.list': ConfigCatChangeRequestsModel;
	'changeRequests.proposedChanges.delete': ConfigCatChangeRequestModel;
	'changeRequests.proposedChanges.list': ConfigCatChangeRequestProposedChangesModel;
	'changeRequests.proposedChanges.replace': ConfigCatChangeRequestModel;
	'changeRequests.proposedChanges.resolveConflicts': ConfigCatChangeRequestModel;
	'changeRequests.removeApproval': ConfigCatChangeRequestModel;
	'changeRequests.update': ConfigCatChangeRequestModel;
	'codeReferences.deleteReports': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'codeReferences.upload': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'configs.create': ConfigCatConfigModel;
	'configs.delete': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'configs.deletedSettings.list': Array<ConfigCatDeletedSettingModel>;
	'configs.get': ConfigCatConfigModel;
	'configs.list': Array<ConfigCatConfigModel>;
	'configs.update': ConfigCatConfigModel;
	'environments.create': ConfigCatEnvironmentModel;
	'environments.delete': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'environments.get': ConfigCatEnvironmentModel;
	'environments.list': Array<ConfigCatEnvironmentModel>;
	'environments.update': ConfigCatEnvironmentModel;
	'integrationLinks.delete': ConfigCatDeleteIntegrationLinkModel;
	'integrationLinks.getDetails': ConfigCatIntegrationLinkDetailsModel;
	'integrationLinks.upsert': ConfigCatIntegrationLinkModel;
	'integrations.create': ConfigCatIntegrationModel;
	'integrations.delete': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'integrations.get': ConfigCatIntegrationModel;
	'integrations.list': ConfigCatIntegrationsModel;
	'integrations.update': ConfigCatIntegrationModel;
	'invitations.delete': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'me.get': ConfigCatMeModel;
	'organizations.auditLogs.list': ConfigCatAuditLogItemModelPagedList;
	'organizations.getLimitations': ConfigCatOrganizationLimitations;
	'organizations.getUsage': ConfigCatStatisticsV2Model;
	'organizations.invitations.list': Array<ConfigCatOrganizationInvitationModel>;
	'organizations.list': Array<ConfigCatOrganizationModel>;
	'organizations.members.delete': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'organizations.members.list': ConfigCatOrganizationMembersModel;
	'organizations.members.updatePermissions': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'permissionGroups.create': ConfigCatPermissionGroupModel;
	'permissionGroups.delete': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'permissionGroups.get': ConfigCatPermissionGroupModel;
	'permissionGroups.list': Array<ConfigCatPermissionGroupModel>;
	'permissionGroups.update': ConfigCatPermissionGroupModel;
	'products.create': ConfigCatProductModel;
	'products.delete': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'products.get': ConfigCatProductModel;
	'products.invitations.list': Array<ConfigCatInvitationModel>;
	'products.list': Array<ConfigCatProductModel>;
	'products.members.delete': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'products.members.invite': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'products.members.list': Array<ConfigCatMemberModel>;
	'products.preferences.get': ConfigCatPreferencesModel;
	'products.preferences.update': ConfigCatPreferencesModel;
	'products.update': ConfigCatProductModel;
	'proxyProfiles.create': ConfigCatProxyProfileModel;
	'proxyProfiles.delete': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'proxyProfiles.generateSecret': ConfigCatProxyProfileSecretModel;
	'proxyProfiles.get': ConfigCatProxyProfileModel;
	'proxyProfiles.list': ConfigCatProxyProfileListModel;
	'proxyProfiles.replace': ConfigCatProxyProfileModel;
	'proxyProfiles.sdkKeys.deselect': ConfigCatProxyProfileSdkKeysListModel;
	'proxyProfiles.sdkKeys.list': ConfigCatProxyProfileSdkKeysListModel;
	'proxyProfiles.sdkKeys.select': ConfigCatProxyProfileSdkKeysListModel;
	'proxyProfiles.update': ConfigCatProxyProfileModel;
	'sdkKeys.get': ConfigCatSdkKeysModel;
	'segments.create': ConfigCatSegmentModel;
	'segments.delete': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'segments.get': ConfigCatSegmentModel;
	'segments.list': Array<ConfigCatSegmentListModel>;
	'segments.update': ConfigCatSegmentModel;
	'settingFormulas.get': ConfigCatSettingFormulaModel;
	'settingFormulas.list': ConfigCatConfigSettingFormulasModel;
	'settingFormulas.replace': ConfigCatSettingFormulaModel;
	'settingFormulas.update':
		| ConfigCatSettingFormulaModel
		| {
				/** ConfigCat accepted the call; it answered with no body. */ success: true;
		  };
	'settingFormulas.updateMany': ConfigCatConfigSettingFormulasModel;
	'settingValues.get': ConfigCatSettingValueModel;
	'settingValues.list': ConfigCatConfigSettingValuesModel;
	'settingValues.replace': ConfigCatSettingValueModel;
	'settingValues.replaceMany': ConfigCatConfigSettingValuesModel;
	'settingValues.update':
		| ConfigCatSettingValueModel
		| {
				/** ConfigCat accepted the call; it answered with no body. */ success: true;
		  };
	'settings.codeReferences.list': Array<ConfigCatCodeReferenceModel>;
	'settings.create': ConfigCatSettingModel;
	'settings.delete': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'settings.get': ConfigCatSettingModel;
	'settings.list': Array<ConfigCatSettingModel>;
	'settings.predefinedVariations.get': ConfigCatPredefinedVariationsWithUsagesModel;
	'settings.predefinedVariations.replace': ConfigCatPredefinedVariationsModel;
	'settings.replace': ConfigCatSettingModel;
	'settings.update': ConfigCatSettingModel;
	'staleFlags.list': ConfigCatStaleFlagProductModel;
	'tags.create': ConfigCatTagModel;
	'tags.delete': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'tags.get': ConfigCatTagModel;
	'tags.list': Array<ConfigCatTagModel>;
	'tags.settings.list': Array<ConfigCatSettingModel>;
	'tags.update': ConfigCatTagModel;
	'webhooks.create': ConfigCatWebhookResponseModel;
	'webhooks.delete': {
		/** ConfigCat accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': ConfigCatWebhookResponseModel;
	'webhooks.getSigningKeys': ConfigCatWebhookSigningKeysModel;
	'webhooks.list': Array<ConfigCatWebhookResponseModel>;
	'webhooks.replace': ConfigCatWebhookResponseModel;
	'webhooks.update': ConfigCatWebhookResponseModel;
};
