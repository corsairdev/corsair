// Generated from Snyk's OpenAPI spec (https://api.snyk.io/rest/openapi/2026-09-09 (REST API) and the v1 API spec linked from https://docs.snyk.io/developer-tools/snyk-api/reference,
// fetched 2026-12-09); snyk-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type SnykJsonValue =
	| null
	| boolean
	| number
	| string
	| SnykJsonValue[]
	| { [key: string]: SnykJsonValue | undefined };

export const SNYK_OPERATION_IDS = [
	'aiBoms.create',
	'aiBoms.get',
	'aiBoms.getJob',
	'aiBoms.upload',
	'appInstalls.create',
	'appInstalls.delete',
	'appInstalls.list',
	'appInstalls.manageSecret',
	'apps.create',
	'apps.delete',
	'apps.get',
	'apps.list',
	'apps.manageSecret',
	'apps.update',
	'auditLogs.search',
	'brokerConnections.list',
	'cloud.environments.create',
	'cloud.environments.delete',
	'cloud.environments.list',
	'cloud.environments.update',
	'cloud.permissions.generate',
	'cloud.resources.list',
	'cloud.scans.create',
	'cloud.scans.get',
	'cloud.scans.list',
	'collections.addProjects',
	'collections.create',
	'collections.delete',
	'collections.get',
	'collections.list',
	'collections.listProjects',
	'collections.removeProjects',
	'collections.update',
	'containerImages.get',
	'containerImages.list',
	'containerImages.listTargetRefs',
	'containerImportPolicies.create',
	'containerImportPolicies.delete',
	'containerImportPolicies.dryRun',
	'containerImportPolicies.get',
	'containerImportPolicies.getDryRun',
	'containerImportPolicies.update',
	'customBaseImages.create',
	'customBaseImages.delete',
	'customBaseImages.get',
	'customBaseImages.list',
	'customBaseImages.update',
	'depGraphs.monitor',
	'depGraphs.test',
	'dependencies.list',
	'ecosystemPackages.get',
	'ecosystemPackages.getVersion',
	'entitlements.get',
	'entitlements.list',
	'exports.create',
	'exports.getResult',
	'exports.getStatus',
	'findingsDocuments.create',
	'findingsDocuments.get',
	'findingsDocuments.getJob',
	'groups.appInstalls.create',
	'groups.appInstalls.delete',
	'groups.appInstalls.list',
	'groups.appInstalls.manageSecret',
	'groups.assets.get',
	'groups.assets.listProjects',
	'groups.assets.listRelatedAssets',
	'groups.assets.search',
	'groups.assets.update',
	'groups.auditLogs.search',
	'groups.brokerSettings.create',
	'groups.brokerSettings.delete',
	'groups.brokerSettings.get',
	'groups.exports.create',
	'groups.exports.getResult',
	'groups.exports.getStatus',
	'groups.get',
	'groups.iacSettings.get',
	'groups.iacSettings.update',
	'groups.inventoryAssets.createSearch',
	'groups.inventoryAssets.get',
	'groups.inventoryAssets.getId',
	'groups.inventoryAssets.list',
	'groups.inventoryAssets.listFilterValues',
	'groups.inventoryAssets.listFilters',
	'groups.inventoryAssets.listGroupingValues',
	'groups.inventoryAssets.listGroupings',
	'groups.inventoryAssets.listProjects',
	'groups.inventoryAssets.listSearchResults',
	'groups.inventoryAssets.listTargets',
	'groups.inventoryAssets.lookup',
	'groups.inventoryAssets.update',
	'groups.inventoryAssets.updateMany',
	'groups.issues.get',
	'groups.issues.list',
	'groups.list',
	'groups.memberships.create',
	'groups.memberships.delete',
	'groups.memberships.list',
	'groups.memberships.update',
	'groups.orgMemberships.list',
	'groups.orgs.list',
	'groups.policies.create',
	'groups.policies.delete',
	'groups.policies.list',
	'groups.policies.update',
	'groups.pullRequestTemplate.create',
	'groups.pullRequestTemplate.delete',
	'groups.pullRequestTemplate.get',
	'groups.repositoryAliases.create',
	'groups.repositoryAliases.deleteMany',
	'groups.repositoryAliases.list',
	'groups.roles.list',
	'groups.ruleExtensionAssignments.create',
	'groups.ruleExtensionAssignments.deleteMany',
	'groups.ruleExtensionAssignments.list',
	'groups.sastRuleExtensions.create',
	'groups.sastRuleExtensions.delete',
	'groups.sastRuleExtensions.get',
	'groups.sastRuleExtensions.getTest',
	'groups.sastRuleExtensions.list',
	'groups.sastRuleExtensions.listTestResults',
	'groups.sastRuleExtensions.runTest',
	'groups.sastRuleExtensions.update',
	'groups.secretsRuleExtensions.create',
	'groups.secretsRuleExtensions.delete',
	'groups.secretsRuleExtensions.get',
	'groups.secretsRuleExtensions.list',
	'groups.secretsRuleExtensions.update',
	'groups.serviceAccounts.create',
	'groups.serviceAccounts.delete',
	'groups.serviceAccounts.get',
	'groups.serviceAccounts.list',
	'groups.serviceAccounts.manageSecret',
	'groups.serviceAccounts.update',
	'groups.settings.get',
	'groups.settings.update',
	'groups.ssoConnections.deleteUser',
	'groups.ssoConnections.list',
	'groups.ssoConnections.listUsers',
	'groups.tags.delete',
	'groups.tags.list',
	'groups.users.update',
	'ignores.create',
	'ignores.delete',
	'ignores.get',
	'ignores.list',
	'ignores.replace',
	'integrations.clone',
	'integrations.create',
	'integrations.deleteCredentials',
	'integrations.getByType',
	'integrations.getImportJob',
	'integrations.getSettings',
	'integrations.importTargets',
	'integrations.list',
	'integrations.provisionBrokerToken',
	'integrations.switchBrokerToken',
	'integrations.update',
	'integrations.updateSettings',
	'inventoryAssets.createSearch',
	'inventoryAssets.get',
	'inventoryAssets.getId',
	'inventoryAssets.list',
	'inventoryAssets.listFilterValues',
	'inventoryAssets.listFilters',
	'inventoryAssets.listGroupingValues',
	'inventoryAssets.listGroupings',
	'inventoryAssets.listProjects',
	'inventoryAssets.listSearchResults',
	'inventoryAssets.listTargets',
	'inventoryAssets.lookup',
	'inventoryAssets.update',
	'inventoryAssets.updateMany',
	'invites.create',
	'invites.delete',
	'invites.list',
	'issues.get',
	'issues.list',
	'licenses.list',
	'memberships.create',
	'memberships.delete',
	'memberships.list',
	'memberships.update',
	'openapi.get',
	'openapi.listVersions',
	'orgs.create',
	'orgs.delete',
	'orgs.get',
	'orgs.getNotificationSettings',
	'orgs.getSettings',
	'orgs.list',
	'orgs.update',
	'orgs.updateNotificationSettings',
	'orgs.updateSettings',
	'packageTests.runComposerFile',
	'packageTests.runGolangdepFile',
	'packageTests.runGovendorFile',
	'packageTests.runGradle',
	'packageTests.runGradleFile',
	'packageTests.runMaven',
	'packageTests.runMavenFile',
	'packageTests.runNpm',
	'packageTests.runNpmFile',
	'packageTests.runPip',
	'packageTests.runPipFile',
	'packageTests.runRubygems',
	'packageTests.runRubygemsFile',
	'packageTests.runSbt',
	'packageTests.runSbtFile',
	'packageTests.runYarnFile',
	'packages.listIssues',
	'packages.listIssuesForMany',
	'policies.create',
	'policies.delete',
	'policies.get',
	'policies.list',
	'policies.listEvents',
	'policies.update',
	'projects.activate',
	'projects.addTag',
	'projects.applyAttributes',
	'projects.createJiraIssue',
	'projects.deactivate',
	'projects.delete',
	'projects.deleteMany',
	'projects.deleteSettings',
	'projects.get',
	'projects.getDepGraph',
	'projects.getSbom',
	'projects.getSettings',
	'projects.list',
	'projects.listAggregatedIssues',
	'projects.listIssuePaths',
	'projects.listJiraIssues',
	'projects.listSnapshotAggregatedIssues',
	'projects.listSnapshotIssuePaths',
	'projects.listSnapshots',
	'projects.move',
	'projects.removeTag',
	'projects.update',
	'projects.updateSettings',
	'provisions.create',
	'provisions.delete',
	'provisions.list',
	'reporting.countIssues',
	'reporting.countLatestIssues',
	'reporting.countLatestProjects',
	'reporting.countProjects',
	'reporting.countTests',
	'reporting.listIssues',
	'reporting.listLatestIssues',
	'repositoryAliases.create',
	'repositoryAliases.deleteMany',
	'repositoryAliases.list',
	'sbomTests.create',
	'sbomTests.get',
	'sbomTests.listResults',
	'self.appInstalls.list',
	'self.appInstalls.revoke',
	'self.appSessions.list',
	'self.appSessions.revoke',
	'self.apps.list',
	'self.apps.revoke',
	'self.get',
	'self.getOrgNotificationSettings',
	'self.getProjectNotificationSettings',
	'self.listAccessRequests',
	'self.personalAccessTokens.list',
	'self.personalAccessTokens.revoke',
	'self.updateOrgNotificationSettings',
	'self.updateProjectNotificationSettings',
	'serviceAccounts.create',
	'serviceAccounts.delete',
	'serviceAccounts.get',
	'serviceAccounts.list',
	'serviceAccounts.manageSecret',
	'serviceAccounts.update',
	'settings.broker.create',
	'settings.broker.delete',
	'settings.broker.get',
	'settings.ecosystemBroker.get',
	'settings.ecosystemBroker.update',
	'settings.iac.get',
	'settings.iac.update',
	'settings.openSource.get',
	'settings.openSourceLanguages.list',
	'settings.openSourceLanguages.update',
	'settings.privateRegistries.get',
	'settings.privateRegistries.update',
	'settings.sast.get',
	'settings.sast.update',
	'settings.secrets.get',
	'settings.secrets.update',
	'slack.createDefaultSettings',
	'slack.createProjectSettings',
	'slack.deleteDefaultSettings',
	'slack.deleteProjectSettings',
	'slack.getChannel',
	'slack.getDefaultSettings',
	'slack.listChannels',
	'slack.listProjectSettings',
	'slack.updateProjectSettings',
	'targets.delete',
	'targets.get',
	'targets.list',
	'tenants.appInstalls.create',
	'tenants.appInstalls.delete',
	'tenants.appInstalls.list',
	'tenants.appInstalls.manageSecret',
	'tenants.brokerConnections.create',
	'tenants.brokerConnections.createIntegration',
	'tenants.brokerConnections.delete',
	'tenants.brokerConnections.deleteAll',
	'tenants.brokerConnections.deleteIntegration',
	'tenants.brokerConnections.get',
	'tenants.brokerConnections.list',
	'tenants.brokerConnections.listIntegrations',
	'tenants.brokerConnections.listMigrationOrgs',
	'tenants.brokerConnections.migrate',
	'tenants.brokerConnections.update',
	'tenants.brokerContexts.create',
	'tenants.brokerContexts.delete',
	'tenants.brokerContexts.deleteIntegration',
	'tenants.brokerContexts.get',
	'tenants.brokerContexts.list',
	'tenants.brokerContexts.listForConnection',
	'tenants.brokerContexts.update',
	'tenants.brokerContexts.updateIntegration',
	'tenants.brokerCredentials.create',
	'tenants.brokerCredentials.delete',
	'tenants.brokerCredentials.get',
	'tenants.brokerCredentials.list',
	'tenants.brokerCredentials.update',
	'tenants.brokerDeployments.create',
	'tenants.brokerDeployments.delete',
	'tenants.brokerDeployments.list',
	'tenants.brokerDeployments.listForInstall',
	'tenants.brokerDeployments.update',
	'tenants.get',
	'tenants.inventoryAssets.createSearch',
	'tenants.inventoryAssets.get',
	'tenants.inventoryAssets.getId',
	'tenants.inventoryAssets.list',
	'tenants.inventoryAssets.listFilterValues',
	'tenants.inventoryAssets.listFilters',
	'tenants.inventoryAssets.listGroupingValues',
	'tenants.inventoryAssets.listGroupings',
	'tenants.inventoryAssets.listProjects',
	'tenants.inventoryAssets.listSearchResults',
	'tenants.inventoryAssets.listTargets',
	'tenants.inventoryAssets.lookup',
	'tenants.inventoryAssets.update',
	'tenants.inventoryAssets.updateMany',
	'tenants.list',
	'tenants.memberships.delete',
	'tenants.memberships.list',
	'tenants.memberships.update',
	'tenants.riskModels.get',
	'tenants.riskModels.list',
	'tenants.roles.create',
	'tenants.roles.delete',
	'tenants.roles.get',
	'tenants.roles.list',
	'tenants.roles.update',
	'tenants.update',
	'tests.create',
	'tests.get',
	'tests.getJob',
	'tests.listComponentFindings',
	'tests.listFindings',
	'uploadRevisions.create',
	'uploadRevisions.seal',
	'uploadRevisions.uploadFiles',
	'users.get',
	'users.getDetails',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.ping',
] as const;

export type SnykOperationId = (typeof SNYK_OPERATION_IDS)[number];

/** The access token time to live for your app, in seconds. It only affects the newly generated access tokens, existing access token will continue to have their previous time to live as expiration. */
export type SnykAccessTokenTtlSecondsInput = number;

export type SnykAcrAttributesInput = {
	required: {
		broker_client_url: string;
		cr_agent_url: string;
		cr_base: string;
		cr_password: string;
		cr_username: string;
	};
	type: 'acr';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykAddRepositoryAliasAttributesInput = {
	/** The alias URL to link to the canonical URL */
	new_url: string;
	/** The canonical URL */
	url: string;
};

export type SnykAddRepositoryAliasRequestDataInput = {
	attributes: SnykAddRepositoryAliasAttributesInput;
	type: 'asset_aliases';
};

export type SnykAllAppRiskAttributesInput = SnykCheckmarxAttributesInput &
	SnykSonarqubeAttributesInput;

/** New name of the app to display to users during authorization flow. */
export type SnykAppNameInput = string;

export type SnykAppRiskAttributesInput = {
	required:
		| SnykCheckmarxAttributesInput
		| SnykSonarqubeAttributesInput
		| SnykAllAppRiskAttributesInput;
	type: 'apprisk';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykArtifactoryAttributesInput = {
	required: {
		artifactory_url: string;
	};
	type: 'artifactory';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykArtifactoryCrAttributesInput = {
	required: {
		broker_client_url: string;
		cr_agent_url: string;
		cr_base: string;
		cr_password: string;
		cr_username: string;
	};
	type: 'artifactory-cr';
	validations?: Array<Record<string, SnykJsonValue>>;
};

/** Sets the asset's class using either a rank (a number between 1 and 4) or a display name (e.g., "A," "B," "C," or "D"). If both rank and name are provided, rank takes precedence. * This attribute accepts a single value. It can be locked: When a class attribute is "locked", this attribute will not… */
export type SnykAssetClassInput = {
	/** Asset class display name */
	display_name?: 'A' | 'B' | 'C' | 'D';
	/** Whether the asset class is locked */
	locked?: boolean;
	/** Asset class rank (1-4) */
	rank?: 1 | 2 | 3 | 4;
};

/** Updates the asset's labels by adding or removing label values. */
export type SnykAssetLabelsUpdateInput = {
	/** Labels to add to the asset */
	add?: Array<string>;
	/** Labels to remove from the asset */
	remove?: Array<string>;
};

/** Attributes that can be updated via PATCH. At least one attribute must be provided. Labels and tags support add/remove operations for atomic modifications. */
export type SnykAssetPatchAttributesInput = {
	/** Asset classification for input. Either display_name or rank must be provided. */
	class?: {
		display_name?: 'A' | 'B' | 'C' | 'D';
		locked?: boolean;
		rank?: 1 | 2 | 3 | 4;
	};
	labels?: SnykLabelsUpdateInput | SnykLabelsReplaceInput;
	tags?: SnykTagsUpdateInput | SnykTagsReplaceInput;
};

/** One asset within a bulk patch. Bulk requests carry no asset_id path parameter, so id identifies the asset to patch and is required. */
export type SnykAssetPatchDataInput = SnykAssetSinglePatchDataInput &
	SnykJsonValue;

/** The asset to patch. The asset is identified by the asset_id path parameter, so id is optional; when supplied it must match the path. */
export type SnykAssetSinglePatchDataInput = {
	attributes: SnykAssetPatchAttributesInput;
	/** Asset ID. Deprecated in favor of using the path parameter to identify the asset. */
	id?: string;
	type: SnykAssetTypeInput;
};

/** Updates the asset's custom tags by adding or removing tag key-value pairs. */
export type SnykAssetTagsUpdateInput = {
	/** Tags to add to the asset (key-value pairs). Tag keys must be 1-30 characters long and contain only alphanumeric characters, underscores, and hyphens. */
	add?: Record<string, string>;
	/** Tag keys to remove from the asset */
	remove?: Array<string>;
};

/** The JSON:API resource type of the asset */
export type SnykAssetTypeInput =
	| 'container_images'
	| 'sboms'
	| 'repositories'
	| 'incubating';

export type SnykAssignableByMeInput = boolean;

export type SnykAssignmentInput = {
	relationships: SnykAssignmentRelationshipsInput;
	type: SnykAssignmentTypeInput;
};

export type SnykAssignmentRelationshipsInput = {
	rule_extension: SnykAssignmentRuleExtensionInput;
	scope: SnykAssignmentScopeInput;
};

export type SnykAssignmentRuleExtensionInput = {
	data: SnykAssignmentRuleExtensionDataInput;
};

export type SnykAssignmentRuleExtensionDataInput = {
	id: SnykSastRuleExtensionIdInput;
	type: SnykAssignmentSastRuleExtensionRequestTypeInput;
};

/** The type identifier of the relationship in the assignment request items. */
export type SnykAssignmentSastRuleExtensionRequestTypeInput = 'rule_extension';

export type SnykAssignmentScopeInput = {
	data: SnykAssignmentScopeDataInput;
};

export type SnykAssignmentScopeDataInput = {
	id: SnykAssignmentScopeIdInput;
	type: SnykAssignmentScopeTypeInput;
};

/** The ID of the scope the rule extension is assigned to */
export type SnykAssignmentScopeIdInput = string;

/** The type of the scope the rule extension is assigned to */
export type SnykAssignmentScopeTypeInput = 'group' | 'org';

/** The type identifier for the "assignments" resource. */
export type SnykAssignmentTypeInput = 'assignments';

/** Array of assignments for the requested rule extensions. */
export type SnykAssignmentsRequestDataInput = Array<SnykAssignmentInput>;

/** Options for creating an AWS environment */
export type SnykAwsOptionsInput = {
	/** AWS IAM role ARN for Snyk */
	role_arn: string;
};

/** Options for generating an Azure environment permissions script */
export type SnykAzureOptionsInput = {
	/** ID of the Azure subscription to be scanned */
	subscription_id: string;
	/** Azure Tenant (directory) ID */
	tenant_id: string;
};

/** Options for creating an Azure environment */
export type SnykAzureOptions0Input = {
	/** ID of the Azure app registration with permissions to scan */
	application_id?: string;
	/** ID of the Azure subscription to be scanned */
	subscription_id: string;
	/** Azure Tenant (directory) ID */
	tenant_id: string;
};

export type SnykAzureReposAttributesInput = {
	required: {
		azure_repos_host: string;
		azure_repos_org: string;
		azure_repos_token: string;
		broker_client_url: string;
	};
	type: 'azure-repos';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykBaseFiltersInput = {
	/** CVE identifier(s) to filter by (e.g. CVE-2024-1234). Rows whose cve is in this list are included. */
	cve?: Array<string>;
	effective_severity?: Array<'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'>;
	empty_project_tags?: 'include' | 'exclude' | 'only';
	environment?: Array<string>;
	event?: SnykFilterDateRangeInput;
	event_type?: Array<'new' | 'persisting' | 'fixed'>;
	git_branch?: Array<string>;
	git_repo?: Array<string>;
	introduced?: SnykFilterDateRangeInput;
	is_suppressed?: boolean;
	issue_status?: Array<string>;
	issue_type?: Array<string>;
	lifecycle?: Array<string>;
	nvd_severity?: Array<string>;
	product_name?: Array<string>;
	project_origin?: Array<string>;
	project_tags?: Array<string>;
	project_target_display_name?: Array<string>;
	project_target_ref?: Array<string>;
	project_type?: Array<string>;
	reachability?: Array<string>;
	sdlc_stage?: Array<'IDE' | 'CLI' | 'MCP' | 'OTHER'>;
	test_user_email?: Array<string>;
	updated?: SnykFilterDateRangeInput;
};

export type SnykBitbucketServerInput = {
	bitbucket: string;
	bitbucket_password: string;
	bitbucket_username: string;
	broker_client_url: string;
};

export type SnykBitbucketServerAttributesInput = {
	required: SnykBitbucketServerInput | SnykBitbucketServerBearerAuthInput;
	type: 'bitbucket-server';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykBitbucketServerBearerAuthInput = {
	bitbucket: string;
	bitbucket_pat: string;
	broker_client_url: string;
};

export type SnykBrokerContextAttributesInput = {
	context: Record<string, string>;
};

export type SnykBrokerContextCreateAttributesInput = {
	connection_id: string;
	context: Record<string, string>;
};

export type SnykBrokerDeploymentCreateAttributesInput = {
	/** Org Id in which the Broker App is installed */
	broker_app_installed_in_org_id: string;
	/** Metadata information such user/org id or metrics */
	metadata: Record<string, SnykJsonValue>;
};

export type SnykBrokerDeploymentCreateResourceInput = {
	attributes: SnykBrokerDeploymentCreateAttributesInput;
	type: 'broker_deployment';
};

export type SnykBrokerDeploymentUpdateAttributesInput = {
	/** Org Id in which the Broker App is installed */
	broker_app_installed_in_org_id: string;
	/** Associated Install ID */
	install_id: string;
	/** Metadata information such user/org id or metrics */
	metadata?: Record<string, SnykJsonValue>;
};

export type SnykBrokerDeploymentUpdateResourceInput = {
	attributes: SnykBrokerDeploymentUpdateAttributesInput;
	id: string;
	type: 'broker_deployment';
};

export type SnykBrokerIntegrationInput = {
	/** The type of integration (e.g., 'artifactory', 'nexus-private-repo') */
	integration_type:
		| 'artifactory'
		| 'nexus-private-repo'
		| 'github'
		| 'github-cloud-app'
		| 'github-server-app'
		| 'github-enterprise'
		| 'bitbucket-cloud'
		| 'bitbucket-connect-app'
		| 'bitbucket-server'
		| 'gitlab'
		| 'azure-repos';
	/** Array of URLs associated with this integration. Set this field to undefined, an empty array, or omit it to delete the integration. */
	urls?: Array<string>;
};

export type SnykBrokerSettingsInput = {
	integrations: Array<SnykBrokerIntegrationInput>;
};

/** A JSON:API resource identifier naming an existing project to delete. */
export type SnykBulkDeleteProjectRefInput = {
	/** Project ID. */
	id: string;
	type: 'project';
};

export type SnykCheckmarxAttributesInput = {
	checkmarx: string;
	checkmarx_password: string;
	checkmarx_username: string;
};

export type SnykCommonConnectionAttributesInput =
	SnykConnectionAttributesInput & SnykConfigurationAttributesInput;

export type SnykComposerSettingsInput = {
	include_dev_dependencies: boolean;
};

export type SnykConfigurationAttributesInput = {
	configuration:
		| SnykAppRiskAttributesInput
		| SnykArtifactoryAttributesInput
		| SnykAzureReposAttributesInput
		| SnykBitbucketServerAttributesInput
		| SnykGitHubAttributesInput
		| SnykGitHubEnterpriseAttributesInput
		| SnykGitHubServerAppAttributesInput
		| SnykGitHubCloudAppAttributesInput
		| SnykGitLabAttributesInput
		| SnykJiraAttributesInput
		| SnykNexusAttributesInput
		| SnykAcrAttributesInput
		| SnykArtifactoryCrAttributesInput
		| SnykDigitalOceanCrAttributesInput
		| SnykDockerHubAttributesInput
		| SnykEcrAttributesInput
		| SnykGcrAttributesInput
		| SnykGithubCrAttributesInput
		| SnykGitlabCrAttributesInput
		| SnykGoogleArtifactCrAttributesInput
		| SnykHarborCrAttributesInput
		| SnykNexusCrAttributesInput
		| SnykQuayCrAttributesInput
		| SnykWorkloadAttributesInput;
};

export type SnykConnectionAttributesInput = {
	/** Associated Deployment ID */
	deployment_id: string;
	/** Broker identifier */
	identifier?: string;
	/** Associated name */
	name: string;
	secrets?: {
		primary: SnykSecretAttributesInput;
		secondary: SnykSecretAttributesInput;
	};
};

export type SnykConnectionRelationshipInput = {
	data: {
		/** Associated item id */
		id: string;
		/** Associated item type */
		type: string;
	};
};

export type SnykConnectionRelationshipsInput = {
	broker_connections: Array<SnykConnectionRelationshipInput>;
	jsonapi?: SnykJsonApiInput;
	links?: SnykPaginatedLinksInput;
};

export type SnykContainerRegistryImportPolicyAttributesInput = {
	policy: SnykContainerRegistryPolicyInput;
};

/** A policy */
export type SnykContainerRegistryPolicyInput = {
	/** Delete images no longer matching the policy. False by default. */
	delete_images?: boolean;
	import_policy: SnykPolicyComponentInput;
	name: string;
	/** The frequency of the import policy in hours. */
	schedule_frequency_hours?: number;
};

/** Allow installing the app to at org/group level or user level. Defaults to tenant. */
export type SnykContext0Input = 'tenant' | 'user';

export type SnykCopyRuleExtensionRequestAttributesInput = {
	copy_from: SnykRuleExtensionCopyFromInput;
};

export type SnykCreateAiBomRequestDataInput =
	| SnykFileBundleStoreDataInput
	| SnykScmBundleStoreDataInput
	| SnykFileUploadApiDataInput;

export type SnykCreateAndUploadAiBomFileBundleAttributesInput = {
	/** The id of the bundle that has been uploaded by the user, sha256 hash */
	bundle_id: string;
	/** The name of the repository */
	repo_name: string;
};

export type SnykCreateAndUploadAiBomFileBundleDataInput = {
	attributes: SnykCreateAndUploadAiBomFileBundleAttributesInput;
	type: 'ai_bom_file_bundle';
};

export type SnykCreateAndUploadAiBomFileUploadAttributesInput = {
	/** The name of the repository */
	repo_name: string;
	/** The id of the upload revision the has been created by the user */
	upload_revision_id: string;
};

export type SnykCreateAndUploadAiBomFileUploadDataInput = {
	attributes: SnykCreateAndUploadAiBomFileUploadAttributesInput;
	type: 'ai_bom_file_upload';
};

export type SnykCreateAndUploadAiBomRequestDataInput =
	| SnykCreateAndUploadAiBomFileBundleDataInput
	| SnykCreateAndUploadAiBomFileUploadDataInput;

export type SnykCreatePermissionsAttributesInput = {
	options?: SnykAzureOptionsInput;
	platform: SnykPlatformTypeInput;
	type: SnykPermissionTypeInput;
};

export type SnykCreateSastRuleExtensionRequestAttributesInput = {
	configuration: SnykSastRuleExtensionConfigurationInput;
	description?: SnykRuleExtensionDescriptionInput;
	kind: SnykSastRuleExtensionKindInput;
	signature: SnykSastRuleExtensionSignatureInput;
	status: SnykRuleExtensionStatusInput;
};

export type SnykCreateSecretsRuleExtensionAttributesInput = {
	configuration: SnykSecretsConfigurationInput;
	description?: SnykRuleExtensionDescriptionInput;
	kind: SnykSecretsRegexKindInput;
	signature: SnykSecretsRegexSignatureInput;
	status: SnykRuleExtensionStatusInput;
};

export type SnykCreateTenantRoleRequestAttributesInput = {
	/** The description of the tenant role. */
	description: string;
	/** The name of the tenant role. */
	name: string;
	/** Requested permissions of the tenant role. Must be the entire set of permissions. */
	permissions: Array<string>;
};

export type SnykCustomInput = boolean;

export type SnykCustomBaseImageAttributesInput = {
	/** Whether this image should be recommended as a base image upgrade. If set to true, this image could be shown as a base image upgrade to other projects. If set to false this image will never be recommended as an upgrade. */
	include_in_recommendations: boolean;
	/** The ID of the container project that the custom base image is based off of. The attributes of this custom base image are taken from the latest snapshot at the time of creation. This means that no changes should be made to the original project after the creation of the custom base image, as new… */
	project_id: string;
	versioning_schema?: SnykVersioningSchemaInput;
};

export type SnykDeploymentCredentialAttributesInput = {
	/** Optional comment information */
	comment?: string;
	environment_variable_name: string;
	/** Associated connection type */
	type: string;
};

export type SnykDeploymentCredentialResourceInput = {
	attributes: SnykDeploymentCredentialAttributesInput;
	id: string;
	relationships?: SnykConnectionRelationshipsInput;
	type: 'deployment_credential';
};

export type SnykDeploymentCredentialsAttributesInput =
	Array<SnykDeploymentCredentialAttributesInput>;

export type SnykDigitalOceanCrAttributesInput = {
	required: {
		broker_client_url: string;
		cr_agent_url: string;
		cr_base: string;
		cr_token: string;
	};
	type: 'digitalocean-cr';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykDockerHubAttributesInput = {
	required: {
		broker_client_url: string;
		cr_agent_url: string;
		cr_base: string;
		cr_password: string;
		cr_username: string;
	};
	type: 'docker-hub';
	validations?: Array<Record<string, SnykJsonValue>>;
};

/** Available formats findings can be converted into. */
export type SnykDocumentFormatInput = 'sarif' | 'cyclonedx' | 'snyk_schema';

export type SnykDotnetSettingsInput = {
	nuget?: SnykNugetSettingsInput;
};

export type SnykEcrAttributesInput = {
	required: {
		broker_client_url: string;
		cr_agent_url: string;
		cr_base: string;
		cr_external_id: string;
		cr_region: string;
		cr_role_arn: string;
	};
	type: 'ecr';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykEnvironmentCreateAttributesInput = {
	kind: SnykEnvironmentKindInput;
	name?: SnykEnvironmentNameInput;
	options: SnykEnvironmentOptionsInput;
};

/** Environment kind: aws */
export type SnykEnvironmentKindInput =
	| 'aws'
	| 'google'
	| 'azure'
	| 'scm'
	| 'tfc'
	| 'cli';

/** Environment name */
export type SnykEnvironmentNameInput = string;

export type SnykEnvironmentOptionsInput =
	| SnykAwsOptionsInput
	| SnykGoogleOptionsInput
	| SnykAzureOptions0Input;

export type SnykEnvironmentTypeInput = string;

/** Environment update attributes. Only the AWS role ARN can be updated; new ARN must have the same account ID as the old ARN. */
export type SnykEnvironmentUpdateAttributesInput = {
	name?: SnykEnvironmentNameInput;
	options: SnykEnvironmentOptionsInput;
};

export type SnykExportGroupAttributesInput = {
	columns?: Array<string>;
	dataset: string;
	filters?: SnykGroupFiltersInput;
	formats: Array<'csv'>;
	url_expiration_seconds?: number;
};

export type SnykExportOrgAttributesInput = {
	columns?: Array<string>;
	dataset: string;
	filters?: SnykOrgFiltersInput;
	formats: Array<'csv'>;
	url_expiration_seconds?: number;
};

export type SnykFileBundleStoreAttributesInput = {
	/** The id of the bundle that has been uploaded by the user, sha256 hash */
	bundle_id: string;
};

export type SnykFileBundleStoreDataInput = {
	attributes: SnykFileBundleStoreAttributesInput;
	type: 'ai_bom_file_bundle';
};

export type SnykFileUploadApiAttributesInput = {
	/** The id of the upload revision the has been created by the user */
	upload_revision_id: string;
};

export type SnykFileUploadApiDataInput = {
	attributes: SnykFileUploadApiAttributesInput;
	type: 'ai_bom_file_upload';
};

export type SnykFilterDateRangeInput = {
	from?: string;
	to?: string;
};

/** Attributes for creating a new findings document. */
export type SnykFindingsDocumentAttributesInput = {
	/** The ID of the component to generate a document for. */
	component_id?: string;
	/** Desired output format for the generated Findings document. */
	format: SnykDocumentFormatInput;
	/** The ID of the test to generate a document for. */
	test_id: string;
};

export type SnykForceUpdateInput = boolean;

export type SnykGcrAttributesInput = {
	required: {
		broker_client_url: string;
		cr_agent_url: string;
		cr_base: string;
		cr_password: string;
		cr_username: string;
	};
	type: 'gcr';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykGitHubAttributesInput = {
	required: {
		broker_client_url: string;
		github_token: string;
	};
	type: 'github';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykGitHubCloudAppAttributesInput = {
	required: {
		broker_client_url: string;
		github: string;
		github_api: string;
		github_app_client_id: string;
		github_app_id: string;
		github_app_installation_id: string;
		github_app_private_pem_path: string;
	};
	type: 'github-cloud-app';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykGitHubEnterpriseAttributesInput = {
	required: {
		broker_client_url: string;
		github: string;
		github_token: string;
	};
	type: 'github-enterprise';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykGitHubServerAppAttributesInput = {
	required: {
		broker_client_url: string;
		github: string;
		github_api: string;
		github_app_client_id: string;
		github_app_id: string;
		github_app_installation_id: string;
		github_app_private_pem_path: string;
	};
	type: 'github-server-app';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykGitLabAttributesInput = {
	required: {
		broker_client_url: string;
		gitlab: string;
		gitlab_token: string;
	};
	type: 'gitlab';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykGithubCrAttributesInput = {
	required: {
		broker_client_url: string;
		cr_agent_url: string;
		cr_base: string;
		cr_password: string;
		cr_username: string;
	};
	type: 'github-cr';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykGitlabCrAttributesInput = {
	required: {
		broker_client_url: string;
		cr_agent_url: string;
		cr_base: string;
		cr_password: string;
		cr_username: string;
	};
	type: 'gitlab-cr';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykGoSettingsInput = {
	gomodules?: SnykGolangModulesSettingsInput;
};

export type SnykGolangModulesSettingsInput = {
	full_source_code_analysis: boolean;
};

export type SnykGoogleArtifactCrAttributesInput = {
	required: {
		broker_client_url: string;
		cr_agent_url: string;
		cr_base: string;
		cr_password: string;
		cr_username: string;
	};
	type: 'google-artifact-cr';
	validations?: Array<Record<string, SnykJsonValue>>;
};

/** Options for creating a Google environment */
export type SnykGoogleOptionsInput = {
	/** The full resource name of the workload identity provider */
	identity_provider: string;
	/** Google project ID */
	project_id?: string;
	/** Google service account email */
	service_account_email: string;
};

export type SnykGroupFiltersInput = SnykBaseFiltersInput & {
	orgs?: Array<string>;
};

/** The Infrastructure as Code settings for a group. */
export type SnykGroupIacSettingsRequestInput = {
	attributes: {
		/** The Infrastructure as Code custom rules settings for a group. */
		custom_rules?: {
			is_enabled?: SnykIsEnabledInput;
			oci_registry_tag?: SnykOciRegistryTagInput;
			oci_registry_url?: SnykOciRegistryUrlInput;
		};
	};
	/** Content type */
	type: string;
};

export type SnykGroupPolicyActionInput =
	| SnykGroupPolicyActionIgnoreInput
	| SnykGroupPolicyActionAnnotationInput
	| SnykGroupPolicyActionSeverityOverrideInput;

/** Annotation action */
export type SnykGroupPolicyActionAnnotationInput = {
	data: SnykGroupPolicyActionAnnotationDataInput;
};

export type SnykGroupPolicyActionAnnotationDataInput = {
	reason?: string;
	value: string;
};

/** Ignore action */
export type SnykGroupPolicyActionIgnoreInput = {
	data: SnykGroupPolicyActionIgnoreDataInput;
};

export type SnykGroupPolicyActionIgnoreDataInput = {
	ignore_type: 'wont-fix' | 'not-vulnerable' | 'temporary-ignore';
	reason?: string;
};

/** Severity override action */
export type SnykGroupPolicyActionSeverityOverrideInput = {
	data: SnykGroupPolicyActionSeverityOverrideDataInput;
};

export type SnykGroupPolicyActionSeverityOverrideDataInput = {
	reason?: string;
	severity: SnykSeverityLevelInput;
};

export type SnykGroupPolicyActionTypeInput =
	| 'ignore'
	| 'annotation'
	| 'severity-override';

/** Matches on the project business criticality - if business criticality is provided, the policy will only apply to projects with the specified business criticality. */
export type SnykGroupPolicyConditionBusinessCriticalityInput = {
	field: 'business-criticality';
	operator: SnykGroupPolicyConditionOperatorInput;
	value: Array<'low' | 'medium' | 'high' | 'critical'>;
};

/** Matches on the CVE. */
export type SnykGroupPolicyConditionCVEInput = {
	field: 'cve';
	operator: SnykGroupPolicyConditionOperatorInput;
	value: Array<string>;
};

/** Matches on the CWE. */
export type SnykGroupPolicyConditionCWEInput = {
	field: 'cwe';
	operator: SnykGroupPolicyConditionOperatorInput;
	value: Array<string>;
};

/** Matches on the project environment - if environment is provided, the policy will only apply to projects with the specified environment. */
export type SnykGroupPolicyConditionEnvironmentInput = {
	field: 'environment';
	operator: SnykGroupPolicyConditionOperatorInput;
	value: Array<
		| 'frontend'
		| 'backend'
		| 'mobile'
		| 'internal'
		| 'external'
		| 'saas'
		| 'on-prem'
		| 'hosted'
		| 'distributed'
	>;
};

/** Matches on the exploit maturity. */
export type SnykGroupPolicyConditionExploitMaturityInput = {
	field: 'exploit-maturity';
	operator: SnykGroupPolicyConditionOperatorInput;
	value: Array<'mature' | 'proof-of-concept' | 'no-known-exploit' | 'no-data'>;
};

/** Matches on the project lifecycle - if lifecycle is provided, the policy will only apply to projects with the specified lifecycle. */
export type SnykGroupPolicyConditionLifecycleInput = {
	field: 'lifecycle';
	operator: SnykGroupPolicyConditionOperatorInput;
	value: Array<'development' | 'production' | 'sandbox'>;
};

export type SnykGroupPolicyConditionOperatorInput = 'includes' | 'not-includes';

/** Matches on the organization ID - if org ID is provided, the policy will only apply to the specified organization. If no org ID is provided, the policy will apply to all organizations. */
export type SnykGroupPolicyConditionOrgIDInput = {
	field: 'org-id';
	operator: SnykGroupPolicyConditionOperatorInput;
	value: Array<string>;
};

/** Matches on the project tags - if project tags are provided, the policy will only apply to projects with the specified tags. The value is a list of key:value pairs. The key and value must be Alphanumeric including - and _ with a limit of 30 characters for each key and value. */
export type SnykGroupPolicyConditionProjectTagsInput = {
	field: 'project-tags';
	operator: SnykGroupPolicyConditionOperatorInput;
	value: Array<string>;
};

/** Matches on the rule ID. */
export type SnykGroupPolicyConditionRuleIdInput = {
	field: 'rule-id';
	operator: SnykGroupPolicyConditionOperatorInput;
	value: Array<string>;
};

/** Matches on the severity. */
export type SnykGroupPolicyConditionSeverityInput = {
	field: 'severity';
	operator: SnykGroupPolicyConditionOperatorInput;
	value: Array<'low' | 'medium' | 'high' | 'critical'>;
};

/** Matches on the Snyk Asset Finding V1 identifier. */
export type SnykGroupPolicyConditionSnykAssetFindingV1Input = {
	field: 'snyk/asset/finding/v1';
	operator: SnykGroupPolicyConditionOperatorInput;
	value: Array<string>;
};

/** Matches on the Snyk ID. */
export type SnykGroupPolicyConditionSnykIdInput = {
	field: 'snyk-id';
	operator: SnykGroupPolicyConditionOperatorInput;
	value: Array<string>;
};

export type SnykGroupPolicyConditionsGroupInput = {
	conditions: Array<
		| SnykGroupPolicyConditionExploitMaturityInput
		| SnykGroupPolicyConditionSnykAssetFindingV1Input
		| SnykGroupPolicyConditionRuleIdInput
		| SnykGroupPolicyConditionSeverityInput
		| SnykGroupPolicyConditionCWEInput
		| SnykGroupPolicyConditionCVEInput
		| SnykGroupPolicyConditionSnykIdInput
		| SnykGroupPolicyConditionOrgIDInput
		| SnykGroupPolicyConditionProjectTagsInput
		| SnykGroupPolicyConditionBusinessCriticalityInput
		| SnykGroupPolicyConditionEnvironmentInput
		| SnykGroupPolicyConditionLifecycleInput
	>;
	logical_operator: SnykGroupPolicyOperatorInput;
};

export type SnykGroupPolicyOperatorInput = 'and';

export type SnykGroupPolicyRequestAttributesInput = {
	action: SnykGroupPolicyActionInput;
	action_type: SnykGroupPolicyActionTypeInput;
	conditions_group: SnykGroupPolicyConditionsGroupInput;
	name: string;
};

export type SnykHarborCrAttributesInput = {
	required: {
		broker_client_url: string;
		cr_agent_url: string;
		cr_base: string;
		cr_password: string;
		cr_username: string;
	};
	type: 'harbor-cr';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykImageNameInput = string;

/** Which parent to inherit settings from. */
export type SnykInheritFromParentInput = 'group';

/** Container Registry Integration ID */
export type SnykIntegrationIdInput = string;

export type SnykIntegrationResourceInput = {
	integration_id?: string;
	/** Connection type */
	type: string;
};

/** Current status of the project settings. */
export type SnykIsActiveInput = boolean;

/** Whether the custom rules feature is enabled or not. */
export type SnykIsEnabledInput = boolean;

export type SnykJavaSettingsInput = {
	maven?: SnykMavenSettingsInput;
};

export type SnykJavascriptSettingsInput = {
	npm?: SnykNodeSettingsInput;
	pnpm?: SnykNodeSettingsInput;
	yarn?: SnykNodeSettingsInput;
};

export type SnykJiraInput = {
	jira_hostname: string;
	jira_password: string;
	jira_username: string;
};

export type SnykJiraAttributesInput = {
	required: SnykJiraInput | SnykJiraBearerAuthInput;
	type: 'jira';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykJiraBearerAuthInput = {
	jira_hostname: string;
	jira_pat: string;
};

export type SnykJsonApiInput = {
	/** Version of the JSON API specification this server supports. */
	version: string;
};

/** Full replacement of all labels on the asset. All existing labels will be removed and replaced with the provided labels. */
export type SnykLabelsReplaceInput = Array<string>;

/** Updates the asset's labels by adding or removing label values. At least one of 'add' or 'remove' must be provided. */
export type SnykLabelsUpdateInput = {
	/** Labels to add to the asset. Labels must be 1-40 characters and contain only alphanumeric characters and _/:?#@&=+%~- symbols. */
	add?: Array<string>;
	/** Labels to remove from the asset. Labels must be 1-40 characters and contain only alphanumeric characters and _/:?#@&=+%~- symbols */
	remove?: Array<string>;
};

export type SnykLanguageSettingsInput = {
	package_managers:
		| SnykJavascriptSettingsInput
		| SnykPythonSettingsInput
		| SnykDotnetSettingsInput
		| SnykPhpSettingsInput
		| SnykGoSettingsInput
		| SnykJavaSettingsInput;
};

export type SnykLanguagesSettingsUpdateRequestInput = {
	attributes: SnykLanguageSettingsInput;
	/** The organization's public ID. */
	id: string;
	type: 'language_settings';
};

export type SnykLinkPropertyInput =
	| string
	| {
			/** A string containing the link’s URL. */
			href: string;
			/** Free-form object that may contain non-standard information. */
			meta?: Record<string, SnykJsonValue>;
	  };

/** A .snyk-style Ignore to apply to the Test. Used to ignore known issues that should not be included in determining the Test's Outcome. */
export type SnykLocalIgnoreInput = {
	/** When the ignore was first created. */
	created_at?: string;
	/** When the ignore will expire. */
	expires_at?: string;
	/** Dependency path to the vulnerable package to be ignored. If not provided, the ignore will apply to all packages with the given vulnerability ID. */
	path?: Array<string>;
	/** Reason for the ignore. */
	reason?: string;
	/** Skips the ignore rule if an actual fix is available. */
	skip_if_fixable?: boolean;
	/** The vulnerability ID of the finding to be ignored. This typically matches SnykVulnProblem.id for open source vulnerabilities. */
	vuln_id: string;
};

export type SnykMavenSettingsInput = {
	mirrors: Array<SnykMirrorRepositoryInput>;
	repositories: Array<SnykPackageRepositoryInput>;
};

export type SnykMembershipPatchRequestBodyInput = {
	attributes?: Record<string, SnykJsonValue>;
	id?: string;
	relationships?: {
		role: {
			data?: {
				id?: string;
				/** Always "group_role" */
				type?: 'group_role';
			};
		};
	};
	/** type of membership according to its entity */
	type?: string;
};

/** Free-form object that may contain non-standard information. */
export type SnykMetaInput = Record<string, SnykJsonValue>;

export type SnykMirrorRepositoryInput = SnykPackageRepositoryInput & {
	mirror_of: string;
};

export type SnykNexusAttributesInput = {
	required: {
		base_nexus_url: string;
	};
	type: 'nexus';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykNexusCrAttributesInput = {
	required: {
		broker_client_url: string;
		cr_agent_url: string;
		cr_base: string;
		cr_password: string;
		cr_username: string;
	};
	type: 'nexus-cr';
	validations?: Array<Record<string, SnykJsonValue>>;
};

export type SnykNodePackageRegistryInput = SnykPackageRepositoryInput & {
	scope?: string;
	/** Snyk takes registry fields beyond the ones listed (`additionalProperties: true`). */
	[field: string]: unknown;
};

export type SnykNodeSettingsInput = {
	exclude_lockfile_in_pr: boolean;
	include_dev_dependencies: boolean;
	registries?: Array<SnykNodePackageRegistryInput>;
	strict_out_of_sync: boolean;
};

export type SnykNugetSettingsInput = {
	include_dev_dependencies: boolean;
};

/** The tag for an OCI artifact inside an OCI registry. */
export type SnykOciRegistryTagInput = string;

/** The URL to an OCI registry. */
export type SnykOciRegistryUrlInput = string;

export type SnykOrgFiltersInput = {
	/** CVE identifier(s) to filter by (e.g. CVE-2024-1234). Rows whose cve is in this list are included. */
	cve?: Array<string>;
	effective_severity?: Array<'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'>;
	empty_project_tags?: 'include' | 'exclude' | 'only';
	environment?: Array<string>;
	event?: SnykFilterDateRangeInput;
	event_type?: Array<'new' | 'persisting' | 'fixed'>;
	git_branch?: Array<string>;
	git_repo?: Array<string>;
	introduced?: SnykFilterDateRangeInput;
	is_suppressed?: boolean;
	issue_status?: Array<string>;
	issue_type?: Array<string>;
	lifecycle?: Array<string>;
	nvd_severity?: Array<string>;
	product_name?: Array<string>;
	project_origin?: Array<string>;
	project_tags?: Array<string>;
	project_target_display_name?: Array<string>;
	project_target_ref?: Array<string>;
	project_type?: Array<string>;
	reachability?: Array<string>;
	sdlc_stage?: Array<'IDE' | 'CLI' | 'MCP' | 'OTHER'>;
	test_user_email?: Array<string>;
	updated?: SnykFilterDateRangeInput;
};

/** The org id for the relevant project against which to run the test. */
export type SnykOrgIDInput = string;

/** The Infrastructure as Code settings for an org. */
export type SnykOrgIacSettingsRequestInput = {
	attributes: {
		/** The Infrastructure as Code custom rules settings for an org. */
		custom_rules?: {
			inherit_from_parent?: SnykInheritFromParentInput;
			is_enabled?: SnykIsEnabledInput;
			oci_registry_tag?: SnykOciRegistryTagInput;
			oci_registry_url?: SnykOciRegistryUrlInput;
		};
	};
	/** Content type */
	type: string;
};

export type SnykOrgInvitationPostAttributesInput = {
	/** The email address of the invitee. */
	email: string;
	/** The role public ID that will be granted to to invitee on acceptance. */
	role: SnykJsonValue;
};

export type SnykOrgInvitationPostDataInput = {
	attributes: SnykOrgInvitationPostAttributesInput;
	type: 'org_invitation';
};

export type SnykOrgUpdateAttributesInput = {
	/** The display name of the organization. */
	name: string;
};

export type SnykPackageRepositoryInput = {
	integration_type?: 'artifactory' | 'nexus';
	repository: string;
	type: 'direct' | 'integration';
	/** used for display purpose only */
	url?: string;
};

export type SnykPaginatedLinksInput = {
	first?: SnykLinkPropertyInput;
	last?: SnykLinkPropertyInput;
	next?: SnykLinkPropertyInput;
	prev?: SnykLinkPropertyInput;
	self?: SnykLinkPropertyInput;
};

export type SnykPermissionTypeInput = 'cf' | 'tf' | 'bash';

export type SnykPhpSettingsInput = {
	composer?: SnykComposerSettingsInput;
};

export type SnykPipSettingsInput = {
	python_version:
		| '2'
		| '3'
		| '3.8'
		| '3.9'
		| '3.10'
		| '3.11'
		| '3.12'
		| '3.13'
		| '3.14'
		| '3.15';
};

export type SnykPipenvSettingsInput = {
	include_dev_dependencies: boolean;
};

export type SnykPlatformTypeInput = 'aws' | 'azure' | 'google';

export type SnykPoetrySettingsInput = {
	include_dev_dependencies: boolean;
};

export type SnykPolicyActionIgnoreInput = {
	data: SnykPolicyActionIgnoreDataInput;
};

export type SnykPolicyActionIgnoreDataInput =
	| SnykPolicyActionIgnoreDataWontFixInput
	| SnykPolicyActionIgnoreDataTemporaryIgnoreInput
	| SnykPolicyActionIgnoreDataNotVulnerableInput;

export type SnykPolicyActionIgnoreDataNotVulnerableInput = {
	expires?: string;
	ignore_type: 'not-vulnerable';
	reason?: string;
};

export type SnykPolicyActionIgnoreDataTemporaryIgnoreInput = {
	expires: string;
	ignore_type: 'temporary-ignore';
	reason?: string;
};

export type SnykPolicyActionIgnoreDataWontFixInput = {
	expires?: string;
	ignore_type: 'wont-fix';
	reason?: string;
};

export type SnykPolicyAttributesInput = {
	action: SnykPolicyActionIgnoreInput;
	action_type: 'ignore';
	conditions_group: SnykPolicyCreateConditionsGroupInput;
	name: string;
	/** The source of the policy creation. Defaults to 'api' if not provided. */
	source?: 'api' | 'cli' | 'ide' | 'web' | 'unknown';
};

/** A component policy, an overall policy is made up of one or more component policies combined in various ways. */
export type SnykPolicyComponentInput = {
	name: string;
	policy?: Record<string, SnykJsonValue>;
	sub_policies?: Array<Record<string, SnykJsonValue>>;
	type: string;
};

export type SnykPolicyConditionInput = {
	/** field refers to the type of identifier used in the condition of the policy. The available value is versioned and hierarchical: - `snyk/asset/finding/v1` : identity of the finding scoped to a Snyk assets (e.g. a repository). For a given issue, `snyk/asset/finding/v1` can be extracted from the… */
	field: 'snyk/asset/finding/v1';
	/** Operator for the field to value matching. Currently only 'includes' is supported, which does an exact string match on the value. */
	operator: 'includes';
	/** The value of the field to match on. */
	value: string;
};

export type SnykPolicyConditionsGroupInput = {
	conditions: Array<SnykPolicyConditionInput>;
	/** The logical operator for the policy condition. Currently only 'and' is supported. */
	logical_operator: 'and';
};

export type SnykPolicyCreateConditionInput = {
	/** field refers to the type of identifier used in the condition of the policy: - `snyk/asset/finding/v1` : identity of the finding scoped to a Snyk asset (e.g. a repository). - `snyk-id` (Closed Beta) : the Snyk ID of the Open Source vulnerability or license issue to ignore. - `repository-url`… */
	field: 'snyk/asset/finding/v1' | 'snyk-id' | 'repository-url';
	/** Operator for the field to value matching. Currently only 'includes' is supported. */
	operator: 'includes';
	/** The value of the field to match on. */
	value: string;
};

/** The conditions of a new org-level policy. A Snyk Code consistent ignore has one `snyk/asset/finding/v1` condition. An Open Source consistent ignore (Closed Beta) has one `snyk-id` condition and one `repository-url` condition. */
export type SnykPolicyCreateConditionsGroupInput = {
	conditions: Array<SnykPolicyCreateConditionInput>;
	/** The logical operator for the policy condition. Currently only 'and' is supported. */
	logical_operator: 'and';
};

/** Review status. */
export type SnykPolicyReviewInput =
	| 'pending'
	| 'approved'
	| 'rejected'
	| 'not-required';

export type SnykPrivateRegistryIntegrationInput = {
	/** The type of integration (e.g., 'artifactory', 'nexus-private-repo') */
	integration_type:
		| 'artifactory'
		| 'nexus-private-repo'
		| 'github'
		| 'github-cloud-app'
		| 'github-enterprise'
		| 'bitbucket-cloud'
		| 'bitbucket-connect-app'
		| 'bitbucket-server'
		| 'gitlab'
		| 'azure-repos';
	/** Array of full, publicly-accessible URLs (e.g. Go module proxy URLs) for this integration. Set this field to undefined, an empty array, or omit it to delete the integration. */
	urls?: Array<string>;
};

export type SnykPrivateRegistrySettingsInput = {
	integrations: Array<SnykPrivateRegistryIntegrationInput>;
};

/** The relevant uuid for the project against which to run the test. */
export type SnykProjectIDInput = string;

/** Whether the project containing an issue is currently monitored (active) or deactivated (inactive). */
export type SnykProjectStatusInput = 'active' | 'inactive';

export type SnykPullRequestTemplateAttributesInput = {
	/** The commit message that will be used when the pull request is created */
	commit_message?: string;
	/** The description of the pull request */
	description?: string;
	/** Specify a title for the pull request */
	title?: string;
};

export type SnykPythonSettingsInput = {
	pip?: SnykPipSettingsInput;
	pipenv?: SnykPipenvSettingsInput;
	poetry?: SnykPoetrySettingsInput;
};

export type SnykQuayCrAttributesInput = {
	required: {
		broker_client_url: string;
		cr_agent_url: string;
		cr_base: string;
		cr_password: string;
		cr_username: string;
	};
	type: 'quay-cr';
	validations?: Array<Record<string, SnykJsonValue>>;
};

/** Represent various reachability filters available for findings. */
export type SnykReachabilityFilterInput =
	| 'reachable'
	| 'no_path_found'
	| 'no_info';

/** List of allowed redirect URIs (OAuth callbacks) where Snyk will redirect users after authorization. These are URLs controlled by your application that Snyk will send the user to after they authorize your app. The redirect URI used in your authorization request must exactly match one of the URIs… */
export type SnykRedirectUrisInput = Array<string>;

export type SnykRemoveRepositoryAliasAttributesInput = {
	/** The aliased URL to detach from its canonical asset */
	new_url: string;
	/** The primary URL of the canonical document that owns the alias. Used to verify the request targets the correct document. */
	url: string;
};

export type SnykRemoveRepositoryAliasRequestDataInput = {
	attributes: SnykRemoveRepositoryAliasAttributesInput;
	/** The _id of the canonical reference document in the asset-reference collection */
	id: string;
	type: 'asset_aliases';
};

/** Kind of resource: cloud */
export type SnykResourceKindInput = string;

export type SnykRoleIdInput = string;

/** RSQL filter expression for filtering results. Supported operators: - `==` (equal), `!=` (not equal) - `<` or `=lt=` (less than), `>` or `=gt=` (greater than) - `<=` or `=le=` (less than or equal), `>=` or `=ge=` (greater than or equal) - `=in=(val1,val2)` (IN list), `=out=(val1,val2)` (NOT IN… */
export type SnykRsqlFilterStringInput = string;

/** The ID of the rule extension to copy from. */
export type SnykRuleExtensionCopyFromInput = string;

/** The description for a rule extension to provide extra details on why it is safe to assume issues for this rule have been sanitized */
export type SnykRuleExtensionDescriptionInput = string;

/** Unique identifier for a rule extension */
export type SnykRuleExtensionIdInput = string;

/** The type identifier for the "rule_extensions" resource. */
export type SnykRuleExtensionRequestTypeInput = 'rule_extensions';

/** The status for a rule extension. Rule extensions in draft do not apply to any analysis test until published */
export type SnykRuleExtensionStatusInput = 'published' | 'draft';

export type SnykSastRuleExtensionConfigurationInput = {
	rule_keys: SnykSastRuleExtensionRuleKeysInput;
	type: SnykSastRuleExtensionConfigurationTypeInput;
};

/** The type of the SAST rule extension configuration determines the Snyk SAST analysis behavior against the input fully qualified name. */
export type SnykSastRuleExtensionConfigurationTypeInput =
	| 'flows_through'
	| 'if_true'
	| 'if_false'
	| 'any_usage';

/** The fully qualified name of a function that performs sanitization in your codebase. Should Snyk SAST analysis detect this function being used, issues for the given rule will not be raised. */
export type SnykSastRuleExtensionFullyQualifiedNameInput = string;

/** Unique identifier for a SAST rule extension */
export type SnykSastRuleExtensionIdInput = string;

/** The kind of SAST rule extension. */
export type SnykSastRuleExtensionKindInput = 'sast_sanitizer';

export type SnykSastRuleExtensionRequestDataInput = {
	attributes:
		| SnykCreateSastRuleExtensionRequestAttributesInput
		| SnykCopyRuleExtensionRequestAttributesInput;
	type: SnykRuleExtensionRequestTypeInput;
};

/** Array of rule keys that the SAST rule extension applies to. */
export type SnykSastRuleExtensionRuleKeysInput = Array<string>;

export type SnykSastRuleExtensionSignatureInput = {
	fully_qualified_name: SnykSastRuleExtensionFullyQualifiedNameInput;
};

/** The type of the SAST rule extensions determine the Snyk SAST analysis behavior against the input fully qualified name. */
export type SnykSastRuleExtensionTypesInput =
	| 'flows_through_sanitizer'
	| 'if_true_sanitizer'
	| 'if_false_sanitizer'
	| 'any_usage_sanitizer';

/** Scan configuration parameters for the SAST scanner. */
export type SnykSastScanConfigurationV2Input = {
	/** File Patterns to include in the scan. Elements must be less than 256 characters. */
	file_patterns?: Array<SnykString256Input>;
};

export type SnykSastTestRequestDataAttributesInput = {
	fully_qualified_name: SnykSastRuleExtensionFullyQualifiedNameInput;
	org_id: SnykOrgIDInput;
	project_id: SnykProjectIDInput;
	rule_keys: SnykTestRuleKeysInput;
	type: SnykSastRuleExtensionTypesInput;
};

export type SnykSbomTestCreateAttributesInput = {
	format?: string;
	sbom: Record<string, SnykJsonValue>;
};

/** Scan configuration parameters for the SCA scanner. */
export type SnykScaScanConfigurationV2Input = Record<string, SnykJsonValue>;

/** A map of scanner types to their specific set of configuration parameters. The presence of a scanner's configuration in the provided ScanConfiguration is used to determine what scans to run on the list of Resources provided. Note that an empty config object is different than omitting the field.… */
export type SnykScanConfigurationV2Input = {
	sast?: SnykSastScanConfigurationV2Input;
	sca?: SnykScaScanConfigurationV2Input;
	secrets?: SnykSecretsScanConfigurationV2Input;
};

/** Scan create attributes */
export type SnykScanCreateAttributesInput = Record<string, SnykJsonValue>;

/** Scan create relationships */
export type SnykScanCreateRelationshipsInput = {
	environment?: {
		data?: {
			id: string;
			type: string;
		};
	};
};

export type SnykScanItemTypeInput = 'project' | 'environment';

export type SnykScanTypeInput = string;

export type SnykScmBundleStoreAttributesInput = {
	/** The id of the target which has been imported into Snyk. */
	target_id: string;
	/** The branch or commit hash to scan */
	target_version?: string;
};

export type SnykScmBundleStoreDataInput = {
	attributes: SnykScmBundleStoreAttributesInput;
	type: 'ai_bom_scm_bundle';
};

/** Additional SCM information about a resource. Provides context about where the content came from; the resource itself is the testable item. ScmResource does not use this; it identifies SCM via its own fields. */
export type SnykScmContextInput = {
	/** Branch within SCM repo that will be tested. */
	branch?: string;
	/** Commit hash within the SCM repo containing the tested content. */
	commit_ref?: string;
	/** URL at which the repository can be found in the SCM. */
	repo_url?: string;
};

/** Resource representing a repository of source files located in a Source Code Management tool (e.g. GitHub). ScmResources provide Snyk with the requisite information to locate and scan the source files located in the repository. Currently supported scans utilizing ScmResources are: - SAST scans on… */
export type SnykScmResourceV2Input = {
	/** Context provides information on the specific repository, and reference within that repository, to test. */
	context: SnykScmContextInput;
	/** Integration ID assigned to the specific SCM. This ID can be found in the Snyk UI by navigating to "Settings" > "Integrations" > "<Your SCM>" The ID will be displayed under "General" > "Integration ID" */
	integration_id: string;
	type: 'scm';
};

/** The scopes this app is allowed to request during authorization. */
export type SnykScopesInput = Array<string>;

/** SDLC stage where the test was initiated. */
export type SnykSdlcStageInput =
	| 'ide'
	| 'cli'
	| 'pr_check'
	| 'ci_cd'
	| 'mcp'
	| 'other';

export type SnykSearchAttributesObjectInput = {
	/** Name of the Asset attribute to filter on, not required if a logical operator is used. Tags Filtering: The API supports filtering on tags using dot notation: - Tags: `tags.{tagName}` - Filter by tag keys (e.g., `tags.environment`, `tags.team`, `tags.owner`) */
	attribute?:
		| 'id'
		| 'type'
		| 'removed'
		| 'name'
		| 'repository_url'
		| 'file_path'
		| 'sources'
		| 'risk_factors'
		| 'repository_freshness'
		| 'browse_url'
		| 'image_id'
		| 'image_digests'
		| 'image_tags'
		| 'image_repositories'
		| 'image_registries'
		| 'labels'
		| 'class'
		| 'organizations'
		| 'created_at'
		| 'updated_at'
		| string;
	/** Required, name of the Operator for the query */
	operator:
		| 'and'
		| 'or'
		| 'equal'
		| 'not_equal'
		| 'contains'
		| 'not_contains'
		| 'starts_with'
		| 'ends_with'
		| 'in'
		| 'not_in'
		| 'greater_than'
		| 'lower_than'
		| 'equal_or_greater_than'
		| 'equal_or_lower_than';
	/** Required values, which can be strings, dates, integers, booleans, or nested attributes */
	values: Array<string | number | Record<string, SnykJsonValue> | boolean>;
};

export type SnykSecretAttributesInput = {
	encrypted: string;
	expires_at: string;
	nonce: string;
};

export type SnykSecretsConfigurationInput = {
	type: 'addition' | 'suppression';
};

/** Kind value for secrets regex rule extensions. */
export type SnykSecretsRegexKindInput = 'secrets_regex';

export type SnykSecretsRegexSignatureInput = {
	/** A RE2-compatible regular expression pattern for detecting secrets in source code. */
	regex_pattern: string;
};

export type SnykSecretsRuleExtensionRequestDataInput = {
	attributes:
		| SnykCreateSecretsRuleExtensionAttributesInput
		| SnykCopyRuleExtensionRequestAttributesInput;
	type: SnykRuleExtensionRequestTypeInput;
};

/** Scan configuration parameters for the Secrets scanner. */
export type SnykSecretsScanConfigurationV2Input = {
	/** File Patterns to include in the scan. Elements must be less than 256 characters. */
	file_patterns?: Array<SnykString256Input>;
};

export type SnykSettingsAttributesInput = {
	severity_threshold: SnykSeverityThresholdInput;
	target_channel_id: SnykTargetChannelIdInput;
};

/** Indicate the severity of a finding discovered by a Test. */
export type SnykSeverityInput =
	| 'critical'
	| 'high'
	| 'medium'
	| 'low'
	| 'none'
	| 'other';

export type SnykSeverityLevelInput = 'low' | 'medium' | 'high' | 'critical';

/** Minimum Snyk issue severity to send a notification for, messages will not be sent for any issue below this value */
export type SnykSeverityThresholdInput = 'low' | 'medium' | 'high' | 'critical';

export type SnykSonarqubeAttributesInput = {
	sonarqube_api_token: string;
	sonarqube_host_url: string;
};

/** The source of the target containing an issue. The full list is available in the [projects documentation](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-projects#origin-or-source). */
export type SnykSourceTypeInput =
	| 'bitbucket-server'
	| 'gitlab'
	| 'github-enterprise'
	| 'bitbucket-cloud'
	| 'bitbucket-connect-app'
	| 'azure-repos'
	| 'github'
	| 'github-cloud-app'
	| 'github-server-app'
	| 'cli'
	| 'docker-hub'
	| 'in-memory-fs'
	| 'acr'
	| 'ecr'
	| 'gcr'
	| 'artifactory-cr'
	| 'harbor-cr'
	| 'quay-cr'
	| 'github-cr'
	| 'nexus-cr'
	| 'digitalocean-cr'
	| 'gitlab-cr'
	| 'google-artifact-cr'
	| 'kubernetes'
	| 'api'
	| 'terraform-cloud';

export type SnykString256Input = string;

/** Full replacement of all tags on the asset. All existing tags will be removed and replaced with the provided tags. */
export type SnykTagsReplaceInput = Record<string, string>;

/** Updates the asset's tags by adding or removing key-value pairs. Both add and remove can be specified in the same request. If a tag key appears in both add and remove, the request will fail. */
export type SnykTagsUpdateInput = {
	/** Tags to add to the asset (key-value pairs). Tag keys must be 1-30 characters and contain only alphanumeric characters, underscores, and hyphens. Tag values must be up to 40 characters and contain only alphanumeric characters and _/:?#@&=+%~- symbols. */
	add?: Record<string, string>;
	/** Tag keys to remove from the asset. Tag keys must be 1-30 characters and contain only alphanumeric characters, underscores, and hyphens. */
	remove?: Array<string>;
};

export type SnykTargetChannelIdInput = string;

/** Unique identifier for a tenant. */
export type SnykTenantId0Input = string;

/** Unique identifier for a tenant membership. */
export type SnykTenantMembershipIdInput = string;

/** The role held by the user in the tenant. */
export type SnykTenantMembershipTenantRoleRelationshipBasicInput = {
	data: SnykTenantMembershipTenantRoleRelationshipDataBasicInput;
};

export type SnykTenantMembershipTenantRoleRelationshipDataBasicInput = {
	id: SnykTenantRoleIdInput;
	type: SnykTenantRoleTypeInput;
};

/** Resource type for tenant memberships. */
export type SnykTenantMembershipTypeInput = 'tenant_membership';

/** Unique identifier for a tenant role. */
export type SnykTenantRoleIdInput = string;

/** Resource type for tenant roles. */
export type SnykTenantRoleTypeInput = 'tenant_role';

/** The type of the resource for tenant role operations */
export type SnykTenantRoleType20241015Input = 'tenant_role';

export type SnykTenantUpdateAttributesInput = {
	/** The display name of the tenant. */
	name: string;
};

/** TestAttributes contains the attributes of the Test resource. */
export type SnykTestAttributesV2Input = {
	/** Input parameters describing the kind of Test to run. */
	inputs: SnykTestInputsInput;
};

/** 2026-09-09 models.Configuration options for running the requested Test. */
export type SnykTestConfigurationV2Input = {
	/** Options for configuring the scanners to run as part of the Test. Requires exactly one scanner included. Cannot run a Test with zero scans, and running multiple scans per Test is not (yet) supported. */
	scan_config: SnykScanConfigurationV2Input;
	/** Criteria to apply to this Test when determining whether the Test has passed or failed. Includes thresholds on acceptable Severity or Risk and filters to apply on discovered Findings. */
	test_criteria?: SnykTestCriteriaInput;
	/** Maximum test time in seconds, after which test progress will be abandoned and the test will be failed with reason "timeout". */
	timeout?: number;
};

/** Locally configured policy options for determining outcome of this specific test. */
export type SnykTestCriteriaInput = {
	/** Use to fail a Test when there is at least one vulnerable Finding that can be fixed by upgrading the version of the related dependency. E.g. bumping lodash from 1.1.1 to 1.1.2. */
	fail_on_upgradable?: boolean;
	/** Defines ignore rules for known Issues. Findings related to these local ignores will be suppressed. */
	ignored_issues?: Array<SnykLocalIgnoreInput>;
	/** Filter out Findings based on their Reachability, to be used in conjunction with additional Reachability analysis on SCA scans. */
	reachability_filter?: SnykReachabilityFilterInput;
	/** Findings of equal or greater Risk Score will fail the Test. */
	risk_score_threshold?: number;
	/** Findings of equal or greater Severity will fail the Test. */
	severity_threshold?: SnykSeverityInput;
	/** Suppress Findings which have Ignores still Pending Approval, so that they do not fail the test. If allowed by administrators, this might be set in developer workflows in order to unblock local development while an Ignore is Pending Approval. */
	suppress_pending_ignores: boolean;
};

/** TestData encapsulates a Test resource object. */
export type SnykTestDataV2Input = {
	attributes: SnykTestAttributesV2Input;
	type: 'tests';
};

/** Inputs used to determine what should be Tested and how. */
export type SnykTestInputsInput = {
	/** The test configuration describing how to run the Test as well as its pass or failure conditions. */
	config: SnykTestConfigurationV2Input;
	/** Information concerning how the Test was initiated. */
	origin?: SnykTestOriginInput;
	/** The units of testable content to be scanned by Snyk. A list of Resources should represent a single testable entity in that all Resources should relate to one another. There is a "best-fit" approach taken when sending Resources to the scanner requested in the ScanConfig. It is not guaranteed that… */
	resources: Array<SnykTestResourceV2Input>;
};

export type SnykTestOriginInput = {
	/** SDLC stage where the Test was initiated. */
	sdlc_stage?: SnykSdlcStageInput;
	/** Public identifier of the user who initiated the Test. */
	user_public_id?: string;
};

export type SnykTestRequestBodyDataInput = {
	attributes: SnykSastTestRequestDataAttributesInput;
	type: SnykTestTypeInput;
};

/** TestResources contain retrievable instances of testable content to be provided to Snyk scanners. */
export type SnykTestResourceV2Input = SnykScmResourceV2Input;

/** Array of rule keys for the impact test. */
export type SnykTestRuleKeysInput = Array<string>;

/** The type identifier for the "tests" resource. */
export type SnykTestTypeInput = 'tests';

/** The type of an issue. */
export type SnykTypeDefInput =
	| 'package_vulnerability'
	| 'license'
	| 'cloud'
	| 'code'
	| 'custom'
	| 'config'
	| 'secrets';

export type SnykTypesInput = string;

export type SnykUpdateAssetAttributesInput = {
	class?: SnykAssetClassInput;
	labels?: SnykAssetLabelsUpdateInput;
	tags?: SnykAssetTagsUpdateInput;
};

/** Asset update request data */
export type SnykUpdateAssetRequestDataInput = {
	attributes: SnykUpdateAssetAttributesInput;
	id: string;
	type: 'repository' | 'image' | 'package';
};

/** Attributes of a policy that can be updated. At least one of 'name', 'conditions_group', 'action_type', or 'action' must be provided. */
export type SnykUpdateGroupPolicyAttributesInput = {
	action?: SnykGroupPolicyActionInput;
	action_type?: SnykGroupPolicyActionTypeInput;
	conditions_group?: SnykGroupPolicyConditionsGroupInput;
	name?: string;
};

export type SnykUpdateOrgMembershipRequestBody20240825Input = {
	attributes?: Record<string, SnykJsonValue>;
	/** The Snyk ID of the organization. */
	id: string;
	relationships: {
		role: {
			data?: {
				/** The Snyk ID of the Org Role. */
				id: string;
				/** The type of the resource. Always 'org_role'. */
				type: 'org_role';
			};
		};
	};
	/** The type of the resource. Always 'org_membership'. */
	type: 'org_membership';
};

/** Attributes of a policy that can be updated. At least one of 'name', 'conditions_group', 'action', or 'review' must be provided. In order to update the review field, the caller will need to have the "Review Ignore Request" permission. */
export type SnykUpdatePolicyAttributesInput = {
	action?: SnykPolicyActionIgnoreInput;
	conditions_group?: SnykPolicyConditionsGroupInput;
	name?: string;
	review?: SnykUpdatePolicyReviewInput;
};

/** Review update. To provide an optional message relating to the review state change, add a string 'message' property to the 'meta' object. */
export type SnykUpdatePolicyReviewInput = 'pending' | 'approved' | 'rejected';

/** Configuration for update request. All fields are optional to support partial updates. */
export type SnykUpdateSastRuleExtensionConfigurationInput = {
	rule_keys?: SnykSastRuleExtensionRuleKeysInput;
	type?: SnykSastRuleExtensionConfigurationTypeInput;
};

export type SnykUpdateSastRuleExtensionRequestAttributesInput = {
	configuration?: SnykUpdateSastRuleExtensionConfigurationInput;
	description?: SnykRuleExtensionDescriptionInput;
	signature?: SnykSastRuleExtensionSignatureInput;
	status?: SnykRuleExtensionStatusInput;
};

export type SnykUpdateSastRuleExtensionRequestDataInput = {
	attributes: SnykUpdateSastRuleExtensionRequestAttributesInput;
	id: SnykSastRuleExtensionIdInput;
	type: SnykRuleExtensionRequestTypeInput;
};

export type SnykUpdateSecretsRuleExtensionAttributesInput = {
	description?: SnykRuleExtensionDescriptionInput;
	signature?: SnykSecretsRegexSignatureInput;
	status?: SnykRuleExtensionStatusInput;
};

export type SnykUpdateSecretsRuleExtensionRequestDataInput = {
	attributes: SnykUpdateSecretsRuleExtensionAttributesInput;
	id: SnykRuleExtensionIdInput;
	type: SnykRuleExtensionRequestTypeInput;
};

export type SnykUpdateTenantMembershipRequestDataInput = {
	attributes?: Record<string, SnykJsonValue>;
	id: SnykTenantMembershipIdInput;
	relationships: SnykUpdateTenantMembershipRequestRelationshipsInput;
	type: SnykTenantMembershipTypeInput;
};

export type SnykUpdateTenantMembershipRequestRelationshipsInput = {
	role: SnykTenantMembershipTenantRoleRelationshipBasicInput;
};

export type SnykUpdateTenantRoleRequestAttributesInput = {
	/** The description of the tenant role. */
	description?: string;
	/** The name of the tenant role. */
	name?: string;
	/** Requested permissions of the tenant role. Must be the entire set of permissions. */
	permissions?: Array<string>;
};

/** Unique identifier for a user. */
export type SnykUserIdInput = string;

export type SnykUserPatchRequestBodyInput = {
	attributes: {
		membership: {
			/** Role name */
			role?: string;
		} | null;
	};
	/** The Snyk ID corresponding to this user */
	id: string;
	/** Content type */
	type: string;
};

export type SnykUuidInput = string;

export type SnykV1AWSLambdaTargetInput = {
	/** ID of the app */
	functionId: string;
};

export type SnykV1AcrCredentialsInput = {
	username: string;
	password: string;
	/** e.g.: `name.azurecr.io` */
	registryBase: string;
};

export type SnykV1AggregatedProjectIssuesfilterInput = {
	/** The severity levels of issues to filter the results by */
	severities?: Array<string>;
	/** The exploit maturity levels of issues to filter the results by (Non-IaC projects only) */
	exploitMaturity?: Array<string>;
	/** The type of issues to filter the results by (Non-IaC projects only) */
	types?: Array<string>;
	/** If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored */
	ignored?: boolean;
	/** If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched (Non-IaC projects only) */
	patched?: boolean;
	priority?: SnykV1Priority1Input;
};

export type SnykV1ArtifactoryCrCredentialsInput = {
	username: string;
	password: string;
	/** e.g.: `name.jfrog.io` */
	registryBase: string;
};

/** Defines automatic remediation policies */
export type SnykV1AutoRemediationPrs2Input = {
	/** If true, allows automatic remediation of prioritized backlog issues */
	backlogPrsEnabled?: boolean;
	backlogPrStrategy?: SnykV1BacklogPrStrategyInput & SnykJsonValue;
	/** If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified */
	freshPrsEnabled?: boolean;
	/** If true, allows using patched remediation */
	usePatchRemediation?: boolean;
};

export type SnykV1AzureContainerRegistryElasticContainerRegistryArifactoryContainerRegistryNexusTargetInput =
	{
		/** image name including tag */
		name: string;
	};

export type SnykV1AzureReposCredentialsInput = {
	token: string;
	url: string;
};

export type SnykV1AzureReposTargetInput = {
	/** name of the project containing the repo */
	owner: string;
	/** name of the repo */
	name: string;
	/** default branch of the repo (Please contact support if you want to import a non default repo branch) */
	branch: string;
};

/** Determine which issues are fixed in a backlog PR */
export type SnykV1BacklogPrStrategyInput = 'vuln' | 'dependency';

export type SnykV1BitbucketCloudCredentialsInput = {
	username: string;
	password: string;
};

export type SnykV1BitbucketCloudTargetInput = {
	/** this is the `Workspace ID` */
	owner: string;
	/** name of the repo */
	name: string;
};

export type SnykV1BitbucketServerCredentialsInput = {
	username: string;
	password: string;
	url: string;
};

export type SnykV1BitbucketServerTargetInput = {
	/** project key */
	projectKey: string;
	/** slug of the repo */
	repoSlug: string;
	/** custom name for the project */
	name?: string;
	/** target branch name */
	branch?: string;
};

export type SnykV1BrokerSettingsInput = {
	enabled?: boolean;
};

export type SnykV1CloudFoundryPivotalIBMCloudTargetInput = {
	/** ID of the app */
	appId: string;
};

export type SnykV1ComposerLockInput = {
	contents?: string;
};

export type SnykV1CriticalityInput = 'critical' | 'high' | 'medium' | 'low';

export type SnykV1DepGraphDataInput = {
	/** Snyk DepGraph library schema version. */
	schemaVersion: string;
	pkgManager: SnykV1PkgManagerInput;
	/** Array of package dependencies. */
	pkgs: Array<SnykV1PackageInput>;
	graph: SnykV1GraphInput;
};

export type SnykV1DigitalOceanCrCredentialsInput = {
	/** Personal Access Token */
	token: string;
};

export type SnykV1DockerHubCredentialsInput = {
	username: string;
	/** Access Token */
	password: string;
};

export type SnykV1DockerHubTargetInput = {
	/** image name including tag prefixed by organization name */
	name: string;
};

export type SnykV1EcrCredentialsInput = {
	/** e.g.: `eu-west-3` */
	region: string;
	/** e.g.: `arn:aws:iam::<account-id>:role/<newRole>` */
	roleArn: string;
};

/** the encoding for the manifest files sent. */
export type SnykV1EncodingInput = 'plain' | 'base64';

export type SnykV1EntitlementKeyInput = 'licenses' | 'reports' | 'fullVulnDB';

export type SnykV1EnvironmentInput =
	| 'frontend'
	| 'backend'
	| 'internal'
	| 'external'
	| 'mobile'
	| 'saas'
	| 'onprem'
	| 'hosted'
	| 'distributed';

export type SnykV1FieldsInput = {
	/** See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields. */
	project?: Record<string, SnykJsonValue>;
	/** See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields. */
	issuetype?: Record<string, SnykJsonValue>;
	/** See https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/#api-rest-api-3-issue-post for details of what to send as fields. */
	summary?: string;
};

/** The manifest files: */
export type SnykV1FilesInput = {
	target: SnykV1MavenFileInput;
	/** additional manifest files (if needed), encoded according the the "encoding" field. */
	additional?: Array<SnykV1MavenAdditionalFileInput>;
};

/** The manifest files: */
export type SnykV1Files1Input = {
	target: SnykV1TargetInput & SnykJsonValue;
};

/** The manifest files: */
export type SnykV1Files2Input = {
	target: SnykV1Target1Input & SnykJsonValue;
	/** a lockfile encoded according the the "encoding" field. */
	additional: Array<SnykV1GoPkgLockInput>;
};

/** The manifest files: */
export type SnykV1Files3Input = {
	target: SnykV1Target2Input & SnykJsonValue;
	/** a lockfile can be sent (if needed), encoded according the the "encoding" field. */
	additional?: Array<SnykV1PackageLockJsonFileInput>;
};

/** The manifest files: */
export type SnykV1Files4Input = {
	target: SnykV1Target2Input & SnykJsonValue;
	/** a lockfile can be sent (if needed), encoded according the the "encoding" field. */
	additional?: Array<SnykV1YarnLockFileInput>;
};

/** The manifest files: */
export type SnykV1Files5Input = {
	target: SnykV1Target4Input & SnykJsonValue;
};

/** The manifest files: */
export type SnykV1Files6Input = {
	target: SnykV1GradleFileInput;
};

/** The manifest files: */
export type SnykV1Files7Input = {
	target: SnykV1SBTFileInput;
};

/** The manifest files: */
export type SnykV1Files8Input = {
	target: SnykV1Target5Input & SnykJsonValue;
};

/** The manifest files: */
export type SnykV1Files9Input = {
	target: SnykV1Target6Input & SnykJsonValue;
	/** a lockfile encoded according the the "encoding" field. */
	additional: Array<SnykV1ComposerLockInput>;
};

export type SnykV1Filters2Input = {
	/** For container projects, filter by the ID of the image */
	imageId?: string;
};

export type SnykV1Filters4Input = {
	/** The type of languages to filter the results by */
	languages?: Array<string>;
	/** The list of project IDs to filter the results by */
	projects?: Array<string>;
	/** The list of dependency IDs to filter the results by (i.e amdefine@1.0.1 or org.javassist:javassist@3.18.1-GA) */
	dependencies?: Array<string>;
	/** The list of license IDs to filter the results by */
	licenses?: Array<string>;
	/** The severities to filter the results by */
	severity?: Array<string>;
	/** Status of the dependency. Requires reporting entitlement. Options: `deprecated` - Include only deprecated packages; `notDeprecated` - Include all packages that are not marked as deprecated; `any` - Include all packages (default) */
	depStatus?: string;
};

export type SnykV1Filters5Input = {
	/** The type of languages to filter the results by */
	languages?: Array<string>;
	/** The list of project IDs to filter the results by */
	projects?: Array<string>;
	/** The list of dependency IDs to filter the results by */
	dependencies?: Array<string>;
	/** The list of license IDs to filter the results by */
	licenses?: Array<string>;
	/** The severities to filter the results by */
	severity?: Array<string>;
};

export type SnykV1Filters6Input = {
	/** The list of org IDs to filter the results by */
	orgs: Array<string>;
	/** The severity levels of issues to filter the results by */
	severity?: Array<string>;
	/** The exploit maturity levels of issues to filter the results by */
	exploitMaturity?: Array<string>;
	/** The type of issues to filter the results by */
	types?: Array<string>;
	/** The type of languages to filter the results by */
	languages?: Array<string>;
	/** The list of project IDs to filter issues by, max projects allowed is 1000 */
	projects?: Array<string>;
	/** The list of issue IDs to filter issues by */
	issues?: Array<string>;
	/** Search term to filter issue name by, or an exact CVE or CWE */
	identifier?: string;
	/** If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored */
	ignored?: boolean;
	/** If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched */
	patched?: boolean;
	/** If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters. */
	fixable?: boolean;
	/** If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed */
	isFixed?: boolean;
	/** If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable */
	isUpgradable?: boolean;
	/** If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable */
	isPatchable?: boolean;
	/** If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable */
	isPinnable?: boolean;
	priorityScore?: SnykV1PriorityScoreInput;
};

export type SnykV1Filters7Input = {
	/** The list of org IDs to filter the results by */
	orgs: Array<string>;
	/** The severity levels of issues to filter the results by */
	severity?: Array<string>;
	/** The type of issues to filter the results by */
	types?: Array<string>;
	/** The type of languages to filter the results by */
	languages?: Array<string>;
	/** The list of project IDs to filter issues by, max projects allowed is 1000 */
	projects?: Array<string>;
	/** If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored */
	ignored?: boolean;
	/** If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched */
	patched?: boolean;
	/** If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters. */
	fixable?: boolean;
	/** If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable */
	isUpgradable?: boolean;
	/** If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable */
	isPatchable?: boolean;
	/** If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable */
	isPinnable?: boolean;
	priorityScore?: SnykV1PriorityScoreInput;
};

export type SnykV1Filters8Input = {
	/** The list of org IDs to filter the results by */
	orgs: Array<string>;
	/** The type of languages to filter the results by */
	languages?: Array<string>;
	/** The list of project IDs to filter the results by, max projects allowed is 1000 */
	projects?: Array<string>;
};

export type SnykV1Filters9Input = {
	/** The list of org IDs to filter the results by */
	orgs: Array<string>;
	/** If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects */
	isPrivate?: boolean;
	/** If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced */
	issuesPrevented?: boolean;
	/** The list of project IDs to filter issues by, max projects allowed is 1000 */
	projects?: Array<string>;
};

export type SnykV1GcrCredentialsInput = {
	/** JSON key file */
	password: string;
	/** e.g.: `gcr.io`, `us.gcr.io`, `eu.gcr.io`, `asia.gcr.io` */
	registryBase: string;
};

export type SnykV1GitHubCrCredentialsInput = {
	username: string;
	password: string;
	/** e.g.: `ghcr.io` */
	registryBase: string;
};

export type SnykV1GitHubCredentialsInput = {
	token: string;
};

export type SnykV1GitHubEnterpriseCredentialsInput = {
	token: string;
	url: string;
};

export type SnykV1GitLabCrCredentialsInput = {
	username: string;
	password: string;
	/** e.g.: `your.gitlab.host` */
	registryBase: string;
};

export type SnykV1GitLabCredentialsInput = {
	token: string;
	/** for self-hosted GitLab only */
	url?: string;
};

export type SnykV1GitLabRepoTargetInput = {
	/** id of the repo */
	id: number;
	/** repo branch */
	branch: string;
};

export type SnykV1GithubAndGithubEnterpriseRepoTargetInput = {
	/** account owner of the repository */
	owner: string;
	/** name of the repo */
	name: string;
	/** default branch of the repo (Please contact support if you want to import a non default repo branch) */
	branch: string;
};

export type SnykV1GoPkgLockInput = {
	contents?: string;
};

export type SnykV1GoogleArtifactCrCredentialsInput = {
	/** JSON key file */
	password: string;
	/** e.g.: `us-east1-docker.pkg.dev`, `europe-west1-docker.pkg.dev` */
	registryBase: string;
};

export type SnykV1GoogleCRGoogleARHarborDigitalOceanCRQuayGitlabCRGithubCRInput =
	{
		/** image name including tag prefixed by project id or project name */
		name: string;
	};

export type SnykV1GradleFileInput = {
	/** The contents of the file, encoded according to the `encoding` field. */
	contents: string;
};

export type SnykV1GraphInput = {
	/** Root node id. */
	rootNodeId: string;
	/** Array of node objects. */
	nodes: Array<SnykV1NodeInput>;
};

export type SnykV1GraphDependencyInput = {
	/** Node id unique across the graph. */
	nodeId: string;
};

export type SnykV1GroupByInput = 'issue';

export type SnykV1GroupBy2Input =
	| 'severity'
	| 'fixable'
	| 'project,[severity|fixable]';

export type SnykV1GroupBy4Input = 'isPrivate' | 'issuesPrevented';

export type SnykV1HarborCrCredentialsInput = {
	username: string;
	password: string;
	/** e.g.: `your.harbor.host` */
	registryBase: string;
};

export type SnykV1HerokuTargetInput = {
	/** ID of the app */
	appId: string;
	/** ID of the slug */
	slugId: string;
};

export type SnykV1IgnorerulesInput = {
	/** The path to ignore (default is `*` which represents all paths). */
	ignorePath?: string;
	/** The reason that the issue was ignored. */
	reason?: string;
	reasonType?: SnykV1ReasonTypeInput & SnykJsonValue;
	/** Only ignore the issue if no upgrade or patch is available. */
	disregardIfFixable: boolean;
	/** The timestamp that the issue will no longer be ignored. */
	expires?: string;
};

export type SnykV1ImportFilesInput = {
	/** relative path to the file */
	path?: string;
};

export type SnykV1IntegrationCredentialsInput =
	| SnykV1AcrCredentialsInput
	| SnykV1ArtifactoryCrCredentialsInput
	| SnykV1AzureReposCredentialsInput
	| SnykV1BitbucketCloudCredentialsInput
	| SnykV1BitbucketServerCredentialsInput
	| SnykV1DigitalOceanCrCredentialsInput
	| SnykV1DockerHubCredentialsInput
	| SnykV1EcrCredentialsInput
	| SnykV1GcrCredentialsInput
	| SnykV1GitHubCredentialsInput
	| SnykV1GitHubCrCredentialsInput
	| SnykV1GitHubEnterpriseCredentialsInput
	| SnykV1GitLabCredentialsInput
	| SnykV1GitLabCrCredentialsInput
	| SnykV1GoogleArtifactCrCredentialsInput
	| SnykV1HarborCrCredentialsInput
	| SnykV1NexusCrCredentialsInput
	| SnykV1QuayCrCredentialsInput;

export type SnykV1IntegrationTypeInput =
	| 'acr'
	| 'artifactory-cr'
	| 'azure-repos'
	| 'bitbucket-cloud'
	| 'bitbucket-server'
	| 'digitalocean-cr'
	| 'docker-hub'
	| 'ecr'
	| 'gcr'
	| 'github'
	| 'github-cr'
	| 'github-enterprise'
	| 'gitlab'
	| 'gitlab-cr'
	| 'google-artifact-cr'
	| 'harbor-cr'
	| 'nexus-cr'
	| 'quay-cr';

/** The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType) */
export type SnykV1IssueSeverityInput = 'all' | 'high';

/** Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType) */
export type SnykV1IssueTypeInput = 'all' | 'vuln' | 'license' | 'none';

export type SnykV1LifecycleInput = 'production' | 'development' | 'sandbox';

/** Defines manual remediation policies */
export type SnykV1ManualRemediationPrsInput = {
	/** If true, allows using patched remediation */
	usePatchRemediation?: boolean;
	/** If true, manual fix pull requests use patches (the name the docs examples use). */
	useManualPatchRemediation?: boolean;
};

export type SnykV1MavenAdditionalFileInput = {
	/** The contents of the file, encoded according to the `encoding` field. */
	contents: string;
};

export type SnykV1MavenFileInput = {
	/** The contents of the file, encoded according to the `encoding` field. */
	contents: string;
};

export type SnykV1MonitorDepGraphDataInput = {
	/** Snyk DepGraph library schema version. */
	schemaVersion: string;
	pkgManager: SnykV1MonitorPkgManagerInput;
	/** Array of package dependencies. */
	pkgs: Array<SnykV1MonitorPackageInput>;
	graph: SnykV1MonitorGraphInput;
};

export type SnykV1MonitorGraphInput = {
	/** Root node id. Note the root node name is used as your project name. */
	rootNodeId: string;
	/** Array of node objects. */
	nodes: Array<SnykV1MonitorNodeInput>;
};

export type SnykV1MonitorGraphDependencyInput = {
	/** Node id unique across the graph. */
	nodeId: string;
};

export type SnykV1MonitorMetaDataInput = {
	/** Required for a NuGet or Paket DepGraph only. Specify the target framework in your project file using Target Framework Monikers (TFMs). For example, netstandard1.0, netcoreapp1.0 or net452. Test each framework separately if you have multiple defined. */
	targetFramework?: string;
};

export type SnykV1MonitorNodeInput = {
	/** Node id unique across the graph. */
	nodeId: string;
	/** Package id reference should match id in pkg array and take the format name@version. */
	pkgId: string;
	/** An array of package ids this package depends on. */
	deps?: Array<SnykV1MonitorGraphDependencyInput>;
};

export type SnykV1MonitorPackageInput = {
	/** Unique package identifier, should take the format name@version. */
	id: string;
	info: SnykV1MonitorPackageInfoInput;
};

export type SnykV1MonitorPackageInfoInput = {
	/** Package name. */
	name: string;
	/** Package version. */
	version: string;
};

export type SnykV1MonitorPkgManagerInput = {
	/** Package manager name. */
	name: string;
	/** A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager. */
	repositories?: Array<SnykV1MonitorRepositoryInput>;
};

export type SnykV1MonitorRepositoryInput = {
	/** deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'. */
	alias?: string;
};

export type SnykV1NewissuesnotificationsettingrequestInput = {
	/** Whether notifications should be sent */
	enabled: boolean;
	issueSeverity: SnykV1IssueSeverityInput & SnykJsonValue;
	issueType: SnykV1IssueTypeInput & SnykJsonValue;
};

export type SnykV1NexusCrCredentialsInput = {
	username: string;
	password: string;
	/** e.g.: `your.nexus.host` */
	registryBase: string;
};

export type SnykV1NodeInput = {
	/** Node id unique across the graph. */
	nodeId: string;
	/** Package id reference should match id in pkg array and take the format name@version. */
	pkgId: string;
	/** An array of package ids this package depends on. */
	deps?: Array<SnykV1GraphDependencyInput>;
};

export type SnykV1OrderInput = 'asc' | 'desc';

/** Will only be returned if `API_KEY` has read access to ignore settings. */
export type SnykV1OrgIgnoreSettingsInput = {
	/** Whether pending ignores can be auto-approved. */
	autoApproveIgnores?: boolean;
	/** Whether a reason is required for creating ignores. */
	reasonRequired?: boolean;
	/** Whether ignores from the Snyk CLI or a `.snyk` file are disregarded, so only ignores created in the Snyk Web UI or API apply. */
	disregardFilesystemIgnores?: boolean;
	/** Whether Ignore Approval Workflow is enabled. */
	approvalWorkflowEnabled?: boolean;
};

export type SnykV1PackageInput = {
	/** Unique package identifier, should take the format name@version. */
	id: string;
	info: SnykV1PackageInfoInput;
};

export type SnykV1PackageInfoInput = {
	/** Package name. */
	name: string;
	/** Package version. */
	version: string;
};

export type SnykV1PackageLockJsonFileInput = {
	/** The contents of the file, encoded according to the `encoding` field. */
	contents?: string;
};

export type SnykV1PkgManagerInput = {
	/** Package manager name. */
	name: string;
	/** A list of package repositories (i.e. maven-central, or npm) that defaults to the canonical package registry for the given package manager. */
	repositories?: Array<SnykV1RepositoryInput>;
};

/** The priority to filter the issues by (Non-IaC projects only) */
export type SnykV1Priority1Input = {
	score?: SnykV1ScoreInput;
};

export type SnykV1PriorityScoreInput = {
	min?: number;
	max?: number;
};

export type SnykV1QuayCrCredentialsInput = {
	username: string;
	password: string;
	/** e.g.: `quay.io`, `your.quay.host` */
	registryBase: string;
};

/** The classification of the ignore. */
export type SnykV1ReasonTypeInput =
	| 'not-vulnerable'
	| 'wont-fix'
	| 'temporary-ignore';

export type SnykV1RepositoryInput = {
	/** deb, apk and rpm package managers should use an alias to indicate the target Operating System, for example 'debian:10'. */
	alias?: string;
};

/** Can only be updated if `API_KEY` has edit access to request access settings. */
export type SnykV1RequestAccessInput = {
	/** Choose whether a user may request access to Snyk orgs in this group that they are not a member of. */
	enabled: boolean;
};

/** Will only be returned if `API_KEY` has read access to request access settings. */
export type SnykV1RequestAccess1Input = {
	/** Whether requesting access to the organization is enabled. */
	enabled: boolean;
};

export type SnykV1SBTFileInput = {
	/** The contents of the file, encoded according to the `encoding` field. */
	contents: string;
};

/** Include issues where the priority score is between min and max */
export type SnykV1ScoreInput = {
	min?: number;
	max?: number;
};

export type SnykV1SimplenotificationsettingrequestInput = {
	/** Whether notifications should be sent */
	enabled: boolean;
};

export type SnykV1SortByInput =
	| 'projects'
	| 'dependency'
	| 'severity'
	| 'dependenciesWithIssues';

export type SnykV1SortBy1Input =
	| 'license'
	| 'dependencies'
	| 'projects'
	| 'severity';

export type SnykV1SortBy2Input =
	| 'severity'
	| 'issueTitle'
	| 'projectName'
	| 'isFixed'
	| 'isPatched'
	| 'isIgnored'
	| 'introducedDate'
	| 'isUpgradable'
	| 'isPatchable'
	| 'priorityScore';

/** the `vendor.json` file, encoded according the the "encoding" field. */
export type SnykV1TargetInput = {
	contents?: string;
};

/** the `Gopkg.toml` file, encoded according the the "encoding" field. */
export type SnykV1Target1Input = {
	contents?: string;
};

/** the `package.json` file, encoded according the the "encoding" field. */
export type SnykV1Target2Input = {
	/** the contents of `package.json` as a string. */
	contents: string;
};

/** the `Gemfile.lock` file, encoded according the the "encoding" field. */
export type SnykV1Target4Input = {
	/** the contents of `Gemfile.lock` as a string. */
	contents: string;
};

/** the `requirements.txt` file, encoded according the the "encoding" field. */
export type SnykV1Target5Input = {
	/** the contents of `requirements.txt` as a string, encoded according to `encoding` above. */
	contents: string;
};

/** the `composer.json` file, encoded according the the "encoding" field. */
export type SnykV1Target6Input = {
	contents?: string;
};

export type SnykV1YarnLockFileInput = {
	contents?: string;
};

/** The versioning scheme used by images in the repository. A versioning schema is a system for identifying and organizing different versions of a project. It is used to track changes and updates to the project over time, and to help users identify which version they are using. A versioning schema… */
export type SnykVersioningSchemaInput =
	| SnykVersioningSchemaSemverTypeInput
	| SnykVersioningSchemaCustomTypeInput
	| SnykVersioningSchemaSingleSelectionTypeInput;

/** The Custom Schema type is a way for Snyk to understand your company’s container image tag versioning scheme, enabling Snyk to give more accurate base image upgrade recommendations. This schema type is essentially a regular expression that groups the different parts of an image’s tag into… */
export type SnykVersioningSchemaCustomTypeInput = {
	/** The regular expression used to describe the format of tags. Keep in mind that backslashes in the expression need to be escaped due to being encompassed in a JSON string. */
	expression: string;
	/** A customizable string that can be set for a custom versioning schema to describe its meaning. This label has no function. */
	label?: string;
	type: 'custom';
};

export type SnykVersioningSchemaSemverTypeInput = {
	type: 'semver';
};

/** The Single Selection Versioning Schema allows manual setting of which image should be given as a recommendation. Only one image can be set as the current recommendation. If no images are set as the current selection, no recommendation will be given. It is recommended to use this versioning… */
export type SnykVersioningSchemaSingleSelectionTypeInput = {
	/** Whether this image should be the recommendation. Only one image can be selected at a given time. Setting this as true will remove previous selection. */
	is_selected: boolean;
	type: 'single-selection';
};

export type SnykWorkloadAttributesInput = {
	required: {
		workload_internal_uri: string;
		workload_type_id: string;
	};
	type: 'workload';
	validations?: Array<Record<string, SnykJsonValue>>;
};

/** User-defined name of the collection */
export type SnykNameInput = string;

export type SnykAccessRequest = {
	attributes?: SnykAccessRequestAttributes | null;
	/** The Snyk ID of the access request. */
	id?: string | null;
	type?: SnykTypes | null;
};

export type SnykAccessRequestAttributes = {
	status?: string | null;
};

/** The access token time to live for your app, in seconds. It only affects the newly generated access tokens, existing access token will continue to have their previous time to live as expiration. */
export type SnykAccessTokenTtlSeconds = number;

/** The AI-Bom document */
export type SnykAiBomAttributes = Record<string, SnykJsonValue>;

export type SnykAppData = {
	attributes?: SnykAppResourceAttributes | null;
	id?: SnykId | null;
	type?: SnykType | null;
};

export type SnykAppDataWithSecret = {
	attributes?: SnykAppResourceAttributesWithSecret | null;
	id?: SnykId | null;
	type?: SnykType | null;
};

export type SnykAppInstallData = {
	attributes?: {
		client_id?: SnykClientId | null;
		installed_at?: SnykInstalledAt | null;
	} | null;
	id?: SnykUuid | null;
	links?: SnykLinks | null;
	relationships?: {
		app?: {
			data?: SnykPublicAppData | null;
		} | null;
	} | null;
	type?: SnykType | null;
};

export type SnykAppInstallDataWithSecret = {
	attributes?: {
		client_id?: SnykClientId | null;
		client_secret?: SnykClientSecret20240523 | null;
		installed_at?: SnykInstalledAt | null;
	} | null;
	id?: SnykUuid | null;
	links?: SnykLinks | null;
	relationships?: {
		app?: {
			data?: SnykPublicAppData | null;
		} | null;
	} | null;
	type?: SnykType | null;
};

export type SnykAppInstallWithClient = {
	attributes?: {
		client_id?: string | null;
		client_secret?: string | null;
	} | null;
	id?: SnykUuid | null;
	links?: SnykLinks | null;
	relationships?: {
		app?: {
			data?: {
				id?: SnykUuid | null;
				type?: SnykType | null;
			} | null;
		} | null;
	} | null;
	type?: SnykType | null;
};

export type SnykAppInstance = {
	/** ID of the default org for the service account. */
	default_org_context?: string | null;
	/** The name of the service account. */
	name?: string | null;
};

/** New name of the app to display to users during authorization flow. */
export type SnykAppName = string;

export type SnykAppPostResponse = {
	data?: SnykAppDataWithSecret | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykSelfLink | null;
};

export type SnykAppResourceAttributes = {
	access_token_ttl_seconds?: SnykAccessTokenTtlSeconds | null;
	client_id?: SnykClientId0 | null;
	context?: SnykContext0 | null;
	grant_type?: SnykGrantType | null;
	is_confidential?: SnykIsConfidential | null;
	is_public?: SnykIsPublic | null;
	name?: SnykAppName | null;
	org_public_id?: SnykUuid | null;
	redirect_uris?: SnykRedirectUris | null;
	scopes?: SnykScopes | null;
};

export type SnykAppResourceAttributesWithSecret = {
	access_token_ttl_seconds?: SnykAccessTokenTtlSeconds | null;
	client_id?: SnykClientId0 | null;
	client_secret?: SnykClientSecret | null;
	context?: SnykContext0 | null;
	grant_type?: SnykGrantType | null;
	is_confidential?: SnykIsConfidential | null;
	is_public?: SnykIsPublic | null;
	name?: SnykAppName | null;
	org_public_id?: SnykUuid | null;
	redirect_uris?: SnykRedirectUris | null;
	scopes?: SnykScopes | null;
};

export type SnykAppliedIntegrationRelationship = {
	data?: {
		/** Associated item id */
		id?: string | null;
		/** Associated org id */
		org_id?: string | null;
		/** Associated item type */
		type?: string | null;
	} | null;
};

export type SnykAppliedIntegrationsRelationships = {
	applied_integrations?: Array<SnykAppliedIntegrationRelationship> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

/** CPU architecture for container images (Go GOARCH conventions) */
export type SnykArchitecture = string;

export type SnykAssetAttributes = {
	/** asset metadata from App Context integrations */
	app_context?: Record<string, SnykJsonValue> | null;
	/** Indicates if the asset is archived */
	archived?: boolean | null;
	/** Base image of the container image */
	base_image?: string | null;
	/** URL to browse the asset */
	browse_url?: string | null;
	class?: SnykAssetClassAttributes | null;
	coverage_controls?: Array<SnykCoverageControlAttributes> | null;
	/** Creation timestamp */
	created_at?: string | null;
	/** Default branch name of the repository */
	default_branch_name?: string | null;
	/** List of developers associated with the asset */
	developers?: Array<SnykDeveloperAttributes> | null;
	/** File path of the asset */
	file_path?: string | null;
	/** Identifier of the asset in the source (SCM) system it was discovered from */
	id_from_source?: string | null;
	/** List of digests for the container image */
	image_digests?: Array<string> | null;
	/** ID of the container image */
	image_id?: string | null;
	/** List of registries containing the container image */
	image_registries?: Array<string> | null;
	/** List of repositories containing the container image */
	image_repositories?: Array<string> | null;
	/** List of tags for the container image */
	image_tags?: Array<string> | null;
	/** Unstructured, simple text strings that can be applied to an asset */
	labels?: Array<string> | null;
	/** Languages used in the asset with usage counts */
	languages?: Record<string, number> | null;
	/** Name of the asset of the file path */
	name?: string | null;
	/** List of reasons for removal */
	removed_reasons?: Array<{
		/** Reason for removal: - repo-archived - The asset was archived on the SCM. - repo-deleted - The asset was deleted on the SCM. - org-level-inactive - The Org-Level integration/profile is inactive. - snyk-project-deleted - The associated Snyk Project was deleted and Snyk was the only source. -… */
		reason?: string | null;
		removed_at?: string | null;
	}> | null;
	/** Indicating the activity level of the repository */
	repository_freshness?: string | null;
	/** URL to the asset's repository */
	repository_url?: string | null;
	/** Runtime context that indicates increased asset risk */
	risk_factors?: Array<string> | null;
	/** List of source identifiers for the asset */
	sources?: Array<string> | null;
	/** Explicitly defined, key:value pairs that are associated with an asset */
	tags?: Record<string, string> | null;
	/** Last update timestamp */
	updated_at?: string | null;
};

/** Asset-level fields shared across all asset types. */
export type SnykAssetBaseAttributes = {
	/** Identifier of the abstract asset this asset is a concrete variant of. For a branch-specific repository asset, this is the branchless repository asset. Omitted when the asset has none. */
	abstract_id?: string | null;
	/** Alternate identifiers for this asset, distinct from its natural key. For incubating assets, values omit the implicit subtype namespace. Values are returned in lexicographic order. Omitted when the asset has none. */
	aliases?: Array<string> | null;
	class?: SnykClassResponse | null;
	/** When the asset was created */
	created_at?: string | null;
	/** The groups the asset is discovered in, one entry per group and discovery source type, sorted by group_id then source_type. A tenant-scoped read lists every source type in every group, and a group-scoped read every source type in the requested group. An org-scoped read lists only the org's group,… */
	discovery_scopes?: Array<SnykDiscoveryScope> | null;
	issues?: SnykIssueCounts | null;
	/** Labels associated with the asset */
	labels?: Array<string> | null;
	last_scan?: string | null;
	/** When the asset was last seen (i.e., confirmed to exist) via any discovery source. Updated on every upsert operation. */
	last_seen_at?: string | null;
	/** Human-readable asset name. */
	name?: string | null;
	/** Every org the asset belongs to within the requested scope, sourced from the asset scope summary: a tenant-scoped read lists all orgs in the tenant, a group-scoped read only those under the group, and an org-scoped read only the requested org. Only populated for scan-backed asset types (container… */
	org_ids?: Array<string> | null;
	/** The asset's source-defined timestamp — when the underlying artifact was created at its origin (e.g. a container image's build time or an SBOM's generation time). Distinct from created_at, which is when the asset record was created in Snyk. Null when unknown. */
	origin_timestamp?: string | null;
	/** Labels set by the policy engine */
	policy_labels?: Array<string> | null;
	/** Risk score for the asset */
	risk_score?: number | null;
	/** Scan engines applied to the asset */
	scan_engines?: Array<SnykScanEngine> | null;
	/** Key-value tags for the asset */
	tags?: Record<string, string> | null;
	/** Teams associated with the asset */
	teams?: Array<string> | null;
	/** Test surfaces for the asset */
	test_surfaces?: Array<string> | null;
	/** When the asset was last updated */
	updated_at?: string | null;
};

/** Mandated, hierarchical attribute that provides a standardized measure of an asset's importance to the business. It can be a number from 1-4 or a display name (e.g "A", "B", "C" or "D"). The locked status is a boolean flag that, when true, prevents automated policy-driven actions from overriding… */
export type SnykAssetClassAttributes = {
	/** class name of the asset */
	display_name?: string | null;
	/** Whether the asset class is locked */
	locked?: boolean | null;
	/** Rank associated with the asset class */
	rank?: number | null;
};

/** JSON:API resource identifier for an asset. Attributes are omitted. */
export type SnykAssetIdentifier = {
	/** The unique identifier of the asset */
	id?: string | null;
	/** The JSON:API resource type */
	type?: string | null;
};

export type SnykAssetIdentifierDocument = {
	data?: SnykAssetIdentifier | null;
	links?: {
		/** Link to the current document */
		self?: string | null;
	} | null;
};

export type SnykAssetListResponse = {
	/** Polymorphic array of asset objects of different types */
	data?: Array<SnykPolymorphicAssetData> | null;
	links?: SnykPaginationLinks | null;
	/** Metadata about the response */
	meta?: {
		/** Total number of assets matching the query */
		count?: number | null;
	} | null;
};

export type SnykAssetProjectAttributes = {
	issues_counts?: {
		critical?: number | null;
		high?: number | null;
		low?: number | null;
		medium?: number | null;
	} | null;
	last_scan?: string | null;
	name?: string | null;
	organization_id?: string | null;
	organization_name?: string | null;
	project_type?: string | null;
	target_file?: string | null;
	target_id?: string | null;
	target_reference?: string | null;
	test_surface?: string | null;
	url?: string | null;
};

/** asset project resource object */
export type SnykAssetProjectResponseData = {
	attributes?: SnykAssetProjectAttributes | null;
	id?: string | null;
	type?: string | null;
};

export type SnykAssetRelationships = {
	assets?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
	/** Snyk Organizations with Projects that map to this asset */
	organizations?: {
		data?: Array<{
			attributes?: {
				name?: string | null;
			} | null;
			id?: string | null;
			type?: string | null;
		}> | null;
	} | null;
	projects?: {
		links?: {
			related?: string | null;
		} | null;
	} | null;
};

/** asset resource object */
export type SnykAssetResponseData = {
	attributes?: SnykAssetAttributes | null;
	id?: string | null;
	relationships?: SnykAssetRelationships | null;
	removed?: boolean | null;
	type?: string | null;
};

/** The JSON:API resource type of the asset */
export type SnykAssetType = string;

export type SnykAssignmentRelationships = {
	rule_extension?: SnykAssignmentRuleExtension | null;
	scope?: SnykAssignmentScope | null;
};

export type SnykAssignmentResponse = {
	attributes?: SnykAssignmentResponseAttributes | null;
	/** The unique identifier of the assignment. */
	id?: string | null;
	relationships?: SnykAssignmentRelationships | null;
	type?: SnykAssignmentType | null;
};

export type SnykAssignmentResponseAttributes = {
	/** The timestamp when the assignment was created. */
	created_at?: string | null;
	/** The ID of the user who created the assignment. */
	created_by?: string | null;
};

export type SnykAssignmentRuleExtension = {
	data?: SnykAssignmentRuleExtensionData | null;
};

export type SnykAssignmentRuleExtensionData = {
	id?: SnykSastRuleExtensionId | null;
	type?: SnykAssignmentSastRuleExtensionRequestType | null;
};

/** The type identifier of the relationship in the assignment request items. */
export type SnykAssignmentSastRuleExtensionRequestType = string;

export type SnykAssignmentScope = {
	data?: SnykAssignmentScopeData | null;
};

export type SnykAssignmentScopeData = {
	id?: SnykAssignmentScopeId | null;
	type?: SnykAssignmentScopeType | null;
};

/** The ID of the scope the rule extension is assigned to */
export type SnykAssignmentScopeId = string;

/** The type of the scope the rule extension is assigned to */
export type SnykAssignmentScopeType = string;

/** The type identifier for the "assignments" resource. */
export type SnykAssignmentType = string;

export type SnykAssignmentsResponseBody = {
	data?: SnykAssignmentsResponseData | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykLinks | null;
};

/** Array of assignments for the requested group. */
export type SnykAssignmentsResponseData = Array<SnykAssignmentResponse>;

export type SnykAuditLogSearch = {
	items?: Array<{
		content?: Record<string, SnykJsonValue> | null;
		created?: string | null;
		event?: string | null;
		group_id?: string | null;
		org_id?: string | null;
		project_id?: string | null;
	}> | null;
	type?: string | null;
};

/** Automatically create pull requests on recurring tests for dependencies as upgrades become available. If not specified, settings will be inherited from the Organization's integration. */
export type SnykAutoDependencyUpgradeSettings20240531 = {
	/** Dependencies which should NOT be included in an automatic upgrade operation. */
	ignored_dependencies?: Array<string> | null;
	/** Automatically raise pull requests to update out-of-date dependencies. */
	is_enabled?: boolean | null;
	/** Apply the auto dependency integration settings of the Organization to this project. */
	is_inherited?: boolean | null;
	/** Include major version in dependency upgrade recommendation. */
	is_major_upgrade_enabled?: boolean | null;
	/** Limit of dependency upgrade PRs which can be opened simultaneously. When the limit is reached, no new upgrade PRs are created. If specified, must be between 1 and 10. */
	limit?: number | null;
	/** Minimum dependency maturity period in days. If specified, must be between 1 and 365. */
	minimum_age?: number | null;
};

/** Automatically raise pull requests on recurring tests to fix new and existing vulnerabilities. If not specified, settings will be inherited from the Organization's integration. */
export type SnykAutoRemediationPRsSettings20240531 = {
	/** Automatically create pull requests on scheduled tests for known (backlog) vulnerabilities. */
	is_backlog_prs_enabled?: boolean | null;
	/** Automatically create pull requests on scheduled tests for new vulnerabilities. */
	is_fresh_prs_enabled?: boolean | null;
	/** Include vulnerability patches in automatic pull requests. */
	is_patch_remediation_enabled?: boolean | null;
};

/** Base image upgrade recommendation data from container scanning */
export type SnykBaseImageRemediation = {
	base_image?: SnykImageInfo | null;
	/** The name of the current base image */
	base_image_name?: string | null;
	/** Whether the current base image is outdated */
	base_image_outdated?: boolean | null;
	/** Remediation code identifying the type of recommendation */
	code?: string | null;
	/** Alert message about the base image distribution */
	distro_alert?: string | null;
	proposed_base_images?: SnykProposedBaseImages | null;
};

/** Common attributes shared between package and package version resources */
export type SnykBasePackageAttributes = {
	/** Package description from the registry (max 255 characters) */
	description?: string | null;
	/** The package ecosystem */
	ecosystem?: string | null;
	/** Searchable terms defined by the package maintainer in the registry (e.g., in package.json for npm). Used for package discovery (max 20 keywords). */
	keywords?: Array<string> | null;
	/** Primary programming language of the package */
	language?: string | null;
	owner_details?: SnykOwnerDetails | null;
	package_health?: SnykPackageHealth | null;
	/** Package identifier in PURL format */
	package_id?: string | null;
	/** Name of the package */
	package_name?: string | null;
};

export type SnykBrokerConnectionIntegrationWithContextResource = {
	id?: string | null;
	relationships?: SnykIntegrationRelationships | null;
	type?: string | null;
};

export type SnykBrokerConnectionSummaryResponseResource = {
	attributes?: SnykConnectionSummaryAttributes | null;
	id?: string | null;
	type?: string | null;
};

export type SnykBrokerContextAttributes = {
	context?: Record<string, string> | null;
};

export type SnykBrokerContextResource = {
	attributes?: SnykBrokerContextAttributes | null;
	id?: string | null;
	relationships?:
		| (SnykConnectionRelationships0 & SnykAppliedIntegrationsRelationships)
		| null;
	type?: string | null;
};

export type SnykBrokerDeploymentAttributes = {
	/** Org Id in which the Broker App is installed */
	broker_app_installed_in_org_id?: string | null;
	/** Deployment creation time in UTC */
	created_at?: string | null;
	/** Associated Install ID */
	install_id?: string | null;
	/** Metadata information such user/org id or metrics */
	metadata?: Record<string, SnykJsonValue> | null;
	/** Deployment last update time in UTC */
	updated_at?: string | null;
};

export type SnykBrokerDeploymentResource = {
	attributes?: SnykBrokerDeploymentAttributes | null;
	id?: string | null;
	type?: string | null;
};

export type SnykBrokerIntegration = {
	/** When this integration was created */
	created_at?: string | null;
	/** The unique identifier for the ecosystem integration */
	id?: string | null;
	/** The type of integration (e.g., 'artifactory', 'nexus-private-repo') */
	integration_type?: string | null;
	/** Array of URLs associated with this integration. Set this field to undefined, an empty array, or omit it to delete the integration. */
	urls?: Array<string> | null;
};

export type SnykBrokerSettings = {
	integrations?: Array<SnykBrokerIntegration> | null;
};

export type SnykBulkDeletedProject = {
	/** Project ID. */
	id?: string | null;
	/** Project name. */
	name?: string | null;
};

export type SnykBulkFailedProject = {
	/** Project ID. */
	id?: string | null;
	/** Project name. */
	name?: string | null;
	/** Why the project was not deleted. - `exclusion_limit_reached`: the target already holds the maximum number of exclusions, so no more can be added. - `exclusion_failed`: the exclusion could not be recorded, for example because the project has no single path to exclude. - `delete_failed`: the… */
	reason?: string | null;
};

export type SnykBulkMigrationCreateResponse = {
	data?: {
		attributes?: {
			status?: string | null;
		} | null;
		id?: string | null;
		type?: string | null;
	} | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykCVSSSource = {
	level?: string | null;
	/** The time this CVSS data was last updated */
	modification_time?: string | null;
	score?: number | null;
	source?: string | null;
	vector?: string | null;
	version?: string | null;
};

/** Metadata about checksum validation when a checksum qualifier is provided in the PURL */
export type SnykChecksumValidationMeta = {
	/** Human-readable explanation of the validation result */
	description?: string | null;
	details?: {
		/** Whether the checksum matched (null if no checksum validation was requested) */
		checksum?: boolean | null;
		/** Whether the package name and version were found */
		name_version?: boolean | null;
	} | null;
	input?: {
		/** The checksum value provided (null if none) */
		checksum?: string | null;
		/** The original PURL provided */
		purl?: string | null;
	} | null;
	/** The package in Snyk's database that this match resolved to, in its stored casing. For a full match this is the package matched by name and version (null when the full match comes from Commercial OSS vendor fix data). For a partial match where only the checksum was found, this is the package that… */
	matched?: {
		/** The matched package as a purl (`pkg:maven/<group>/<artifact>@<version>`) in stored casing, without qualifiers, or null when no package was matched */
		purl?: string | null;
	} | null;
	/** The type of match found: - `full`: Both package ID and checksum match - `partial`: Only one of package ID or checksum matches - `none`: Neither package ID nor checksum found */
	type?: string | null;
};

export type SnykClass = {
	id?: string | null;
	source?: string | null;
	type?: SnykClassTypeDef | null;
	/** An optional URL for this class. */
	url?: string | null;
};

/** Asset classification in response */
export type SnykClassResponse = {
	display_name?: string | null;
	locked?: boolean | null;
	rank?: number | null;
};

export type SnykClassTypeDef = string;

/** The OAuth2 client id for the app installation. Only provided for installations of non-interactive Snyk Apps. */
export type SnykClientId = string;

/** The oauth2 client id for the app. */
export type SnykClientId0 = string;

/** The oauth2 client secret for the app. This is the only time this secret will be returned, store it securely and don’t lose it. */
export type SnykClientSecret = string;

/** The OAuth2 client secret for the app. This is the only time this secret will be returned, store it securely and don’t lose it. Only provided for installations of non-interactive Snyk Apps. */
export type SnykClientSecret20240523 = string;

export type SnykCollectionAttributes = {
	is_generated?: boolean | null;
	/** User-defined name of the collection */
	name?: string | null;
};

export type SnykCollectionMeta = {
	/** The sum of critical severity issues of the collection's projects */
	issues_critical_count?: number | null;
	/** The sum of high severity issues of the collection's projects */
	issues_high_count?: number | null;
	/** The sum of low severity issues of the collection's projects */
	issues_low_count?: number | null;
	/** The sum of medium severity issues of the collection's projects */
	issues_medium_count?: number | null;
	/** The amount of projects belonging to this collection */
	projects_count?: number | null;
};

export type SnykCollectionRelationships = {
	created_by_user?: {
		data?: {
			/** ID of the user that created the collection. Null for auto-collections. */
			id?: string | null;
			type?: string | null;
		} | null;
	} | null;
	org?: {
		data?: {
			/** ID of the org that this collection belongs to */
			id?: string | null;
			type?: string | null;
		} | null;
	} | null;
};

export type SnykCollectionResponse = {
	attributes?: SnykCollectionAttributes | null;
	id?: string | null;
	meta?: SnykCollectionMeta | null;
	relationships?: SnykCollectionRelationships | null;
	type?: SnykTypes | null;
};

export type SnykCommonIssueModelVThree = {
	attributes?: {
		coordinates?: Array<SnykCoordinate> | null;
		created_at?: string | null;
		/** A description of the issue in Markdown format */
		description?: string | null;
		/** The type from enumeration of the issue’s severity level. This is usually set from the issue’s producer, but can be overridden by policies. */
		effective_severity_level?: string | null;
		problems?: Array<SnykProblem3> | null;
		/** An array of dictionaries containing all known data related to the vulnerability */
		severities?: Array<SnykSeverity3> | null;
		slots?: SnykSlots | null;
		/** A human-readable title for this issue. */
		title?: string | null;
		/** The issue type */
		type?: string | null;
		/** When the vulnerability information was last modified. */
		updated_at?: string | null;
	} | null;
	/** The Snyk ID of the vulnerability. */
	id?: string | null;
	/** The type of the REST resource. Always ‘issue’. */
	type?: string | null;
};

/** Community health signals for the package */
export type SnykCommunityDetails = {
	/** Human-readable explanation of the community rating */
	description?: string | null;
	/** Whether the repository has a CODE_OF_CONDUCT file */
	has_code_of_conduct_file?: boolean | null;
	/** Whether the repository has a CONTRIBUTING file */
	has_contributing_file?: boolean | null;
	/** Whether the repository has a FUNDING file */
	has_funding_file?: boolean | null;
	/** Whether the repository has a README file */
	has_readme_file?: boolean | null;
	/** Overall community health level, reflecting how active and engaged the package's community appears to be */
	rating?: string | null;
	/** Number of GitHub stars (>= 0) */
	stargazers_count?: number | null;
};

/** A component in software, such as a library or package dependency */
export type SnykComponent = {
	/** Number of components in the SBOM */
	count?: number | null;
	/** See https://spdx.github.io/spdx-spec/v3.0.1/annexes/spdx-license-expressions/ */
	declared_license_expression?: string | null;
	/** Free form text description of this component */
	description?: string | null;
	/** Human readable license strings */
	licenses?: Array<string> | null;
	/** The name of the component */
	name?: string | null;
	/** Package URL */
	purl?: string | null;
	supplier?: SnykParty | null;
	/** The type of this component */
	type?: string | null;
	/** Relevant VCS for this component */
	vcs_references?: Array<SnykVcsReference> | null;
	/** The version of the component, e.x. 0.2.0 */
	version?: string | null;
};

export type SnykComposerSettings = {
	include_dev_dependencies?: boolean | null;
};

export type SnykConnectionRelationship = {
	data?: {
		/** Associated item id */
		id?: string | null;
		/** Associated item type */
		type?: string | null;
	} | null;
};

export type SnykConnectionRelationships = {
	broker_connections?: Array<SnykConnectionRelationship> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykConnectionRelationships0 = {
	broker_connections?: Array<SnykConnectionRelationship> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykConnectionSummaryAttributes = {
	/** Connection type */
	connection_type?: string | null;
	/** Broker Context */
	context?: string | null;
	/** Associated Deployment ID */
	deployment_id?: string | null;
	/** Associated name */
	name?: string | null;
};

export type SnykContainerBuildArgs = {
	platform?: string | null;
};

export type SnykContainerImageAttributesResponse = SnykAssetBaseAttributes & {
	architecture?: SnykArchitecture | null;
	/** Author of the image */
	author?: string | null;
	/** When the image was built */
	built_at?: string | null;
	config?: SnykImageConfig | null;
	/** Image config digest */
	config_digest?: string | null;
	/** Distribution digests (manifest/index pairs) */
	distribution_digests?: Array<SnykDistributionDigest> | null;
	/** Image build history */
	history?: Array<SnykHistory> | null;
	/** Distinct image tags across all discovery sources */
	image_tags?: Array<string> | null;
	/** Inferred base images */
	inferred_base_images?: Array<string> | null;
	os?: SnykOperatingSystem | null;
	/** OS features */
	os_features?: Array<string> | null;
	/** Human-readable operating system name */
	os_pretty_name?: string | null;
	/** Operating system version */
	os_version?: string | null;
	/** Provenance attestations describing how the image was built */
	provenance_attestations?: Array<SnykProvenanceAttestation> | null;
	/** Container registry hostname */
	registry?: string | null;
	/** Repository path, e.g. "library/nginx" */
	repository?: string | null;
	root_fs?: SnykRootFs | null;
	/** Size of the image in bytes */
	size_bytes?: number | null;
	/** Total count of distinct image tags across all discovery sources */
	total_image_tags?: number | null;
	/** Variant of the CPU architecture */
	variant?: string | null;
};

export type SnykContainerRegistryImportPolicyAttributes = {
	policy?: SnykContainerRegistryPolicy | null;
};

/** A policy */
export type SnykContainerRegistryPolicy = {
	/** Delete images no longer matching the policy. False by default. */
	delete_images?: boolean | null;
	import_policy?: SnykPolicyComponent | null;
	name?: string | null;
	/** The frequency of the import policy in hours. */
	schedule_frequency_hours?: number | null;
};

/** Allow installing the app to a org/group or to a user, default tenant. */
export type SnykContext = string;

/** Allow installing the app to at org/group level or user level. Defaults to tenant. */
export type SnykContext0 = string;

export type SnykCoordinate = {
	remedies?: Array<SnykRemedy3> | null;
	/** The affected versions of this vulnerability. */
	representations?: Array<
		SnykResourcePathRepresentation | SnykPackageRepresentation
	> | null;
};

/** Coverage contains information on the extent of the scan. */
export type SnykCoverage = {
	/** The file extension this coverage fact describes, including leading ".". */
	extension?: string | null;
	/** Number of files of this extension seen by the scanner for the component. */
	file_count?: number | null;
	/** Whether files of this extension are supported by the scanner. */
	is_supported?: boolean | null;
	/** The granular support and analysis outcome for files of this extension. */
	support_level?: string | null;
};

export type SnykCoverageControlAttributes = {
	/** Category of the control */
	category?: string | null;
	/** indicates if there is a coverage gap */
	gap?: boolean | null;
	issues_count?: SnykIssuesCountAttributes | null;
	/** Last scan date for this control */
	last_scan?: string | null;
	/** Name of the control */
	name?: string | null;
};

export type SnykCreateAiBomResponseBody = {
	data?: SnykJobData | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

/** The time at which the resource was created. */
export type SnykCreatedAt = string;

export type SnykCustomBaseImageAttributes = {
	/** Whether this image should be recommended as a base image upgrade. If set to true, this image could be shown as a base image upgrade to other projects. If set to false this image will never be recommended as an upgrade. */
	include_in_recommendations?: boolean | null;
	/** The ID of the container project that the custom base image is based off of. The attributes of this custom base image are taken from the latest snapshot at the time of creation. This means that no changes should be made to the original project after the creation of the custom base image, as new… */
	project_id?: string | null;
	versioning_schema?: SnykVersioningSchema | null;
};

export type SnykCustomBaseImageCollectionResponse = {
	data?: Array<{
		attributes?: SnykCustomBaseImageSnapshot | null;
		id?: string | null;
		type?: string | null;
	}> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykCustomBaseImageResource = {
	attributes?: SnykCustomBaseImageAttributes | null;
	id?: string | null;
	type?: string | null;
};

export type SnykCustomBaseImageResponse = {
	data?: SnykCustomBaseImageResource | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykSelfLink | null;
};

export type SnykCustomBaseImageSnapshot = {
	group_id?: string | null;
	include_in_recommendations?: boolean | null;
	org_id?: string | null;
	project_id?: string | null;
	repository?: string | null;
	tag?: string | null;
};

/** A Fact containing the count of dependencies scanned during the Test. */
export type SnykDependencyCountFact = {
	total_dependency_count?: number | null;
	type?: string | null;
};

/** Dependency path to a software component within an SBOM dependency graph. Finding types: SCA */
export type SnykDependencyPathEvidence = {
	/** Series of component identifiers starting from the top-level component tested, and ending in the vulnerable software component. The identifiers are domain-specific and determined by the test subject. */
	path?: Array<SnykPackage> | null;
	source?: string | null;
};

export type SnykDeployedRiskFactor = {
	included_in_score?: boolean | null;
	links?: SnykRiskFactorLinks | null;
	name?: string | null;
	updated_at?: string | null;
	value?: boolean | null;
};

export type SnykDeploymentCredentialAttributes = {
	/** Optional comment information */
	comment?: string | null;
	/** Associated Deployment ID */
	deployment_id?: string | null;
	environment_variable_name?: string | null;
	/** Associated connection type */
	type?: string | null;
};

export type SnykDeploymentCredentialResource = {
	attributes?: SnykDeploymentCredentialAttributes | null;
	id?: string | null;
	relationships?: SnykConnectionRelationships | null;
	type?: string | null;
};

export type SnykDeveloperAttributes = {
	/** The SCM integration that was discovered by the developer */
	discovered_by?: string | null;
	/** Email address of the developer */
	email?: string | null;
	/** URL of the developer's profile */
	url?: string | null;
	/** Username of the developer */
	username?: string | null;
};

/** Fix suggestions in the unified diff format that introduce code changes to remediate the vulnerability. */
export type SnykDiff = {
	format?: string | null;
	/** Alternative suggestions - choose one to fix the vulnerability. The 'rank' field signals the relative confidence in each one. */
	suggestions?: Array<SnykDiffSuggestion> | null;
};

/** A suggestion in unified diff format representing the code changes to fix the vulnerability. */
export type SnykDiffSuggestion = {
	/** Unified diff that contains changes for one or multiple files. It already contains file path, but this can be extracted as a separate field if needed. */
	diff?: string | null;
	/** The fix suggestion identifier from an external source. */
	external_id?: string | null;
	rank?: number | null;
};

/** Breakdown of direct vulnerabilities by Snyk severity level */
export type SnykDirectVulnerabilitiesCounts = {
	/** Number of critical severity vulnerabilities (>= 0) */
	critical?: number | null;
	/** Number of high severity vulnerabilities (>= 0) */
	high?: number | null;
	/** Number of low severity vulnerabilities (>= 0) */
	low?: number | null;
	/** Number of medium severity vulnerabilities (>= 0) */
	medium?: number | null;
};

/** A group an asset is discovered in, through one type of discovery source. */
export type SnykDiscoveryScope = {
	group_id?: string | null;
	/** A discovery source type: project, target, api, or apprisk_integration. */
	source_type?: string | null;
};

/** Distribution digest information for a container image */
export type SnykDistributionDigest = {
	/** Index digest */
	index_digest?: string | null;
	/** Manifest digest */
	manifest_digest?: string | null;
};

/** Dockerfile metadata extracted from a BuildKit provenance attestation */
export type SnykDockerfileMetadata = {
	/** Base64-encoded contents of the Dockerfile */
	dockerfile_contents?: string | null;
	/** Name of the Dockerfile used for the build */
	dockerfile_name?: string | null;
};

/** Available formats findings can be converted into. */
export type SnykDocumentFormat = string;

export type SnykDotnetSettings = {
	nuget?: SnykNugetSettings | null;
};

/** Attributes for a dry run job creation response */
export type SnykDryRunJobCreationResponseAttributes = {
	/** The current status of the dry run job */
	status?: string | null;
};

/** Attributes for a dry run job response */
export type SnykDryRunJobResponseAttributes = {
	/** When the job completed processing (only present when status is completed or failed) */
	completed_at?: string | null;
	/** Error message if the job failed (only present when status is failed) */
	error_message?: string | null;
	policy?: SnykContainerRegistryPolicy | null;
	result?: SnykDryRunPolicyResult | null;
	/** When the job started processing (only present when status is running, completed, or failed) */
	started_at?: string | null;
	/** The current status of the dry run job */
	status?: string | null;
};

/** The results of a dry run policy execution */
export type SnykDryRunPolicyResult = {
	/** List of images grouped by repositories that would be deleted based on the policy rules (only populated when delete_images is enabled) */
	images_to_delete?: Array<SnykRepositoryGroup> | null;
	/** List of images grouped by repositories that would be imported based on the policy rules */
	images_to_import?: Array<SnykRepositoryGroup> | null;
	/** Total number of images that were evaluated during the policy test, including both matching and non-matching images */
	total_images_processed?: number | null;
};

/** Environment attributes */
export type SnykEnvironmentAttributes = {
	/** When the environment was created */
	created_at?: string | null;
	deleted_at?: string | null;
	kind?: SnykEnvironmentKind | null;
	name?: SnykEnvironmentName | null;
	options?: Record<string, SnykJsonValue> | null;
	properties?: Record<string, SnykJsonValue> | null;
	/** Increment for each change to an environment */
	revision?: number | null;
	/** When the environment was last updated */
	updated_at?: string | null;
};

/** Environment kind: aws */
export type SnykEnvironmentKind = string;

/** Environment name */
export type SnykEnvironmentName = string;

/** Environment relationships */
export type SnykEnvironmentRelationships = Record<string, SnykJsonValue>;

export type SnykEnvironmentType = string;

export type SnykError = {
	/** An application-specific error code, expressed as a string value. */
	code?: string | null;
	/** A human-readable explanation specific to this occurrence of the problem. */
	detail?: string | null;
	/** A unique identifier for this particular occurrence of the problem. */
	id?: string | null;
	/** A link that leads to further details about this particular occurrance of the problem. */
	links?: {
		about?:
			| (
					| string
					| {
							/** A string containing the link’s URL. */
							href?: string | null;
							/** Free-form object that may contain non-standard information. */
							meta?: Record<string, SnykJsonValue> | null;
					  }
			  )
			| null;
	} | null;
	meta?: Record<string, SnykJsonValue> | null;
	source?: {
		/** A string indicating which URI query parameter caused the error. */
		parameter?: string | null;
		/** A JSON Pointer [RFC6901] to the associated entity in the request document. */
		pointer?: string | null;
	} | null;
	/** The HTTP status code applicable to this problem, expressed as a string value. */
	status?: string | null;
	/** A short, human-readable summary of the problem that SHOULD NOT change from occurrence to occurrence of the problem, except for purposes of localization. */
	title?: string | null;
};

/** A link that leads to further details about this particular occurrance of the problem. */
export type SnykErrorLink = {
	about?:
		| (
				| string
				| {
						/** A string containing the link’s URL. */
						href?: string | null;
						/** Free-form object that may contain non-standard information. */
						meta?: Record<string, SnykJsonValue> | null;
				  }
		  )
		| null;
};

/** Supporting evidence for (rather than representative of) the finding in other security domains and systems, lacking a well-known identifier. More detailed attributes may also be included inline, especially when this information is not yet generally available in a well-known public APIs. Examples… */
export type SnykEvidence =
	| SnykDependencyPathEvidence
	| SnykExecutionFlowEvidence
	| SnykReachabilityEvidence
	| SnykOtherEvidence;

/** Indicate a program flow of execution as additional evidence for the finding. */
export type SnykExecutionFlowEvidence = {
	/** Sequence of locations within this flow of execution. For example, a sequence of locations connecting the "source" location where input data is obtained, to a "sink" location where it is used. */
	flow?: Array<SnykFileRegion> | null;
	source?: string | null;
};

/** Details about the exploits */
export type SnykExploitDetails = {
	/** List of maturity levels */
	maturity_levels?: Array<SnykMaturityLevel> | null;
	/** Sources for determining exploit maturity level, e.g., CISA, ExploitDB, Snyk. */
	sources?: Array<string> | null;
};

/** FileRegion models a location where vulnerable code is found. */
export type SnykFileRegion = {
	/** File path for the code snippet. */
	file_path?: string | null;
	/** Column on which the snippet starts. */
	from_column?: number | null;
	/** Line in the file where the code snippet starts. */
	from_line?: number | null;
	/** Column at which the code snippet ends. */
	to_column?: number | null;
	/** Line on which the code snippet ends. */
	to_line?: number | null;
};

export type SnykFilterFieldAttributes = {
	/** List of asset types this field applies to */
	asset_types?: Array<SnykAssetType> | null;
	/** The field name used in RSQL filters (e.g., "class", "registry") */
	name?: string | null;
	/** Data type of the field (string, boolean, datetime, array, object) */
	type?: string | null;
};

export type SnykFilterFieldData = {
	attributes?: SnykFilterFieldAttributes | null;
	/** UUID identifier for the filter field */
	id?: string | null;
	/** Relationships for this filter field (only present for fields supporting autocomplete) */
	relationships?: {
		values?: {
			links?: {
				/** Relative path to get autocomplete values for this filter field */
				related?: string | null;
			} | null;
		} | null;
	} | null;
	/** The JSON:API resource type */
	type?: string | null;
};

export type SnykFilterFieldsResponse = {
	/** List of available filter fields */
	data?: Array<SnykFilterFieldData> | null;
	/** Self-referencing link */
	links?: {
		/** Link to the current resource */
		self?: string | null;
	} | null;
};

export type SnykFilterValueAttributes = {
	/** For object-type filters (e.g., tags), the key name. Only present for object-type filter values. */
	key?: string | null;
	/** The filter value. For simple filters, this is the value itself. For object-type filters (e.g., tags), this is the value associated with the key. */
	value?: string | null;
};

export type SnykFilterValueData = {
	attributes?: SnykFilterValueAttributes | null;
	/** UUID identifier for the filter value */
	id?: string | null;
	/** The JSON:API resource type */
	type?: string | null;
};

export type SnykFilterValuesResponse = {
	/** List of filter values */
	data?: Array<SnykFilterValueData> | null;
	/** Self-referencing link */
	links?: {
		/** Link to the current resource */
		self?: string | null;
	} | null;
};

/** FindingAttributes represent the attributes of a Finding resource. */
export type SnykFindingAttributes = {
	/** Did this finding cause the test outcome to fail? */
	cause_of_failure?: boolean | null;
	/** A test-scoped key referring to the component in which the Finding originated. Component keys are unique only within a Test. */
	component_key?: SnykString256 | null;
	/** A longer human-readable text description for this finding. */
	description?: string | null;
	/** Supporting evidence for (rather than representative of) the finding in other security domains and systems, lacking a well-known identifier. */
	evidence?: Array<SnykEvidence> | null;
	/** Type of finding. */
	finding_type?: SnykFindingType | null;
	/** An opaque key used for aggregating the finding across multiple test executions operating on the same or originating Asset. Findings within a Test execution are aggregated by this key. */
	key?: string | null;
	/** Locations in the tested component's contents where the finding may be found. */
	locations?: Array<SnykFindingLocation> | null;
	/** Attributes which have been modified by policy decisions. */
	policy_modifications?: Array<SnykPolicyModification> | null;
	/** Problems are representative of the finding in other security domains and systems with a well-known identifier. */
	problems?: Array<
		| {
				id?: string | null;
				source?: string | null;
		  }
		| {
				/** Snyk Code rule configuration options. */
				default_configuration?: {
					/** Severity to apply when the rule matches. */
					severity?: string | null;
				} | null;
				/** Represent a message string in multiple formats: plain text or markdown. */
				help?: {
					markdown?: string | null;
					text?: string | null;
				} | null;
				id?: string | null;
				name?: string | null;
				/** Additional properties of a Snyk Code rule. Represented in SARIF as free-form metadata, but Snyk Code scanner outputs prescribe a specific structure for this content. */
				properties?: {
					/** Categories applied to the rule. */
					categories?: Array<string> | null;
					/** List of CWE (Common Weakness Enumeration) identifiers corresponding to this rule. */
					cwe?: Array<string> | null;
					/** Descriptions of the fix examples. */
					example_commit_descriptions?: Array<string> | null;
					/** Examples of fixing this rule in public open-source code. */
					example_commit_fixes?: Array<{
						/** Commit URL identifying a specific commit within a public open-source SCM repo. */
						commit_url?: string | null;
						/** Lines containing an example of the Snyk Code rule with an example fix. */
						lines?: Array<{
							line?: string | null;
							line_change?: string | null;
							line_number?: number | null;
						}> | null;
					}> | null;
					/** A qualitative description of the rule's precision. */
					precision?: string | null;
					repo_dataset_size?: number | null;
					/** Tags applied to the rule. */
					tags?: Array<string> | null;
				} | null;
				/** Represent a message string in multiple formats: plain text or markdown. */
				short_description?: {
					markdown?: string | null;
					text?: string | null;
				} | null;
				source?: string | null;
		  }
		| {
				/** Range of commit hashes known to be affected by this problem. Generally used with package ecosystems which use Git SCM repositories for distribution. */
				affected_hash_ranges?: Array<string> | null;
				/** List of specific commit hashes known to be affected by this problem. */
				affected_hashes?: Array<string> | null;
				/** All the package versions which are affected by this problem. Expect this to be smaller than 0 ([,0] or <0.0.0 ) for vulnerabilities that have been revoked. Per ecosystem, the official package version guidelines are being used. */
				affected_versions?: Array<string> | null;
				/** This is the list of alternative IDs Snyk gives for a certain vulnerability. It's usually present in older vulnerabilities, in which Snyk used to use a different identifier format. e.g a vuln with the ID "npm:foo:bar", will likely have an alternative ID of "SNYK-JS-FOO-BAR". */
				alternative_ids?: Array<string> | null;
				/** Timestamp indicating when the problem was orginally created. */
				created_at?: string | null;
				/** Discoverer / Reporter of the vulnerability. */
				credits?: Array<string> | null;
				/** The Snyk curated or recommended CVSS score, in the highest CVSS version supported and available for the issue, computed based on the Base Score of the cvss_vector field. */
				cvss_base_score?: number | null;
				/** All CVSS vector information (Base), with corresponding sources, scores and severities applying to the same vulnerability. The data is sourced from external security vendors (e.g. NVD), as well as assigned by Snyk. The “type” key indicates whether this is the “primary” (recommended) CVSS to use,… */
				cvss_sources?: Array<{
					/** Entity providing the CVSS information. */
					assigner?: string | null;
					/** Base CVSS score. */
					base_score?: number | null;
					/** CVSS version. */
					cvss_version?: string | null;
					/** When the CVSS scoring was last modified. */
					modified_at?: string | null;
					/** Severity based on the CVSS rating scale (see SnykVulnAttributes.severity). */
					severity?: string | null;
					/** Designation of whether the CVSS score is primary (recommended assessment) or secondary (supplemental information). */
					type?: string | null;
					/** The CVSS vector string. */
					vector?: string | null;
				}> | null;
				/** The primary CVSS Base vector, either Snyk curated or from the recommended source, in v3.0, v3.1 or v4.0 CVSS versions. Might include exploit values where applicable. */
				cvss_vector?: string | null;
				/** Timestamp of when the vulnerability was first made publicly available (either known to Snyk or as appears in the vulnerability source) */
				disclosed_at?: string | null;
				/** Package ecosystem in which the package is distributed. This applies to private packages distributed with ecosystem tooling as well as those publicly distributed. */
				ecosystem?:
					| (
							| {
									/** Ecosystem client is the tool the consumer used to manage the dependencies. In managed ecosystems, this is commonly refered to as the package manager, while in the case of C++, this would be "unmanaged". */
									client?: string | null;
									language?: string | null;
									package_manager?: string | null;
									type?: string | null;
							  }
							| {
									/** Distribution name providing the package. */
									distribution?: string | null;
									/** Name of the operating system. */
									os_name?: string | null;
									/** Release version of the operating system distribution. Note that for Linux distributions this is the release version (typically a semver or date-derived number), rather than the codename for the release. */
									release?: string | null;
									type?: string | null;
							  }
							| {
									type?: string | null;
							  }
					  )
					| null;
				/** EPSS details - see note on model definition. */
				epss_details?: {
					/** The version of the EPSS model Snyk uses. */
					model_version?: string | null;
					/** The percentile of the EPSS of a vulnerability relative to all other vulnerabilities. In value range 0 - 1 with 5 fixed digits. */
					percentile?: string | null;
					/** The probability of the vulnerability to be exploited. In value range 0 - 1 with 5 fixed digits. */
					probability?: string | null;
				} | null;
				/** Details about the maturity of exploits for this vulnerability. */
				exploit_details?: {
					/** Exploit maturity representation in CVSS version formats. */
					maturity_levels?: Array<{
						/** Format of the maturity level. */
						format?: string | null;
						/** Maturity level in the given format. */
						level?: string | null;
						/** Designation of whether the maturity information is primary (recommended assessment) or secondary (supplemental information) in nature. */
						type?: string | null;
					}> | null;
					/** Sources of the exploitation maturity assessment. */
					sources?: Array<string> | null;
				} | null;
				id?: string | null;
				/** This indicates the earliest version that is vulnerability-free. As this might be a backported fix, this does not mean that newer versions aren’t vulnerable. vulnerable_versions should also be used to determine whether a given version is vulnerable. */
				initially_fixed_in_versions?: Array<string> | null;
				/** Insights to be used when triaging the vulnerability. */
				insights?: {
					/** Advice for triaging this vulnerability. */
					triage_advice?: string | null;
				} | null;
				/** Indicates if the vulnerability is formally disputed. A vulnerability's claim (e.g., that it's a security flaw, or the scope/impact) is disputed when one party, often the vendor or a security professional, formally challenges the assertion. Most cybersecurity public listings, such as CVE, have a… */
				is_disputed?: boolean | null;
				/** Is there a fixed version published to the relevant package manager repository- i.e., a newer version without this specific vulnerability */
				is_fixable?: boolean | null;
				/** Indicate if the vulnerability is known to mark a malicious package. */
				is_malicious?: boolean | null;
				/** This field indicates if the vulnerability was first published in the Snyk DB. This happens when either of the following is true: - Snyk was responsilbe for coordinating the disclosure - Snyk researchers discovered the vulnerability/malicious package - Snyk gave the first or best indication about… */
				is_proprietary?: boolean | null;
				/** This boolean field is true when increased activity is detected related to this vulnerability. The "trending" determination is based on social media activity, using Snyk models which are tuned to detect an increased chance of near-future exploitation. */
				is_social_media_trending?: boolean | null;
				/** Timestamp indicating when the vulnerability was last modified (anything from typo to version change). When the vulnerability is first added, this field and published will be (almost) identical. */
				modified_at?: string | null;
				/** The module within the dependency. */
				module_name?: string | null;
				/** The full name of the vulnerable software package. It's achieved by combining the packageName and packageNamespace with the ecosystem specific delimiter. */
				package_full_name?: string | null;
				/** Package name. */
				package_name?: string | null;
				/** Vulnerable software package namespace, if applicable. */
				package_namespace?: string | null;
				/** Percentile rank indicating the package's prevalence across Snyk-monitored projects. A higher rank signifies the package is used in a larger percentage of projects. */
				package_popularity_rank?: number | null;
				/** Link to the package repository containing the vulnerable package. */
				package_repository_url?: string | null;
				/** Package version. */
				package_version?: string | null;
				/** Timestamp indicating when the problem was published. */
				published_at?: string | null;
				/** Links to external websites related to the vulnerability. Links also include a user-facing curated title. */
				references?: Array<{
					/** User-facing title of the link. */
					title?: string | null;
					/** External link where more information about the vulnerability can be found. */
					url?: string | null;
				}> | null;
				/** The Snyk curated or recommended vulnerability severity for the problem. */
				severity?: string | null;
				/** Indicates how the vulnerability severity was determined. */
				severity_based_on?: string | null;
				source?: string | null;
				/** The assigned severity/impact/urgency rating by the distros teams for the specific vulnerability package and release of the operating system (if available). */
				vendor_severity?: string | null;
				/** Known vulnerable functions in software packages. */
				vulnerable_functions?: Record<
					string,
					{
						/** Vulnerable function. */
						function_id?: {
							/** Class containing the function. */
							class_name?: string | null;
							/** Vulnerable File Path */
							file_path?: string | null;
							/** Vulnerable function name. */
							function_name?: string | null;
						} | null;
						/** Package versions in which the function is vulnerable. */
						versions?: Array<string> | null;
					}
				> | null;
				/** Known vulnerable functions in software packages. New version of the vulnerable_functions field to match using an array in upstream services. */
				vulnerable_functions_list?: Array<{
					/** Vulnerable function. */
					function_id?: {
						/** Class containing the function. */
						class_name?: string | null;
						/** Vulnerable File Path */
						file_path?: string | null;
						/** Vulnerable function name. */
						function_name?: string | null;
					} | null;
					/** Package versions in which the function is vulnerable. */
					versions?: Array<string> | null;
				}> | null;
		  }
		| {
				/** Range of commit hashes known to be affected by this problem. Generally used with package ecosystems which use Git SCM repositories for distribution. */
				affected_hash_ranges?: Array<string> | null;
				/** List of specific commit hashes known to be affected by this problem. */
				affected_hashes?: Array<string> | null;
				/** All the package versions which are affected by this problem. Expect this to be smaller than 0 ([,0] or <0.0.0 ) for vulnerabilities that have been revoked. Per ecosystem, the official package version guidelines are being used. */
				affected_versions?: Array<string> | null;
				/** Timestamp indicating when the problem was orginally created. */
				created_at?: string | null;
				/** Package ecosystem in which the package is distributed. This applies to private packages distributed with ecosystem tooling as well as those publicly distributed. */
				ecosystem?:
					| (
							| {
									/** Ecosystem client is the tool the consumer used to manage the dependencies. In managed ecosystems, this is commonly refered to as the package manager, while in the case of C++, this would be "unmanaged". */
									client?: string | null;
									language?: string | null;
									package_manager?: string | null;
									type?: string | null;
							  }
							| {
									/** Distribution name providing the package. */
									distribution?: string | null;
									/** Name of the operating system. */
									os_name?: string | null;
									/** Release version of the operating system distribution. Note that for Linux distributions this is the release version (typically a semver or date-derived number), rather than the codename for the release. */
									release?: string | null;
									type?: string | null;
							  }
							| {
									type?: string | null;
							  }
					  )
					| null;
				id?: string | null;
				/** License policy instructions. Legal instructions for the user on what to do when met with the license policy violation. */
				instructions?: Array<{
					/** License policy instructions. Legal instructions for the user on what to do when met with the license policy violation. */
					content?: string | null;
					/** Software license identifier. */
					license?: string | null;
				}> | null;
				/** Software license identifier. */
				license?: string | null;
				/** The full name of the vulnerable software package. It's achieved by combining the packageName and packageNamespace with the ecosystem specific delimiter. */
				package_full_name?: string | null;
				/** Package name. */
				package_name?: string | null;
				/** Vulnerable software package namespace, if applicable. */
				package_namespace?: string | null;
				/** Package version. */
				package_version?: string | null;
				/** Timestamp indicating when the problem was published. */
				published_at?: string | null;
				/** The Snyk curated or recommended vulnerability severity for the problem. */
				severity?: string | null;
				source?: string | null;
		  }
		| {
				/** Categories applied to the rule. */
				categories?: Array<string> | null;
				/** Assistance on resolving the finding. */
				help?: string | null;
				id?: string | null;
				/** Name for the kind of finding uncovered. */
				name?: string | null;
				/** A qualitative description of the rule's precision. */
				precision?: string | null;
				/** Severity level of the finding. */
				severity?: string | null;
				/** Short description of the found Secret's type. */
				short_description?: string | null;
				source?: string | null;
				/** Tags applied to the rule. */
				tags?: Array<string> | null;
		  }
		| {
				/** The AI-BOM policy ID. */
				id?: string | null;
				/** The policy's advice on resolving the finding. */
				remediation_advice?: string | null;
				/** Severity level of the finding. */
				severity?: string | null;
				source?: string | null;
		  }
		| {
				source?: string | null;
		  }
	> | null;
	/** Qualitative ratings on a finding. */
	rating?: SnykRating | null;
	/** Qualitative risk analysis on a finding. */
	risk?: {
		/** Risk score assessment for the finding. */
		risk_score?: {
			value?: number | null;
		} | null;
	} | null;
	/** Indication of whether a finding is suppressed by a policy decision. */
	suppression?: SnykSuppression | null;
	/** A human-readable title for this finding. */
	title?: string | null;
};

/** FindingData represents a Finding resource object. */
export type SnykFindingData = {
	attributes?: SnykFindingAttributes | null;
	id?: string | null;
	/** Links to external resources outside this API. Because these are not REST API resources, they are expressed here as links, rather than as relationships. */
	links?: {
		/** Link to Snyk's vulnerability advisory for more information on the finding, if applicable. */
		snyk_advisory?: SnykIoSnykApiCommonLinkProperty | null;
		/** Link to a Snyk Learn lesson relevant to the finding, if applicable. */
		snyk_learn?: SnykIoSnykApiCommonLinkProperty | null;
	} | null;
	relationships?: {
		/** Originating asset in which this finding was discovered. */
		asset?: {
			data?: {
				id?: string | null;
				type?: string | null;
			} | null;
			links?: SnykIoSnykApiCommonRelatedLink | null;
			meta?: SnykIoSnykApiCommonMeta | null;
		} | null;
		/** Fix for this finding, it comes expanded with all data preloaded */
		fix?: {
			data?: {
				/** Inlined attributes included in the relationship, if it is expanded. Expansion is a Snyk variation on JSON API. See https://snyk.roadie.so/docs/default/component/sweater-comb/standards/rest/#expansion */
				attributes?: SnykFixAttributes | null;
				id?: string | null;
				type?: string | null;
			} | null;
		} | null;
		/** Snyk organization scope in which the finding was discovered. */
		org?: {
			data?: {
				id?: string | null;
				type?: string | null;
			} | null;
		} | null;
		/** Relate to the policy or policies applied to this finding. */
		policy?: {
			data?: {
				/** Inlined attributes included in the relationship, if it is expanded. Expansion is a Snyk variation on JSON API. See https://snyk.roadie.so/docs/default/component/sweater-comb/standards/rest/#expansion */
				attributes?: {
					policies?: Array<{
						applied_policy?:
							| (
									| {
											action_type?: string | null;
											/** Reference to a policy, serving as a container for a set of policy-rules and can be owned by the group or the org. */
											policy_ref?: {
												id?: string | null;
												owner?: string | null;
											} | null;
											/** A policy rule is the central entity of a policy, including an action as well as conditions when this policy applies. Only a subset of fields are included, for more details see the API documentation https://apidocs.snyk.io/?version=2024-10-15#get-/orgs/-org_id-/policies/-policy_id- */
											rule?: {
												created?: string | null;
												id?: string | null;
												modified?: string | null;
												name?: string | null;
												review?: string | null;
												reviewed_at?: string | null;
												reviewed_by?: {
													/** Email of the reviewer */
													email?: string | null;
													/** User ID of the reviewer */
													id?: string | null;
													/** Name of the reviewer */
													name?: string | null;
												} | null;
											} | null;
											severity_change?: {
												/** Indicate the severity of a finding discovered by a Test. */
												new_severity?: string | null;
												/** Indicate the severity of a finding discovered by a Test. */
												original_severity?: string | null;
											} | null;
									  }
									| {
											action_type?: string | null;
											ignore?: {
												created?: string | null;
												/** Disregards the policy if set to true and the finding this policy is applied to is fixable */
												disregard_if_fixable?: boolean | null;
												expires?: string | null;
												ignored_by?: {
													/** Email of the user who created the ignore */
													email?: string | null;
													/** User ID of the author of the ignore */
													id?: string | null;
													/** Name of the user who created the ignore */
													name?: string | null;
												} | null;
												path?: Array<string> | null;
												reason?: string | null;
												reason_type?: string | null;
												source?: string | null;
											} | null;
											/** Reference to a policy, serving as a container for a set of policy-rules and can be owned by the group or the org. */
											policy_ref?: {
												id?: string | null;
												owner?: string | null;
											} | null;
											/** A policy rule is the central entity of a policy, including an action as well as conditions when this policy applies. Only a subset of fields are included, for more details see the API documentation https://apidocs.snyk.io/?version=2024-10-15#get-/orgs/-org_id-/policies/-policy_id- */
											rule?: {
												created?: string | null;
												id?: string | null;
												modified?: string | null;
												name?: string | null;
												review?: string | null;
												reviewed_at?: string | null;
												reviewed_by?: {
													/** Email of the reviewer */
													email?: string | null;
													/** User ID of the reviewer */
													id?: string | null;
													/** Name of the reviewer */
													name?: string | null;
												} | null;
											} | null;
									  }
							  )
							| null;
						id?: string | null;
						type?: string | null;
					}> | null;
				} | null;
				id?: string | null;
				type?: string | null;
			} | null;
			links?: SnykIoSnykApiCommonRelatedLink | null;
			meta?: SnykIoSnykApiCommonMeta | null;
		} | null;
		/** Snyk Project in which the Finding was discovered */
		project?: {
			data?: {
				id?: string | null;
				type?: string | null;
			} | null;
		} | null;
		/** Test in which this finding was discovered. */
		test?: {
			data?: {
				id?: string | null;
				type?: string | null;
			} | null;
			links?: SnykIoSnykApiCommonRelatedLink | null;
			meta?: SnykIoSnykApiCommonMeta | null;
		} | null;
	} | null;
	type?: string | null;
};

/** Location within an Subject's contents where the finding was discovered. */
export type SnykFindingLocation =
	| SnykPackageLocation
	| {
			/** File path for the code snippet. */
			file_path?: string | null;
			/** Column on which the snippet starts. */
			from_column?: number | null;
			/** Line in the file where the code snippet starts. */
			from_line?: number | null;
			/** Column at which the code snippet ends. */
			to_column?: number | null;
			/** Line on which the code snippet ends. */
			to_line?: number | null;
			type?: string | null;
	  }
	| SnykOtherLocation;

/** Summary of findings found by the Test. */
export type SnykFindingSummary = {
	/** Total count of findings. */
	count?: number | null;
	/** Counts of findings grouped by various finding attributes. The outer record is keyed by finding attribute name. The value is a record keyed by distinct values of this attribute, whose value is the number of findings with a distinct value. */
	count_by?: Record<string, Record<string, number>> | null;
};

/** Type of Finding which was discovered. */
export type SnykFindingType = string;

/** FindingsDocumentJobAttributes represents the attributes of a Findings-document-generation Job resource. */
export type SnykFindingsDocumentJobAttributes = {
	/** The ID of the component to generate a document for. */
	component_id?: string | null;
	/** Creation time of the job resource. */
	created_at?: string | null;
	/** An error message to inform the customer of any issues that happened while processing the job. */
	error?: string | null;
	/** The format requested for the generated document. */
	format?: SnykDocumentFormat | null;
	/** State of the document conversion job, whether it is pending, running, complete or errored. */
	status?: SnykTestExecutionStates | null;
	/** The ID of the test to generate a document for. */
	test_id?: string | null;
};

/** FindingsDocumentJobData represents a Findings-document Job resource object. */
export type SnykFindingsDocumentJobData = {
	attributes?: SnykFindingsDocumentJobAttributes | null;
	id?: string | null;
	type?: string | null;
};

/** Different fix formats in which the fix action is represented. Snyk distinguishes between advice and diff formats. Advice - Fix advice in a display only / informational format. These are highly product line specific, so they have their own model. - upgradePackageAdvice: Upgrade a direct package… */
export type SnykFixAction =
	| SnykUpgradePackageAdvice
	| SnykPinPackageAdvice
	| SnykDiff;

/** Indicates the outcome of a fix in terms of resolving the finding at hand */
export type SnykFixAppliedOutcome = string;

/** FixAttributes is the main payload modelling a fix */
export type SnykFixAttributes = {
	/** Applying the steps specified by the action within the fix leads to resolving either completely or partially this finding. An action may be a simple upgrade, a code swap, or may model sets of boolean operations. For now only simple actions are modelled but could be extended to include more… */
	action?: SnykFixAction | null;
	/** Indicates whether applying these actions will address the finding or not */
	outcome?: SnykFixAppliedOutcome | null;
};

export type SnykGetAiBomResponseBody = {
	data?: SnykGetAiBomResponseData | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykGetAiBomResponseData = {
	attributes?: SnykAiBomAttributes | null;
	id?: string | null;
	type?: string | null;
};

export type SnykGetBrokerConnectionIntegrationResponse = {
	data?: SnykOrgIntegrationResource | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykGetBrokerConnectionIntegrationsResponse = {
	data?: Array<SnykOrgIntegrationResource> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykGetBrokerContextResponse = {
	data?: SnykBrokerContextResource | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykGetBrokerDeploymentResponse = {
	data?: SnykBrokerDeploymentResource | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykGetBrokerOrganizationsForBulkMigrationResponse = {
	data?: Array<SnykOrganizationResource> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykGetDeploymentCredentialResponse = {
	data?: SnykDeploymentCredentialResource | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykGetModelResponseBody = {
	data?: SnykModelResource | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykLinks | null;
	meta?: SnykModelMeta | null;
};

export type SnykGetProjectSettingsCollection = {
	data?: Array<SnykProjectSettingsData> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykGetProjectsOfCollectionResponse = {
	data?: Array<SnykProjectOfCollection> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykGoSettings = {
	gomodules?: SnykGolangModulesSettings | null;
};

export type SnykGolangModulesSettings = {
	full_source_code_analysis?: boolean | null;
};

/** An authorization grant is a credential representing the resource owner's authorization (to access its protected resources) used by the client to obtain an access token. The grant type represents the way your app will get the access token. */
export type SnykGrantType = string;

export type SnykGroup = {
	attributes?: {
		/** The name of the group. */
		name?: string | null;
	} | null;
	id?: string | null;
	/** Content type. */
	type?: string | null;
};

export type SnykGroupAttributes = {
	/** The URL of an image to use as the group's avatar. */
	avatar_url?: string | null;
	/** The time the group was created. */
	created_at?: string | null;
	/** The URL of an image to use as the group's logo. */
	logo_url?: string | null;
	/** The name of the group. */
	name?: string | null;
	/** A slug uniquely identifying the group */
	slug?: string | null;
	/** The time the group was created. */
	updated_at?: string | null;
};

export type SnykGroupFieldAttributes = {
	/** List of asset types this field applies to */
	asset_types?: Array<string> | null;
	/** The field name used for grouping (e.g., "class", "registry") */
	name?: string | null;
};

export type SnykGroupFieldData = {
	attributes?: SnykGroupFieldAttributes | null;
	/** UUID identifier for the group field */
	id?: string | null;
	/** Relationships for this group field */
	relationships?: {
		values?: {
			links?: {
				/** Relative path to get aggregated values for this group field */
				related?: string | null;
			} | null;
		} | null;
	} | null;
	/** The JSON:API resource type */
	type?: string | null;
};

export type SnykGroupFieldsResponse = {
	/** List of available group fields */
	data?: Array<SnykGroupFieldData> | null;
	/** Self-referencing link */
	links?: {
		/** Link to the current resource */
		self?: string | null;
	} | null;
};

/** The Infrastructure as Code settings for a group. */
export type SnykGroupIacSettingsResponse = {
	attributes?: {
		/** The Infrastructure as Code custom rules settings for a group. */
		custom_rules?: {
			is_enabled?: SnykIsEnabled | null;
			oci_registry_tag?: SnykOciRegistryTag | null;
			oci_registry_url?: SnykOciRegistryUrl | null;
		} | null;
		updated?: SnykUpdated | null;
	} | null;
	/** ID */
	id?: string | null;
	/** Content type */
	type?: string | null;
};

export type SnykGroupId = string;

export type SnykGroupMembership = {
	attributes?: {
		/** The date that the group membership was created on */
		created_at?: SnykJsonValue | null;
	} | null;
	id?: string | null;
	relationships?: SnykGroupMembershipRelationships | null;
	/** Content type. */
	type?: string | null;
};

export type SnykGroupMembershipAttributes = {
	/** The time when this group membership was created */
	created_at?: string | null;
};

export type SnykGroupMembershipGroupData = {
	data?: {
		attributes?: {
			/** The name of the group */
			name?: string | null;
		} | null;
		id?: string | null;
		type?: string | null;
	} | null;
};

export type SnykGroupMembershipMeta = {
	group_membership_count?: number | null;
};

export type SnykGroupMembershipOrgMembership = {
	attributes?: {
		/** The date that the org membership was created on */
		created_at?: SnykJsonValue | null;
	} | null;
	id?: string | null;
	/** Org memberships for this user within this group. */
	org_membership_count?: number | null;
	relationships?: SnykGroupMembershipOrgMembershipRelationships | null;
	/** Content type. */
	type?: string | null;
};

export type SnykGroupMembershipOrgMembershipOrgData = {
	data?: {
		attributes?: {
			/** The name of the prg */
			name?: string | null;
		} | null;
		id?: string | null;
		type?: string | null;
	} | null;
};

export type SnykGroupMembershipOrgMembershipRelationships = {
	org?: SnykGroupMembershipOrgMembershipOrgData | null;
	role?: SnykGroupMembershipOrgMembershipRoleData | null;
	user?: SnykGroupMembershipOrgMembershipUserData | null;
};

export type SnykGroupMembershipOrgMembershipRoleData = {
	data?: {
		attributes?: {
			/** The name of the role */
			name?: string | null;
		} | null;
		id?: string | null;
		type?: string | null;
	} | null;
};

export type SnykGroupMembershipOrgMembershipUserData = {
	data?: {
		attributes?: {
			/** The eamil of the user */
			email?: string | null;
			/** The name of the user */
			name?: string | null;
			/** The username of the user */
			username?: string | null;
		} | null;
		id?: string | null;
		type?: string | null;
	} | null;
};

export type SnykGroupMembershipRelationships = {
	group?: SnykGroupMembershipGroupData | null;
	role?: SnykGroupMembershipRoleData | null;
	user?: SnykGroupMembershipUserData | null;
};

export type SnykGroupMembershipResponseData = Array<{
	attributes?: SnykGroupMembershipAttributes | null;
	id?: string | null;
	meta?: SnykGroupMembershipMeta | null;
	relationships?: SnykGroupMembershipRelationships | null;
	/** Content type */
	type?: string | null;
}>;

export type SnykGroupMembershipRoleData = {
	data?: {
		attributes?: {
			/** The name of the role */
			name?: string | null;
		} | null;
		id?: string | null;
		type?: string | null;
	} | null;
};

export type SnykGroupMembershipUserData = {
	data?: {
		attributes?: {
			/** The email of the user */
			email?: string | null;
			/** The login method of the user */
			login_method?: string | null;
			/** The name of the user */
			name?: string | null;
			/** The username of the user */
			username?: string | null;
		} | null;
		id?: string | null;
		type?: string | null;
	} | null;
};

export type SnykGroupPolicyAction =
	| SnykGroupPolicyActionIgnore
	| SnykGroupPolicyActionAnnotation
	| SnykGroupPolicyActionSeverityOverride;

/** Annotation action */
export type SnykGroupPolicyActionAnnotation = {
	data?: SnykGroupPolicyActionAnnotationData | null;
};

export type SnykGroupPolicyActionAnnotationData = {
	reason?: string | null;
	value?: string | null;
};

/** Ignore action */
export type SnykGroupPolicyActionIgnore = {
	data?: SnykGroupPolicyActionIgnoreData | null;
};

export type SnykGroupPolicyActionIgnoreData = {
	ignore_type?: string | null;
	reason?: string | null;
};

/** Severity override action */
export type SnykGroupPolicyActionSeverityOverride = {
	data?: SnykGroupPolicyActionSeverityOverrideData | null;
};

export type SnykGroupPolicyActionSeverityOverrideData = {
	reason?: string | null;
	severity?: SnykSeverityLevel | null;
};

export type SnykGroupPolicyActionType = string;

/** Matches on the project business criticality - if business criticality is provided, the policy will only apply to projects with the specified business criticality. */
export type SnykGroupPolicyConditionBusinessCriticality = {
	field?: string | null;
	operator?: SnykGroupPolicyConditionOperator | null;
	value?: Array<string> | null;
};

/** Matches on the CVE. */
export type SnykGroupPolicyConditionCVE = {
	field?: string | null;
	operator?: SnykGroupPolicyConditionOperator | null;
	value?: Array<string> | null;
};

/** Matches on the CWE. */
export type SnykGroupPolicyConditionCWE = {
	field?: string | null;
	operator?: SnykGroupPolicyConditionOperator | null;
	value?: Array<string> | null;
};

/** Matches on the project environment - if environment is provided, the policy will only apply to projects with the specified environment. */
export type SnykGroupPolicyConditionEnvironment = {
	field?: string | null;
	operator?: SnykGroupPolicyConditionOperator | null;
	value?: Array<string> | null;
};

/** Matches on the exploit maturity. */
export type SnykGroupPolicyConditionExploitMaturity = {
	field?: string | null;
	operator?: SnykGroupPolicyConditionOperator | null;
	value?: Array<string> | null;
};

/** Matches on the project lifecycle - if lifecycle is provided, the policy will only apply to projects with the specified lifecycle. */
export type SnykGroupPolicyConditionLifecycle = {
	field?: string | null;
	operator?: SnykGroupPolicyConditionOperator | null;
	value?: Array<string> | null;
};

export type SnykGroupPolicyConditionOperator = string;

/** Matches on the organization ID - if org ID is provided, the policy will only apply to the specified organization. If no org ID is provided, the policy will apply to all organizations. */
export type SnykGroupPolicyConditionOrgID = {
	field?: string | null;
	operator?: SnykGroupPolicyConditionOperator | null;
	value?: Array<string> | null;
};

/** Matches on the project tags - if project tags are provided, the policy will only apply to projects with the specified tags. The value is a list of key:value pairs. The key and value must be Alphanumeric including - and _ with a limit of 30 characters for each key and value. */
export type SnykGroupPolicyConditionProjectTags = {
	field?: string | null;
	operator?: SnykGroupPolicyConditionOperator | null;
	value?: Array<string> | null;
};

/** Matches on the rule ID. */
export type SnykGroupPolicyConditionRuleId = {
	field?: string | null;
	operator?: SnykGroupPolicyConditionOperator | null;
	value?: Array<string> | null;
};

/** Matches on the severity. */
export type SnykGroupPolicyConditionSeverity = {
	field?: string | null;
	operator?: SnykGroupPolicyConditionOperator | null;
	value?: Array<string> | null;
};

/** Matches on the Snyk Asset Finding V1 identifier. */
export type SnykGroupPolicyConditionSnykAssetFindingV1 = {
	field?: string | null;
	operator?: SnykGroupPolicyConditionOperator | null;
	value?: Array<string> | null;
};

/** Matches on the Snyk ID. */
export type SnykGroupPolicyConditionSnykId = {
	field?: string | null;
	operator?: SnykGroupPolicyConditionOperator | null;
	value?: Array<string> | null;
};

export type SnykGroupPolicyConditionsGroup = {
	conditions?: Array<
		| SnykGroupPolicyConditionExploitMaturity
		| SnykGroupPolicyConditionSnykAssetFindingV1
		| SnykGroupPolicyConditionRuleId
		| SnykGroupPolicyConditionSeverity
		| SnykGroupPolicyConditionCWE
		| SnykGroupPolicyConditionCVE
		| SnykGroupPolicyConditionSnykId
		| SnykGroupPolicyConditionOrgID
		| SnykGroupPolicyConditionProjectTags
		| SnykGroupPolicyConditionBusinessCriticality
		| SnykGroupPolicyConditionEnvironment
		| SnykGroupPolicyConditionLifecycle
	> | null;
	logical_operator?: SnykGroupPolicyOperator | null;
};

export type SnykGroupPolicyOperator = string;

export type SnykGroupPolicyPrincipal = {
	email?: string | null;
	/** The Snyk ID corresponding to this user or service account that created the policy */
	id?: string | null;
	/** Name of the user or service account that created the policy */
	name?: string | null;
};

export type SnykGroupPolicyResponse = {
	attributes?: SnykGroupPolicyResponseAttributes | null;
	/** A unique identifier for this particular occurrence of the group level policy. */
	id?: string | null;
	type?: string | null;
};

export type SnykGroupPolicyResponseAttributes = {
	action?: SnykGroupPolicyAction | null;
	action_type?: SnykGroupPolicyActionType | null;
	conditions_group?: SnykGroupPolicyConditionsGroup | null;
	created_at?: string | null;
	created_by?: SnykGroupPolicyPrincipal | null;
	name?: string | null;
	updated_at?: string | null;
};

export type SnykGroupRelationships = {
	tenant?: {
		data?: {
			id?: string | null;
		} | null;
	} | null;
};

export type SnykGroupResponse = {
	data?: {
		attributes?: SnykGroupAttributes | null;
		id?: SnykGroupId | null;
		relationships?: SnykGroupRelationships | null;
		type?: SnykGroupType | null;
	} | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykSelfLink | null;
};

/** The type of the resource for group operations */
export type SnykGroupType = string;

export type SnykGroupValueAttributes = {
	/** The grouped value */
	value?: string | null;
};

export type SnykGroupValueData = {
	attributes?: SnykGroupValueAttributes | null;
	/** UUID identifier for the group value */
	id?: string | null;
	meta?: SnykGroupValueMeta | null;
	/** The JSON:API resource type */
	type?: string | null;
};

/** Aggregated issue counts from discovery sources across all assets in this group. Counts are summed from all project-type discovery sources. */
export type SnykGroupValueIssuesAggregation = {
	/** Total count of critical severity issues */
	critical?: number | null;
	/** Total count of high severity issues */
	high?: number | null;
	/** Total count of low severity issues */
	low?: number | null;
	/** Total count of medium severity issues */
	medium?: number | null;
	/** Sum of all issue counts (critical + high + medium + low) */
	total?: number | null;
};

/** Computed aggregations across all assets within this group value. Fields are only present when explicitly requested via the `meta_fields` query parameter. If `meta_fields` is not specified, the meta object is omitted from the response. */
export type SnykGroupValueMeta = {
	/** Aggregated container image build timestamp across all assets in this group. The aggregation function is controlled by the `aggregate[built_at]` parameter (default: last). Null if no assets have a built_at value. */
	built_at?: string | null;
	/** Number of assets with this value. */
	count?: number | null;
	/** Aggregated created_at timestamp across assets in this group. The aggregation function is controlled by the `aggregate[created_at]` parameter (default: last). Null if no assets have a created_at value. */
	created_at?: string | null;
	issues?: SnykGroupValueIssuesAggregation | null;
	/** Unique labels across all assets in this group. Limited to the first 1000 unique labels (alphabetically sorted). Empty array if no assets have labels. */
	labels?: Array<string> | null;
	/** Aggregated last_seen_at timestamp across all assets in this group. The aggregation function is controlled by the `aggregate[last_seen_at]` parameter (default: last). Null if no assets have a last_seen_at value. */
	last_seen_at?: string | null;
	/** Aggregated risk_score from discovery sources across all assets in this group. The aggregation function is controlled by the `aggregate[risk_score]` parameter (default: last). Derived from project-type discovery sources. Null if no assets have discovery sources with risk scores. */
	risk_score?: number | null;
	/** Unique tags across all assets in this group. Limited to the first 1000 unique tags (alphabetically sorted). Empty array if no assets have tags. */
	tags?: Array<{
		/** The tag key */
		key?: string | null;
		/** The tag value */
		value?: string | null;
	}> | null;
	/** Aggregated updated_at timestamp across all assets in this group. The aggregation function is controlled by the `aggregate[updated_at]` parameter (default: last). */
	updated_at?: string | null;
};

export type SnykGroupValuesResponse = {
	/** List of group values with their aggregated metadata */
	data?: Array<SnykGroupValueData> | null;
	/** Self-referencing link */
	links?: {
		/** Link to the current resource */
		self?: string | null;
	} | null;
};

/** A single entry in the container image build history */
export type SnykHistory = {
	/** Author of the layer */
	author?: string | null;
	/** Comment for the layer */
	comment?: string | null;
	/** When the layer was created */
	created_at?: string | null;
	/** Command that created the layer */
	created_by?: string | null;
	/** Whether this is an empty layer (metadata-only) */
	empty_layer?: boolean | null;
};

export type SnykId = string;

export type SnykIgnoreType = string;

export type SnykImage = {
	attributes?: SnykImageAttributes | null;
	id?: SnykImageDigest | null;
	relationships?: {
		image_target_refs?: {
			links?: SnykSelfLink | null;
		} | null;
	} | null;
	type?: string | null;
};

export type SnykImageAttributes = {
	layers?: Array<SnykImageDigest> | null;
	names?: Array<SnykImageName> | null;
	platform?: SnykPlatform | null;
};

/** Runtime configuration for the container (OCI image config). Contains entrypoint, environment, exposed ports, volumes, labels, etc. */
export type SnykImageConfig = {
	/** Whether args are escaped (Windows) */
	args_escaped?: boolean | null;
	/** Command to run */
	cmd?: Array<string> | null;
	/** Entry point command */
	entry_point?: Array<string> | null;
	/** Environment variables */
	env?: Array<string> | null;
	/** Exposed ports in format "port/protocol" (e.g., "8080/tcp", "53/udp"). Port is 0-65535, protocol is tcp or udp. */
	exposed_ports?: Array<string> | null;
	/** Key-value labels from the image configuration */
	labels?: Record<string, string> | null;
	/** Signal to stop the container */
	stop_signal?: string | null;
	/** User that runs the container */
	user?: string | null;
	/** Volume mount points */
	volumes?: Array<string> | null;
	/** Working directory */
	working_dir?: string | null;
};

export type SnykImageDigest = string;

/** Container image with vulnerability summary */
export type SnykImageInfo = {
	/** Issue counts by severity */
	issues_by_severity?: {
		critical?: number | null;
		high?: number | null;
		low?: number | null;
		medium?: number | null;
	} | null;
	/** Full image name */
	name?: string | null;
	/** Image repository */
	repo?: string | null;
	/** Image tag */
	tag?: string | null;
	/** Total number of issues across all severities */
	total_issues?: number | null;
};

export type SnykImageName = string;

/** A tag within a repository */
export type SnykImageTag = {
	/** When the image was first observed */
	observed_at?: string | null;
	/** The tag name */
	tag?: string | null;
};

export type SnykImageTargetRef = {
	attributes?: SnykImageTargetRefAttributes | null;
	id?: string | null;
	type?: string | null;
};

export type SnykImageTargetRefAttributes = {
	platform?: SnykPlatform | null;
	target_id?: string | null;
	target_reference?: string | null;
};

export type SnykIncubatingAttributesResponse = SnykAssetBaseAttributes &
	SnykIncubatingCommonFields;

/** Fields specific to incubating assets */
export type SnykIncubatingCommonFields = {
	/** The fields the subtype declares. Keys and value types depend on the subtype. Optional fields may be null. Required fields must be non-null and present on creation. Writes preserve omitted keys and set explicitly null keys to null. Object and array fields have unrestricted nested JSON contents. */
	metadata?: Record<
		string,
		| string
		| null
		| number
		| null
		| boolean
		| null
		| Record<string, SnykJsonValue>
		| null
		| Array<SnykJsonValue | null>
		| null
	> | null;
	/** The incubating type the asset belongs to, for example `machine` */
	subtype?: string | null;
};

/** Which parent to inherit settings from. */
export type SnykInheritFromParent = string;

/** Timestamp at which this app was first installed at. */
export type SnykInstalledAt = string;

/** Container Registry Integration ID */
export type SnykIntegrationId = string;

export type SnykIntegrationRelationship = {
	data?: {
		/** Associated integration id */
		id?: string | null;
		/** Associated connection type */
		integration_type?: string | null;
		org_id?: string | null;
		type?: string | null;
	} | null;
};

export type SnykIntegrationRelationships = {
	integrations_relationships?: Array<SnykIntegrationRelationship> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

/** Current status of the project settings. */
export type SnykIsActive = boolean;

/** A boolean to indicate if an app is confidential or not as per the OAuth2 RFC. Confidential apps can securely store secrets. Examples of non-confidential apps are full web-based or CLIs. */
export type SnykIsConfidential = boolean;

/** Whether the custom rules feature is enabled or not. */
export type SnykIsEnabled = boolean;

/** A boolean to indicate if an app is publicly available or not. */
export type SnykIsPublic = boolean;

/** A Snyk Issue. */
export type SnykIssue = {
	attributes?: SnykIssueAttributes | null;
	id?: string | null;
	relationships?: SnykIssueRelationships | null;
	type?: SnykIssueType | null;
};

/** issue attributes */
export type SnykIssueAttributes = {
	/** A list of details for weakness data, policy, etc that are the class of this issue's source. */
	classes?: Array<SnykClass> | null;
	/** Where the issue originated, specific to issue type. Details on what code, package, etc introduced the issue. An issue may be caused by more than one coordinate. */
	coordinates?: Array<{
		/** The data flows in an application which may trigger a vulnerability. Only populated on Code issues when include_code_flows=true. */
		code_flows?: Array<{
			thread_flows?: Array<{
				locations?: Array<{
					/** A path to the file containing this issue, relative to the root of the project target, formatted using POSIX separators. */
					file?: string | null;
					region?: {
						end?: {
							column?: number | null;
							line?: number | null;
						} | null;
						start?: {
							column?: number | null;
							line?: number | null;
						} | null;
					} | null;
				}> | null;
			}> | null;
		}> | null;
		/** Indicates if a Code issue contains a code flow that exceeded the 20 KB (20,480 byte) serialization limit and was omitted from the response. When true, code_flows is omitted from the response. */
		code_flows_omitted?: boolean | null;
		/** The time when this coordinate was created. */
		created_at?: string | null;
		/** Indicates whether a issue can be fixed manually by the user. This typically involves making changes directly to the code or configuration to address the issue. */
		is_fixable_manually?: boolean | null;
		/** Indicates whether Snyk can automatically provide a fix for the issue. Snyk might offer solutions like patches or upgrades that can be applied directly through its platform. */
		is_fixable_snyk?: boolean | null;
		/** Indicates whether a fix is available from the upstream source, such as the original package maintainers. It means that the issue can be resolved by updating to a version where the maintainers have already addressed the vulnerability. */
		is_fixable_upstream?: boolean | null;
		/** Indicates whether the issue can be fixed by applying a patch. Patches are specific code changes that address vulnerabilities without requiring a full upgrade of the package. */
		is_patchable?: boolean | null;
		/** Indicates whether the issue can be fixed by pinning the dependency to a specific version. Pinning involves locking the dependency to a version that is known to be secure. */
		is_pinnable?: boolean | null;
		/** Indicates whether the issue can be resolved by upgrading the package to a newer version. Upgrading typically involves moving to a version where the vulnerability has been fixed. */
		is_upgradeable?: boolean | null;
		/** The time when this coordinate was last introduced. */
		last_introduced_at?: string | null;
		/** The time when this coordinate was last resolved. */
		last_resolved_at?: string | null;
		/** Optional details about the last resolution of this coordinate. */
		last_resolved_details?: string | null;
		/** - function and package are both presented in e.g. reporting as "Reachable", meaning that a direct or indirect path was found from the application to the vulnerable code. - no-info is presented as "No path found", meaning that there was no path found from the application to the vulnerable code. -… */
		reachability?: string | null;
		remedies?: Array<{
			/** An optional identifier for correlating remedies between coordinates or across issues. They are scoped to a single Project and test run. Remedies with the same correlation_id must have the same contents. */
			correlation_id?: string | null;
			/** A markdown-formatted optional description of this remedy. */
			description?: string | null;
			meta?: {
				/** Metadata information related to apply a remedy. Limited in size to 100Kb when JSON serialized. For open source issues, when schema_version is `package_vulnerability/v0`, data will include `semver_vulnerable` (an array representing the range of vulnerable versions) and `fixed_in` (an array… */
				data?: Record<string, SnykJsonValue> | null;
				/** A schema version identifier the metadata object validates against. Note: this information is only relevant in the domain of the API consumer: the issues system always considers metadata just as an arbitrary object. */
				schema_version?: string | null;
			} | null;
			type?: string | null;
		}> | null;
		/** A list of precise locations that surface an issue. A coordinate may have multiple representations. */
		representations?: Array<
			| {
					resourcePath?: string | null;
			  }
			| {
					dependency?: {
						/** The package name the issue was found in */
						package_name?: string | null;
						/** The package version the issue was found in */
						package_version?: string | null;
					} | null;
			  }
			| {
					cloud_resource?: {
						environment?: {
							/** Internal ID for an environment. */
							id?: string | null;
							name?: string | null;
							/** An optional native identifier for this environment. For example, a cloud account id. */
							native_id?: string | null;
							type?: string | null;
						} | null;
						resource?: {
							/** Amount of IaC resources this resource maps to. */
							iac_mappings_count?: number | null;
							/** Internal ID for a resource. */
							id?: string | null;
							input_type?: string | null;
							location?: string | null;
							name?: string | null;
							/** An optional native identifier for this resource. For example, a cloud resource id. */
							native_id?: string | null;
							platform?: string | null;
							resource_type?: string | null;
							tags?: Record<string, string> | null;
							type?: string | null;
						} | null;
					} | null;
			  }
			| {
					sourceLocation?: {
						/** The git commit ID containing this issue. */
						commit_id?: string | null;
						/** A path to the file containing this issue, relative to the root of the project target, formatted using POSIX separators. */
						file?: string | null;
						region?: {
							end?: {
								column?: number | null;
								line?: number | null;
							} | null;
							start?: {
								column?: number | null;
								line?: number | null;
							} | null;
						} | null;
					} | null;
			  }
		> | null;
		/** The state of this coordinate. */
		state?: string | null;
		/** The time when this coordinate was last updated. */
		updated_at?: string | null;
	}> | null;
	/** The creation time of this issue. */
	created_at?: string | null;
	/** A markdown-formatted optional description of this issue. Links are not permitted. */
	description?: string | null;
	/** The computed effective severity of this issue. This is either the highest level from all included severities, or an overridden value set via group level policy. */
	effective_severity_level?: string | null;
	exploit_details?: {
		maturity_levels?: Array<{
			format?: string | null;
			level?: string | null;
		}> | null;
		sources?: Array<string> | null;
	} | null;
	/** A flag indicating if the issue is being ignored. Derived from the issue's ignore, which provides more details. */
	ignored?: boolean | null;
	/** An opaque key used for uniquely identifying this issue across test runs, within a project. */
	key?: string | null;
	/** SAST identifier that allows the identification of Snyk Code issues with a unique ID per repository. */
	key_asset?: string | null;
	/** A list of details for vulnerability data, policy, etc that are the source of this issue. */
	problems?: Array<SnykProblem> | null;
	project_status?: SnykProjectStatus | null;
	resolution?: SnykResolution | null;
	risk?: SnykRisk | null;
	severities?: Array<SnykCVSSSource> | null;
	/** The source of the target containing this issue. The full list is available in the [projects documentation](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-projects#origin-or-source). */
	source_type?: string | null;
	/** The issue's status. Derived from the issue's resolution, which provides more details. */
	status?: string | null;
	/** A human-readable title for this issue. */
	title?: string | null;
	/** An opaque identifier for corelating across test runs. */
	tool?: string | null;
	type?: SnykTypeDef | null;
	/** The time when this issue was last modified. */
	updated_at?: string | null;
};

/** Issue counts by severity */
export type SnykIssueCounts = {
	/** Count of critical severity issues */
	critical?: number | null;
	/** Count of high severity issues */
	high?: number | null;
	/** Count of low severity issues */
	low?: number | null;
	/** Count of medium severity issues */
	medium?: number | null;
};

/** issue relationships */
export type SnykIssueRelationships = {
	/** An optional reference to an ignore rule that marks this issue as ignored. */
	ignore?: {
		data?: {
			id?: string | null;
			type?: SnykIgnoreType | null;
		} | null;
	} | null;
	organization?: {
		data?: {
			id?: string | null;
			type?: SnykOrganizationType | null;
		} | null;
	} | null;
	scan_item?: {
		data?: {
			id?: string | null;
			type?: SnykScanItemType | null;
		} | null;
	} | null;
	/** The "test execution" that identified this Issues. This ID represents a grouping of issues, that were identified by some analysis run, to produce Issues. */
	test_executions?: {
		/** List of metadata associated with the test executions that identified this issue */
		data?: Array<{
			id?: string | null;
			type?: SnykTestExecutionType | null;
		}> | null;
	} | null;
};

export type SnykIssueType = string;

export type SnykIssuesCountAttributes = {
	/** Number of critical issues */
	critical?: number | null;
	/** Number of high-severity issues */
	high?: number | null;
	/** Number of low-severity issues */
	low?: number | null;
	/** Number of medium-severity issues */
	medium?: number | null;
};

export type SnykIssuesMeta = {
	match?: SnykChecksumValidationMeta | null;
	package?: SnykPackageMeta0 | null;
};

export type SnykIssuesResponse = {
	data?: Array<SnykCommonIssueModelVThree> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
	meta?: SnykIssuesMeta | null;
};

export type SnykIssuesWithPurlsResponse = {
	data?: Array<SnykCommonIssueModelVThree> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
	meta?: SnykPurlIssuesMeta | null;
};

export type SnykJavaSettings = {
	maven?: SnykMavenSettings | null;
};

export type SnykJavascriptSettings = {
	npm?: SnykNodeSettings | null;
	pnpm?: SnykNodeSettings | null;
	yarn?: SnykNodeSettings | null;
};

/** JobAttributes represents the attributes of a Job resource */
export type SnykJobAttributes = {
	status?: SnykJobState | null;
};

export type SnykJobData = {
	attributes?: SnykJobAttributes | null;
	id?: string | null;
	relationships?: SnykJobDataRelationships | null;
	type?: string | null;
};

export type SnykJobDataRelationships = {
	ai_bom?: SnykRelationshipObjectToOne | null;
};

/** State of the job. */
export type SnykJobState = string;

export type SnykJsonApi = {
	/** Version of the JSON API specification this server supports. */
	version?: string | null;
};

/** Links for relationship objects within a resource */
export type SnykJsonApiLinks = {
	/** Link to the related resource(s) */
	related?: string | null;
	/** Link to the relationship itself */
	self?: string | null;
};

export type SnykJsonApiVersion = {
	/** JSON:API specification version */
	version?: string | null;
};

export type SnykLanguagesSettings = {
	languages?: {
		dotnet?: SnykDotnetSettings | null;
		golang?: SnykGoSettings | null;
		java?: SnykJavaSettings | null;
		javascript?: SnykJavascriptSettings | null;
		php?: SnykPhpSettings | null;
		python?: SnykPythonSettings | null;
	} | null;
};

export type SnykLanguagesSettingsResponse = {
	attributes?: SnykLanguagesSettings | null;
	/** The organization's public ID. */
	id?: string | null;
	type?: string | null;
};

export type SnykLatestDependencyTotal = {
	total?: number | null;
	updated_at?: string | null;
};

export type SnykLatestIssueCounts = {
	critical?: number | null;
	high?: number | null;
	low?: number | null;
	medium?: number | null;
	updated_at?: string | null;
};

export type SnykLink = {
	/** A string containing the link’s URL. */
	href?: string | null;
};

export type SnykLinkProperty =
	| string
	| {
			/** A string containing the link’s URL. */
			href?: string | null;
			/** Free-form object that may contain non-standard information. */
			meta?: Record<string, SnykJsonValue> | null;
	  };

export type SnykLinkSelf = {
	self?: SnykLink | null;
};

export type SnykLinks = {
	first?: SnykLinkProperty | null;
	last?: SnykLinkProperty | null;
	next?: SnykLinkProperty | null;
	prev?: SnykLinkProperty | null;
	related?: SnykLinkProperty | null;
	self?: SnykLinkProperty | null;
};

export type SnykListBrokerConnectionsSummaryResponse = {
	data?: Array<SnykBrokerConnectionSummaryResponseResource> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykListBrokerContextsResponse = {
	data?: Array<SnykBrokerContextResource> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykListBrokerDeploymentsResponse = {
	data?: Array<SnykBrokerDeploymentResource> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

export type SnykListDeploymentCredentialsResponse = {
	data?: Array<SnykDeploymentCredentialResource> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

/** Present when meta_count=with, or when your tenant is entitled to Evo Risk Intelligence and at least one model on the page has risk scores. */
export type SnykListModelsMeta = {
	/** Total number of models matching the filters. Present only when meta_count=with. */
	count?: number | null;
	risk_taxonomy?: SnykRiskTaxonomy | null;
};

export type SnykListModelsResponseBody = {
	data?: Array<SnykModelResource> | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
	meta?: SnykListModelsMeta | null;
};

/** Additional information about the list of organizations. Only populated when `expand=count` is supplied as a query parameter. */
export type SnykListOrgsInGroupMeta = {
	/** The total number of organizations in the group, ignoring any filters applied to the original query. Excludes soft-deleted organizations. */
	total_count?: number | null;
};

export type SnykListRepositoryAliasesResponse = {
	data?: Array<SnykRepositoryAliasesData> | null;
	jsonapi?: {
		version?: string | null;
	} | null;
	links?: SnykPaginationLinks | null;
};

export type SnykListTenantMembershipResponseData =
	Array<SnykTenantMembershipResponseDataObject>;

export type SnykLoadedPackageRiskFactor = {
	included_in_score?: boolean | null;
	links?: SnykRiskFactorLinks | null;
	name?: string | null;
	updated_at?: string | null;
	value?: boolean | null;
};

/** A .snyk-style Ignore to apply to the Test. Used to ignore known issues that should not be included in determining the Test's Outcome. */
export type SnykLocalIgnore = {
	/** When the ignore was first created. */
	created_at?: string | null;
	/** When the ignore will expire. */
	expires_at?: string | null;
	/** Dependency path to the vulnerable package to be ignored. If not provided, the ignore will apply to all packages with the given vulnerability ID. */
	path?: Array<string> | null;
	/** Reason for the ignore. */
	reason?: string | null;
	/** Skips the ignore rule if an actual fix is available. */
	skip_if_fixable?: boolean | null;
	/** The vulnerability ID of the finding to be ignored. This typically matches SnykVulnProblem.id for open source vulnerabilities. */
	vuln_id?: string | null;
};

/** Maintenance health signals for the package as a whole, based on repository-level activity. These signals reflect the overall project status. They do not represent the maintenance state of specific versions or version lines. Lifecycle describes registry publication status, while is_archived… */
export type SnykMaintenanceDetails = {
	/** Human-readable explanation of the maintenance rating */
	description?: string | null;
	/** Timestamp of the first release */
	first_release_published_at?: string | null;
	/** Number of repository forks (>= 0) */
	forks_count?: number | null;
	/** Whether the source repository is archived. This is a repository-level signal. It does not represent the maintenance state of specific versions or version lines. */
	is_archived?: boolean | null;
	/** Whether the repository is a fork */
	is_forked?: boolean | null;
	/** Latest release version string */
	latest_release_number?: string | null;
	/** Timestamp of the latest release */
	latest_release_published_at?: string | null;
	/** Package-level lifecycle status as reported by the registry. Reflects the overall package state. It does not represent the maintenance state of specific versions or version lines. */
	lifecycle?: string | null;
	/** Package-level maintenance health, reflecting how actively the package repository is being developed and updated. This applies to the project as a whole. It does not represent the maintenance state of specific versions or version lines. */
	rating?: string | null;
	/** Total number of versions published (>= 0) */
	total_versions_count?: number | null;
};

/** Reference to a managed policy. */
export type SnykManagedPolicyRef = {
	id?: SnykUuid | null;
};

/** Manually raise pull requests to fix new and existing vulnerabilities. If not specified, settings will be inherited from the Organization's integration. */
export type SnykManualRemediationPRsSettings20240531 = {
	/** Include vulnerability patches in manual pull requests. */
	is_patch_remediation_enabled?: boolean | null;
};

/** Details about the maturity level */
export type SnykMaturityLevel = {
	/** The standard by which the “maturity” value is shown. */
	format?: string | null;
	/** Exploit maturity of the vulnerability. For CVSSv3: Proof of Concept, Functional, High. For CVSSv4: Unreported, Proof of Concept, Attacked. */
	level?: string | null;
	/** Indicates if the CVSS item is primary or secondary. Clients should prefer the primary CVSS vector. */
	type?: string | null;
};

export type SnykMavenSettings = {
	mirrors?: Array<SnykMirrorRepository> | null;
	repositories?: Array<SnykPackageRepository> | null;
};

export type SnykMemberRoleRelationship = {
	data?: {
		attributes?: SnykOrgRoleAttributes | null;
		/** The Snyk ID of the organization role. */
		id?: string | null;
		type?: SnykTypes | null;
	} | null;
} | null;

/** Free-form object that may contain non-standard information. */
export type SnykMeta = Record<string, SnykJsonValue>;

export type SnykMirrorRepository = SnykPackageRepository & {
	mirror_of?: string | null;
};

/** AI model with public and private risk data */
export type SnykModelAttributes = {
	access_info?: {
		api_available?: boolean | null;
		cost_tier?: string | null;
		license_name?: string | null;
		license_type?: string | null;
		self_hostable?: boolean | null;
	} | null;
	architectures?: Array<string> | null;
	capability_assessment?: {
		/** Epoch Capabilities Index score. Omitted when unknown. */
		eci_score?: number | null;
	} | null;
	/** Maximum context window in tokens. */
	context_length?: number | null;
	/** ISO 3166-1 alpha-2 country code of the provider. */
	country_of_origin?: string | null;
	/** When the model is or was deprecated by its provider. Omitted when unknown. */
	deprecation_date?: string | null;
	/** Whether the model has risk scores. Available regardless of entitlement. */
	has_risk_assessment?: boolean | null;
	inputs?: Array<string> | null;
	/** When the model's data was last updated in Snyk's Risk Database. Omitted when unknown. */
	last_updated?: string | null;
	model_family?: string | null;
	model_type?: string | null;
	model_variant?: string | null;
	outputs?: Array<string> | null;
	/** Overall risk score. Omitted when unknown or when your tenant is not entitled to Evo Risk Intelligence. */
	overall_risk_score?: number | null;
	/** Approximate parameter count as published upstream. */
	parameters?: string | null;
	pipeline_tag?: string | null;
	/** The provider slug, e.g. openai. Filterable via the provider query parameter. */
	provider?: string | null;
	provider_name?: string | null;
	/** When the model was first published upstream. Omitted when unknown. */
	release_date?: string | null;
	/** When the model is or was retired by its provider. Omitted when unknown. */
	retirement_date?: string | null;
	risk_assessment?: Array<{
		attacker_goals?: Array<{
			/** Attacker goal name, described in `meta.risk_taxonomy`. */
			name?: string | null;
			score?: number | null;
		}> | null;
		/** Risk sub-category name, described in `meta.risk_taxonomy`. */
		name?: string | null;
		score?: number | null;
	}> | null;
	/** Whether the model's risk assessment is complete. A model can have some risk scores while its assessment is still partial. Available regardless of entitlement. */
	risk_assessment_complete?: boolean | null;
	/** The model's identifier at its source, e.g. a Hugging Face repository ID. */
	source_id?: string | null;
	source_url?: string | null;
	tasks?: Array<string> | null;
};

/** Present only when your tenant is entitled to Evo Risk Intelligence and the model has risk scores. */
export type SnykModelMeta = {
	risk_taxonomy?: SnykRiskTaxonomy | null;
};

export type SnykModelResource = {
	attributes?: SnykModelAttributes | null;
	/** The ID of the model in Snyk's Risk Database. */
	id?: string | null;
	type?: string | null;
};

export type SnykNodePackageRegistry = SnykPackageRepository & {
	scope?: string | null;
};

export type SnykNodeSettings = {
	exclude_lockfile_in_pr?: boolean | null;
	include_dev_dependencies?: boolean | null;
	registries?: Array<SnykNodePackageRegistry> | null;
	strict_out_of_sync?: boolean | null;
};

export type SnykNugetBuildArgs = {
	target_framework?: string | null;
};

export type SnykNugetSettings = {
	include_dev_dependencies?: boolean | null;
};

export type SnykOSConditionRiskFactor = {
	included_in_score?: boolean | null;
	links?: SnykRiskFactorLinks | null;
	name?: string | null;
	updated_at?: string | null;
	value?: boolean | null;
};

/** The tag for an OCI artifact inside an OCI registry. */
export type SnykOciRegistryTag = string;

/** The URL to an OCI registry. */
export type SnykOciRegistryUrl = string;

/** Operating system for container images (Go GOOS conventions) */
export type SnykOperatingSystem = string;

export type SnykOrg = {
	attributes?: SnykOrgAttributes | null;
	/** The Snyk ID of the organization. */
	id?: string | null;
	type?: SnykTypes | null;
};

export type SnykOrg20230529 = {
	attributes?: SnykOrgAttributes20230529 | null;
	/** The Snyk ID of the organization. */
	id?: string | null;
	relationships?: {
		tenant?: {
			data?: {
				id?: string | null;
				/** The type of the resource for tenant operations */
				type?: string | null;
			} | null;
		} | null;
	} | null;
	type?: SnykTypes | null;
};

export type SnykOrgAttributes = {
	/** Whether the organization permits access requests from users who are not members of the organization. */
	access_requests_enabled?: boolean | null;
	/** The time the organization was created. */
	created_at?: string | null;
	/** The Snyk ID of the group to which the organization belongs. */
	group_id?: string | null;
	/** Whether the organization is independent (that is, not part of a group). */
	is_personal?: boolean | null;
	/** The display name of the organization. */
	name?: string | null;
	/** The canonical (unique and URL-friendly) name of the organization. */
	slug?: string | null;
	/** The time the organization was last modified. */
	updated_at?: string | null;
};

export type SnykOrgAttributes20230529 = {
	/** The time the organization was created. */
	created_at?: string | null;
	/** The Snyk ID of the group to which the organization belongs. */
	group_id?: string | null;
	/** Whether the organization is independent (that is, not part of a group). */
	is_personal?: boolean | null;
	/** The display name of the organization. */
	name?: string | null;
	/** The canonical (unique and URL-friendly) name of the organization. */
	slug?: string | null;
	/** The time the organization was last modified. */
	updated_at?: string | null;
};

/** Service catalog enrichment from org-context connectors */
export type SnykOrgContext = {
	/** Parent application this service belongs to */
	application?: string | null;
	/** Identifier for this service in the catalog system */
	catalog_name?: string | null;
	/** Service category (e.g., "backend", "data-pipeline", "frontend") */
	category?: string | null;
	/** Lifecycle stage of the service (e.g., "production", "deprecated") */
	lifecycle?: string | null;
	/** Owning team or person as recorded in the service catalog */
	owner?: string | null;
	/** Human-readable display title of the service */
	title?: string | null;
};

/** The org id for the relevant project against which to run the test. */
export type SnykOrgID = string;

/** The Infrastructure as Code settings for an org. */
export type SnykOrgIacSettingsResponse = {
	attributes?: {
		/** The Infrastructure as Code custom rules settings for an org. */
		custom_rules?: {
			inherit_from_parent?: SnykInheritFromParent | null;
			is_enabled?: SnykIsEnabled | null;
			oci_registry_tag?: SnykOciRegistryTag | null;
			oci_registry_url?: SnykOciRegistryUrl | null;
			/** Contains all parents the org can inherit settings from. */
			parents?: {
				/** The Infrastructure as Code settings at the group level. */
				group?: {
					/** The Infrastructure as Code custom rules settings for a group. */
					custom_rules?: {
						is_enabled?: SnykIsEnabled | null;
						oci_registry_tag?: SnykOciRegistryTag | null;
						oci_registry_url?: SnykOciRegistryUrl | null;
					} | null;
					updated?: SnykUpdated | null;
				} | null;
			} | null;
			updated?: SnykUpdated | null;
		} | null;
	} | null;
	/** ID */
	id?: string | null;
	/** Content type */
	type?: string | null;
};

export type SnykOrgIntegrationResource = {
	id?: string | null;
	integration_type?: string | null;
	org_id?: string | null;
	type?: string | null;
};

export type SnykOrgInvitation = {
	attributes?: SnykOrgInvitationAttributes | null;
	id?: string | null;
	relationships?: {
		org?: SnykRelationship | null;
	} | null;
	type?: string | null;
};

export type SnykOrgInvitation20240621 = {
	attributes?: SnykOrgInvitationAttributes20230828 | null;
	id?: string | null;
	relationships?: {
		org?: SnykRelationship | null;
	} | null;
	type?: string | null;
};

export type SnykOrgInvitationAttributes = {
	/** The email address of the invitee. */
	email?: string | null;
	/** The active status of the invitation. is_active of true indicates that the invitation is still waiting to be accepted. Invitations are considered inactive when accepted or revoked. */
	is_active?: boolean | null;
	/** The role assigned to the invitee on acceptance. */
	role?: string | null;
};

export type SnykOrgInvitationAttributes20230828 = {
	/** The email address of the invitee. */
	email?: string | null;
	/** The active status of the invitation. is_active of true indicates that the invitation is still waiting to be accepted. Invitations are considered inactive when accepted or revoked. */
	is_active?: boolean | null;
	/** The role public ID that will be granted to to invitee on acceptance. */
	role?: string | null;
};

export type SnykOrgMembership = {
	attributes?: {
		/** The date that the org membership was created on */
		created_at?: SnykJsonValue | null;
	} | null;
	id?: string | null;
	relationships?: SnykOrgMembershipRelationships | null;
	/** Content type. */
	type?: string | null;
};

export type SnykOrgMembershipAttributes = {
	/** The time when this Org membership was created */
	created_at?: string | null;
};

export type SnykOrgMembershipOrgData = {
	data?: {
		attributes?: {
			/** The name of the organization */
			name?: string | null;
		} | null;
		id?: string | null;
		type?: string | null;
	} | null;
};

export type SnykOrgMembershipRelationships = {
	org?: SnykOrgMembershipOrgData | null;
	role?: SnykOrgMembershipRoleData | null;
	user?: SnykOrgMembershipUserData | null;
};

export type SnykOrgMembershipResponseData = Array<{
	attributes?: SnykOrgMembershipAttributes | null;
	id?: string | null;
	relationships?: SnykOrgMembershipRelationships | null;
	/** Content type */
	type?: string | null;
}>;

export type SnykOrgMembershipRoleData = {
	data?: {
		attributes?: {
			/** The name of the role */
			name?: string | null;
		} | null;
		id?: string | null;
		type?: string | null;
	} | null;
};

export type SnykOrgMembershipUserData = {
	data?: {
		attributes?: {
			/** The email of the user */
			email?: string | null;
			/** The login method of the user */
			login_method?: string | null;
			/** The name of the user */
			name?: string | null;
			/** The username of the user */
			username?: string | null;
		} | null;
		id?: string | null;
		type?: string | null;
	} | null;
};

export type SnykOrgRelationships = {
	member_role?: SnykMemberRoleRelationship | null;
};

export type SnykOrgRoleAttributes = {
	/** The display name of the organization role. */
	name?: string | null;
};

export type SnykOrgWithRelationships = {
	attributes?: SnykOrgAttributes | null;
	/** The Snyk ID of the organization. */
	id?: string | null;
	relationships?: SnykOrgRelationships | null;
	type?: SnykTypes | null;
};

export type SnykOrganizationResource = {
	/** The organization ID associated with the bulk migration. */
	id?: string | null;
	type?: string | null;
};

export type SnykOrganizationType = string;

/** Evidence which this API version is not capable of expressing. More information may be available in a newer version of this API. */
export type SnykOtherEvidence = {
	source?: string | null;
};

/** Finding locations which this API version is not capable of expressing. This location may be available in a newer version of this API. */
export type SnykOtherLocation = {
	type?: string | null;
};

/** Details about the package owner/maintainer */
export type SnykOwnerDetails = {
	/** Number of followers the package owner has on the source platform (e.g., GitHub) (>= 0) */
	followers_count?: number | null;
	/** Owner location */
	location?: string | null;
	/** Owner/maintainer name */
	name?: string | null;
	/** Number of repositories owned by the package owner on the source platform (>= 0) */
	repositories_count?: number | null;
	/** Total number of stars across all repositories owned by the package owner (>= 0) */
	total_stars?: number | null;
};

/** Dependency models a package dependency. */
export type SnykPackage = {
	/** Name is the name of the package. */
	name?: string | null;
	/** Version is the version of the named package. */
	version?: string | null;
};

/** Attributes for a package resource */
export type SnykPackageAttributes = SnykBasePackageAttributes & {
	/** The latest published version of this package */
	latest_version?: string | null;
	package_details?: SnykPackageDetails | null;
};

/** Base package details with URLs */
export type SnykPackageDetails = {
	/** Package homepage URL */
	homepage_url?: string | null;
	/** Package registry URL */
	registry_url?: string | null;
	/** Source repository URL */
	repository_url?: string | null;
};

/** Overall health assessment of the package based on multiple signals */
export type SnykPackageHealth = {
	community?: SnykCommunityDetails | null;
	/** Human-readable explanation of the overall rating */
	description?: string | null;
	maintenance?: SnykMaintenanceDetails | null;
	/** Overall health assessment of the package based on security, maintenance, community, and popularity signals */
	overall_rating?: string | null;
	popularity?: SnykPopularityDetails | null;
	security?: SnykSecurityDetails | null;
};

/** Package dependency version. Finding type: SCA */
export type SnykPackageLocation = {
	package?: SnykPackage | null;
	type?: string | null;
};

export type SnykPackageMeta = {
	/** The package’s name */
	name?: string | null;
	/** A name prefix, such as a maven group id or docker image owner */
	namespace?: string | null;
	/** The package type or protocol */
	type?: string | null;
	/** The purl of the package */
	url?: string | null;
	/** The version of the package */
	version?: string | null;
};

export type SnykPackageMeta0 = {
	/** The package’s name */
	name?: string | null;
	/** A name prefix, such as a maven group id or docker image owner */
	namespace?: string | null;
	/** The package type or protocol */
	type?: string | null;
	/** The purl of the package */
	url?: string | null;
	/** The version of the package */
	version?: string | null;
};

export type SnykPackageRepository = {
	integration_type?: string | null;
	repository?: string | null;
	type?: string | null;
	/** used for display purpose only */
	url?: string | null;
};

export type SnykPackageRepresentation = {
	package?: SnykPackageMeta | null;
};

/** Attributes for a package version resource */
export type SnykPackageVersionAttributes = SnykBasePackageAttributes & {
	/** Whether this is the latest version of the package */
	latest_version_indicator?: boolean | null;
	package_details?: SnykPackageVersionDetails | null;
	/** The specific version string of this package */
	package_version?: string | null;
	/** Package version identifier in PURL format (e.g., pkg:npm/express@4.19.2) */
	package_version_id?: string | null;
	/** Timestamp when this version was published */
	published_at?: string | null;
};

export type SnykPackageVersionDetails = SnykPackageDetails & {
	/** Direct download URL for this version */
	download_url?: string | null;
	/** Registry URL for this specific version */
	registry_version_url?: string | null;
};

export type SnykPaginatedLinks = {
	first?: SnykLinkProperty | null;
	last?: SnykLinkProperty | null;
	next?: SnykLinkProperty | null;
	prev?: SnykLinkProperty | null;
	self?: SnykLinkProperty | null;
};

/** Cursor-based pagination links */
export type SnykPaginationLinks = {
	/** Link to the first page */
	first?: string | null;
	/** Link to the next page (if available) */
	next?: string | null;
	/** Link to the previous page (if available) */
	prev?: string | null;
	/** Link to the current page */
	self?: string | null;
};

/** A group / team / individual, such as an author of a piece of software */
export type SnykParty = {
	/** An email which can be used to contact this party */
	email?: string | null;
	kind?: string | null;
	/** Name of the party */
	name?: string | null;
	/** URL or URI referring to the party, if available */
	uri?: string | null;
};

/** Indicate whether a Test passes or fails. */
export type SnykPassFail = string;

/** Identifier of the tenant to which the Personal Access Token is scoped. */
export type SnykPatTenantId = string | null;

export type SnykPermissionType = string;

export type SnykPermissionsAttributes = {
	data?: string | null;
	type?: SnykPermissionType | null;
};

/** Date/Time when the token was created */
export type SnykPersonalAccessTokenCreatedAt = string;

/** Date/Time when the token expires */
export type SnykPersonalAccessTokenExpiresAt = string;

/** The personal access token id */
export type SnykPersonalAccessTokenId = string;

/** A human-friendly name for the personal access token */
export type SnykPersonalAccessTokenLabel = string;

/** Type of the resource. */
export type SnykPersonalAccessTokenType = string;

export type SnykPhpSettings = {
	composer?: SnykComposerSettings | null;
};

/** Pin a package at a specific version. Pinning is a capability not supported by all ecosystems, which causes a transitive dependency to be pinned at a specific version with an override. For example, the `replace` go.mod directive can override package dependency constraints, forcing a specific… */
export type SnykPinPackageAdvice = {
	format?: string | null;
	package_name?: string | null;
	pin_version?: string | null;
};

export type SnykPipSettings = {
	python_version?: string | null;
};

export type SnykPipenvSettings = {
	include_dev_dependencies?: boolean | null;
};

export type SnykPlatform = string;

export type SnykPnpmBuildArgs = {
	pnpm_workspace_root?: string | null;
};

export type SnykPoetrySettings = {
	include_dev_dependencies?: boolean | null;
};

export type SnykPolicyActionIgnore = {
	data?: SnykPolicyActionIgnoreData | null;
};

export type SnykPolicyActionIgnoreData =
	| SnykPolicyActionIgnoreDataWontFix
	| SnykPolicyActionIgnoreDataTemporaryIgnore
	| SnykPolicyActionIgnoreDataNotVulnerable;

export type SnykPolicyActionIgnoreDataNotVulnerable = {
	expires?: string | null;
	ignore_type?: string | null;
	reason?: string | null;
};

export type SnykPolicyActionIgnoreDataTemporaryIgnore = {
	expires?: string | null;
	ignore_type?: string | null;
	reason?: string | null;
};

export type SnykPolicyActionIgnoreDataWontFix = {
	expires?: string | null;
	ignore_type?: string | null;
	reason?: string | null;
};

export type SnykPolicyActionIgnoreData0 = {
	expires?: string | null;
	ignore_type?: string | null;
	reason?: string | null;
};

export type SnykPolicyActionIgnore0 = {
	data?: SnykPolicyActionIgnoreData0 | null;
};

/** A component policy, an overall policy is made up of one or more component policies combined in various ways. */
export type SnykPolicyComponent = {
	name?: string | null;
	policy?: Record<string, SnykJsonValue> | null;
	sub_policies?: Array<Record<string, SnykJsonValue>> | null;
	type?: string | null;
};

export type SnykPolicyEventAttributes = {
	changes?: SnykPolicyEventChanges | null;
	comment?: string | null;
	created_at?: string | null;
	created_by?: SnykPrincipal | null;
	type?: SnykPolicyEventType | null;
};

export type SnykPolicyEventChanges = {
	new_action?: SnykPolicyActionIgnore0 | null;
	new_conditions_group?: SnykPolicyResponseConditionsGroup | null;
	new_name?: string | null;
	new_review?: SnykPolicyReview | null;
	old_action?: SnykPolicyActionIgnore0 | null;
	old_conditions_group?: SnykPolicyResponseConditionsGroup | null;
	old_name?: string | null;
	old_review?: SnykPolicyReview | null;
};

export type SnykPolicyEventResponse = {
	attributes?: SnykPolicyEventAttributes | null;
	/** A unique identifier for this event. */
	id?: string | null;
	type?: string | null;
};

export type SnykPolicyEventType = string;

/** Prior attribute values and the reason they were modified. */
export type SnykPolicyModification = {
	/** A JSON Pointer (RFC 6901) reference to the modified value, relative to the top-level attributes of the same Finding. */
	pointer?: string | null;
	/** Policy which modified the finding, if available. */
	policy?: SnykPolicyRef | null;
	/** The prior value at the referenced pointer. */
	prior?: SnykJsonValue | null;
	/** A human-readable explanation for why the value was modified. */
	reason?: string | null;
};

/** Reference to a single policy. */
export type SnykPolicyRef = string | SnykManagedPolicyRef;

/** A set of local and/or managed policies. */
export type SnykPolicyRefSet = {
	ids?: Array<SnykUuid> | null;
	local_policy?: boolean | null;
};

export type SnykPolicyResponse = {
	attributes?: SnykPolicyResponseAttributes | null;
	/** A unique identifier for this particular occurrence of the policy. */
	id?: string | null;
	type?: string | null;
};

export type SnykPolicyResponseAttributes = {
	action?: SnykPolicyActionIgnore | null;
	action_type?: string | null;
	conditions_group?: SnykPolicyResponseConditionsGroup | null;
	created_at?: string | null;
	created_by?: SnykPrincipal | null;
	name?: string | null;
	review?: SnykPolicyReview | null;
	updated_at?: string | null;
};

export type SnykPolicyResponseCondition = {
	/** field refers to the type of identifier used in the condition of the policy: - `snyk/asset/finding/v1` : identity of the finding scoped to a Snyk asset (e.g. a repository). - `snyk-id` (Closed Beta) : the Snyk ID of the Open Source vulnerability or license issue. - `asset-id` (Closed Beta) : the… */
	field?: string | null;
	/** Operator for the field to value matching. Currently only 'includes' is supported. */
	operator?: string | null;
	/** The value of the field to match on. */
	value?: string | null;
};

/** The conditions of an org-level policy. A Snyk Code consistent ignore has one `snyk/asset/finding/v1` condition. An Open Source consistent ignore (Closed Beta) has one `snyk-id` condition and one `asset-id` condition. */
export type SnykPolicyResponseConditionsGroup = {
	conditions?: Array<SnykPolicyResponseCondition> | null;
	/** The logical operator for the policy condition. Currently only 'and' is supported. */
	logical_operator?: string | null;
};

/** Review status. */
export type SnykPolicyReview = string;

/** JSON:API data for any asset type (polymorphic) */
export type SnykPolymorphicAssetData = {
	attributes?:
		| (
				| SnykContainerImageAttributesResponse
				| SnykSbomAttributesResponse
				| SnykRepositoryAttributesResponse
				| SnykIncubatingAttributesResponse
		  )
		| null;
	/** The unique identifier of the asset */
	id?: string | null;
	/** Self-referencing link */
	links?: {
		/** Link to the current resource */
		self?: string | null;
	} | null;
	/** JSON:API relationships linking to related resources */
	relationships?: {
		/** Link to the asset's related projects */
		projects?: {
			links?: {
				/** URL to the related projects endpoint */
				related?: string | null;
			} | null;
		} | null;
		/** Link to the asset's related targets */
		targets?: {
			links?: {
				/** URL to the related targets endpoint */
				related?: string | null;
			} | null;
		} | null;
	} | null;
	type?: SnykAssetType | null;
};

/** Popularity signals for the package */
export type SnykPopularityDetails = {
	/** Number of packages that depend on this package (>= 0) */
	dependent_packages_count?: number | null;
	/** Number of repositories that depend on this package (>= 0) */
	dependent_repos_count?: number | null;
	/** Human-readable explanation of the popularity rating */
	description?: string | null;
	/** Download count (>= 0) */
	downloads?: number | null;
	/** Popularity rating based on downloads and ecosystem usage */
	rating?: string | null;
};

export type SnykPrincipal = {
	/** The kind of actor that created the policy. "snyk_user" is a Snyk identity; "external_user" indicates an external (e.g. SCM) actor. */
	actor_source?: string | null;
	email?: string | null;
	/** The identifier of the actor within the external provider. Present only when the policy was created by an external actor; absent for Snyk users. */
	external_id?: string | null;
	/** The Snyk ID corresponding to this user or service account that created the policy */
	id?: string | null;
	/** Name of the user or service account that created the policy */
	name?: string | null;
	/** The external provider through which the actor created the policy. Present only when the policy was created by an external actor; absent for Snyk users. */
	origin?: string | null;
};

export type SnykPrincipal20240422 = {
	attributes?:
		| (SnykUser20240422 | SnykServiceAccount20240422 | SnykAppInstance)
		| null;
	/** The Snyk ID corresponding to this user, service account or app */
	id?: string | null;
	/** Content type. */
	type?: string | null;
};

export type SnykPrivateRegistryIntegration = {
	/** When this integration was created */
	created_at?: string | null;
	/** The unique identifier for the ecosystem integration */
	id?: string | null;
	/** The type of integration (e.g., 'artifactory', 'nexus-private-repo') */
	integration_type?: string | null;
	/** Array of full, publicly-accessible URLs (e.g. Go module proxy URLs) for this integration. Set this field to undefined, an empty array, or omit it to delete the integration. */
	urls?: Array<string> | null;
};

export type SnykPrivateRegistrySettings = {
	integrations?: Array<SnykPrivateRegistryIntegration> | null;
};

export type SnykProblem = {
	/** When this problem was disclosed to the public. */
	disclosed_at?: string | null;
	/** When this problem was first discovered. */
	discovered_at?: string | null;
	id?: string | null;
	source?: string | null;
	type?: SnykProblemTypeDef | null;
	/** When this problem was last updated. */
	updated_at?: string | null;
	/** An optional URL for this problem. */
	url?: string | null;
};

export type SnykProblem3 = {
	/** When this problem was disclosed to the public. */
	disclosed_at?: string | null;
	/** When this problem was first discovered. */
	discovered_at?: string | null;
	id?: string | null;
	source?: string | null;
	/** When this problem was last updated. */
	updated_at?: string | null;
	/** An optional URL for this problem. */
	url?: string | null;
};

export type SnykProblemTypeDef = string;

export type SnykProjectAttributes = {
	build_args?:
		| (
				| SnykYarnBuildArgs
				| SnykContainerBuildArgs
				| SnykNugetBuildArgs
				| SnykPnpmBuildArgs
				| SnykUvBuildArgs
		  )
		| null;
	business_criticality?: Array<string> | null;
	/** The date that the project was created on */
	created?: string | null;
	environment?: Array<string> | null;
	lifecycle?: Array<string> | null;
	/** Project name. */
	name?: string | null;
	/** The origin the project was added from. */
	origin?: string | null;
	/** The name of the integration profile the project's target was imported through. Returned only when retrieving a single project, and only when the org has multiple accounts enabled for the project's integration type and that integration has a profile name. */
	profile_name?: string | null;
	/** Whether the project is read-only */
	read_only?: boolean | null;
	settings?: SnykProjectSettings20240531 | null;
	/** Describes if a project is currently monitored or it is de-activated. */
	status?: string | null;
	tags?: Array<{
		key?: string | null;
		value?: string | null;
	}> | null;
	/** Path within the target to identify a specific file/directory/image etc. when scanning just part of the target, and not the entity. */
	target_file?: string | null;
	/** The additional information required to resolve which revision of the resource should be scanned. */
	target_reference?: string | null;
	/** Dotnet Target, for relevant projects */
	target_runtime?: string | null;
	/** The package manager of the project. */
	type?: string | null;
};

/** The relevant commit sha for the project against which the test was run. */
export type SnykProjectCommitSha = string;

/** The relevant uuid for the project against which to run the test. */
export type SnykProjectID = string;

export type SnykProjectMeta = {
	/** The time the project was imported */
	imported?: string | null;
	/** The sum of critical severity issues of the project */
	issues_critical_count?: number | null;
	/** The sum of high severity issues of the project */
	issues_high_count?: number | null;
	/** The sum of low severity issues of the project */
	issues_low_count?: number | null;
	/** The sum of medium severity issues of the project */
	issues_medium_count?: number | null;
	/** The time the project was last tested */
	last_tested_at?: string | null;
};

export type SnykProjectOfCollection = {
	id?: string | null;
	meta?: SnykProjectMeta | null;
	relationships?: {
		target?: {
			data?: {
				/** ID of the target that owns the project */
				id?: string | null;
				type?: string | null;
			} | null;
		} | null;
	} | null;
	type?: SnykTypes | null;
};

/** Attributes of the project resource */
export type SnykProjectRelationshipAttributes = {
	base_image_remediation?: SnykBaseImageRemediation | null;
	/** Indicates whether this project is the canonical project for its target_file. Projects are grouped by target_file, and within each group, the project with the most recent snapshot_created_at timestamp is marked as canonical. This canonical project is used for computing vulnerability counts for… */
	is_canonical?: boolean | null;
	/** Issue counts by severity */
	issues?: {
		/** Count of critical severity issues */
		critical?: number | null;
		/** Count of high severity issues */
		high?: number | null;
		/** Count of low severity issues */
		low?: number | null;
		/** Count of medium severity issues */
		medium?: number | null;
	} | null;
	/** Timestamp when the monitor was created */
	monitor_created_at?: string | null;
	/** The ID of the monitor associated with this project */
	monitor_id?: string | null;
	/** The ID of the organization that owns this project */
	org_id?: string | null;
	/** Type of the project (e.g., npm, maven) */
	project_type?: string | null;
	/** The calculated risk score for this project */
	risk_score?: number | null;
	/** Timestamp when the snapshot was created */
	snapshot_created_at?: string | null;
	/** The ID of the snapshot */
	snapshot_id?: string | null;
	/** Path to the manifest file */
	target_file?: string | null;
	/** The ID of the target this project belongs to */
	target_id?: string | null;
	/** Origin of the target (e.g., github, gitlab) */
	target_origin?: string | null;
	/** The target reference (e.g., branch name) */
	target_ref?: string | null;
};

/** Full project resource with attributes */
export type SnykProjectRelationshipData = {
	attributes?: SnykProjectRelationshipAttributes | null;
	/** The unique identifier of the project */
	id?: string | null;
	/** The JSON:API resource type. */
	type?: string | null;
};

/** Response containing linked projects with full attributes */
export type SnykProjectRelationshipListResponse = {
	data?: Array<SnykProjectRelationshipData> | null;
	jsonapi?: SnykJsonApiVersion | null;
	links?: SnykRelationshipLinks | null;
};

export type SnykProjectRelationships = {
	importer?: SnykRelationship | null;
	organization?: SnykRelationship | null;
	owner?: SnykRelationship | null;
	target?: (SnykRelationship | SnykProjectRelationshipsTarget) | null;
};

export type SnykProjectRelationshipsTarget = {
	data?: {
		attributes?: {
			/** The human readable name that represents this target. These are generated based on the provided properties, and the source. */
			display_name?: string | null;
			/** The URL for the resource. Snyk does not use it to identify the target, since it can change outside Snyk; only integrations that send it (currently the CLI) fill it in. */
			url?: string | null;
		} | null;
		/** The Resource ID. */
		id?: string | null;
		meta?: {
			/** A collection of properties regarding integration data */
			integration_data?: Record<string, SnykJsonValue> | null;
		} | null;
		/** The Resource type. */
		type?: string | null;
	} | null;
	links?: SnykRelatedLink | null;
};

export type SnykProjectSettings20240531 = {
	auto_dependency_upgrade?: SnykAutoDependencyUpgradeSettings20240531 | null;
	auto_remediation_prs?: SnykAutoRemediationPRsSettings20240531 | null;
	manual_remediation_prs?: SnykManualRemediationPRsSettings20240531 | null;
	pull_request_assignment?: SnykPullRequestAssignmentSettings20240531 | null;
	pull_requests?: SnykPullRequestsSettings20240531 | null;
	recurring_tests?: SnykRecurringTestsSettings | null;
};

export type SnykProjectSettingsData = {
	attributes?: {
		is_active?: SnykIsActive | null;
		severity_threshold?: SnykSeverityThreshold | null;
		target_channel_id?: SnykTargetChannelId | null;
		target_channel_name?: SnykTargetChannelName | null;
		/** The target file name for the project. */
		target_project_name?: string | null;
	} | null;
	id?: SnykUuid | null;
	type?: string | null;
};

/** Whether the project containing an issue is currently monitored (active) or deactivated (inactive). */
export type SnykProjectStatus = string;

/** Categorized base image upgrade recommendations */
export type SnykProposedBaseImages = {
	alternative_upgrade?: Array<SnykImageInfo> | null;
	major_upgrade?: Array<SnykImageInfo> | null;
	minor_upgrade?: Array<SnykImageInfo> | null;
};

/** A provenance attestation describing how a container image manifest was built */
export type SnykProvenanceAttestation = {
	/** Git commit of the build config that produced the image */
	build_config_commit?: string | null;
	/** When the build started */
	build_started_at?: string | null;
	/** Build type URI identifying the build definition format */
	build_type?: string | null;
	/** Identity of the builder that produced the attestation */
	builder_id?: string | null;
	dockerfile_metadata?: SnykDockerfileMetadata | null;
	/** Manifest digest of the image this attestation attests */
	manifest_digest?: string | null;
	/** URI of the repository hosting the build config */
	repository_uri?: string | null;
	/** Digest of the attestation manifest descriptor itself */
	source_attestation_digest?: string | null;
};

export type SnykPublicApp = {
	attributes?: SnykPublicAppAttributes0 | null;
	id?: SnykId | null;
	links?: SnykLinks | null;
	type?: SnykType | null;
};

export type SnykPublicAppAttributes = {
	client_id?: SnykUuid | null;
	context?: SnykContext | null;
	name?: SnykAppName | null;
	scopes?: SnykScopes | null;
};

export type SnykPublicAppAttributes0 = {
	client_id?: SnykClientId0 | null;
	context?: SnykContext | null;
	name?: SnykAppName | null;
	scopes?: SnykScopes | null;
};

export type SnykPublicAppData = {
	attributes?: SnykPublicAppAttributes | null;
	id?: SnykUuid | null;
	links?: SnykLinks | null;
	type?: SnykType | null;
};

export type SnykPublicFacingRiskFactor = {
	included_in_score?: boolean | null;
	links?: SnykRiskFactorLinks | null;
	name?: string | null;
	updated_at?: string | null;
	value?: boolean | null;
};

export type SnykPublicTarget = {
	attributes?: {
		/** The creation date of the target */
		created_at?: string | null;
		/** The human readable name that represents this target. These are generated based on the provided properties, and the source. */
		display_name?: string | null;
		/** If the target is private, or publicly accessible */
		is_private?: boolean | null;
		/** The URL for the resource. */
		url?: string | null;
	} | null;
	/** The id of this target */
	id?: string | null;
	relationships?: {
		/** The configured integration which this target relates to */
		integration?: {
			data?: {
				attributes?: {
					/** The human readable name for this type of integration */
					integration_type?: string | null;
				} | null;
				id?: string | null;
				/** Content type. */
				type?: string | null;
			} | null;
		} | null;
		/** The organization which owns this target */
		organization?: {
			data?: {
				id?: string | null;
				/** Content type. */
				type?: string | null;
			} | null;
		} | null;
	} | null;
	/** Content type. */
	type?: string | null;
};

/** Automatically assign pull requests created by Snyk (limited to private repos). If not specified, settings will be inherited from the Organization's integration. */
export type SnykPullRequestAssignmentSettings20240531 = {
	/** Manually specify users to assign (and all will be assigned). */
	assignees?: Array<string> | null;
	/** Automatically assign pull requests created by Snyk. */
	is_enabled?: boolean | null;
	/** Automatically assign the last user to change the manifest file ("auto"), or manually specify a list of users ("manual"). */
	type?: string | null;
};

export type SnykPullRequestTemplateAttributes = {
	/** The commit message that will be used when the pull request is created */
	commit_message?: string | null;
	/** The description of the pull request */
	description?: string | null;
	/** Specify a title for the pull request */
	title?: string | null;
};

/** Settings which describe how pull requests for a project are tested. */
export type SnykPullRequestsSettings20240531 = {
	/** Only fail when the issues found have a fix available. */
	fail_only_for_issues_with_fix?: boolean | null;
	/** Test pull requests for vulnerabilities. If this value is unset, the setting is inherited from the org default. */
	is_enabled?: boolean | null;
	/** Fail if the project has any issues ("all"), or fail if a PR is introducing a new dependency with issues ("only_new"). If this value is unset, the setting is inherited from the org default. */
	policy?: string | null;
	/** Only fail for issues greater than or equal to the specified severity. If this value is unset, the setting is inherited from the org default. */
	severity_threshold?: string | null;
};

export type SnykPullRequsetTemplateId = string;

export type SnykPurlIssuesMeta = {
	errors?: Array<SnykError> | null;
	/** Package metadata and checksum validation results, keyed by PURL. Keys must be valid Package URLs (e.g., "pkg:maven/com.example/foo@1.0.0"). */
	packages?: Record<
		string,
		{
			match?: SnykChecksumValidationMeta | null;
			package?: SnykPackageMeta0 | null;
		}
	> | null;
};

export type SnykPythonSettings = {
	pip?: SnykPipSettings | null;
	pipenv?: SnykPipenvSettings | null;
	poetry?: SnykPoetrySettings | null;
};

/** Rating represents qualitative metrics on a finding. */
export type SnykRating = {
	/** Severity level of the finding. */
	severity?: SnykSeverity | null;
};

/** Indicate the reachability signals as additional evidence for the finding. */
export type SnykReachabilityEvidence = {
	/** Paths by which the vulnerable code can be reached. Includes the name of the function, the path through the source code that reaches the function, and the location at which the vulnerable function is called. */
	paths?: Array<SnykReachablePath> | null;
	reachability?: SnykReachabilityType | null;
	source?: string | null;
};

/** Represent various reachability filters available for findings. */
export type SnykReachabilityFilter = string;

/** Reachability enum for reachability signal. */
export type SnykReachabilityType = string;

/** ReachablePath represents the paths to a vulnerable function. */
export type SnykReachablePath = {
	/** Paths in code bundle that call the vulnerable function. */
	call_paths?: Array<string> | null;
	/** Vulnerable function name. */
	function_name?: string | null;
	/** Location in a file where the vulnerability can be found. */
	location?: SnykFileRegion | null;
};

export type SnykReadTenantMembershipResponseRelationships = {
	role?: SnykTenantMembershipTenantRoleRelationshipFull | null;
	tenant?: SnykTenantMembershipTenantRelationshipFull | null;
	user?: SnykTenantMembershipUserRelationshipFullWithMeta | null;
};

/** Settings which describe how recurring tests are run for a project. */
export type SnykRecurringTestsSettings = {
	/** Test frequency of a project. Also controls when automated PRs may be created. */
	frequency?: string | null;
};

/** List of allowed redirect URIs (OAuth callbacks) where Snyk will redirect users after authorization. These are URLs controlled by your application that Snyk will send the user to after they authorize your app. The redirect URI used in your authorization request must exactly match one of the URIs… */
export type SnykRedirectUris = Array<string>;

export type SnykRelatedLink = {
	related?: SnykLinkProperty | null;
};

export type SnykRelationship = {
	data?: {
		id?: string | null;
		/** Type of the related resource */
		type?: string | null;
	} | null;
	links?: SnykRelatedLink | null;
	meta?: SnykMeta | null;
};

/** Links for relationship endpoint responses (combines relationship + pagination links) */
export type SnykRelationshipLinks = SnykJsonApiLinks & SnykPaginationLinks;

export type SnykRelationshipObjectToOne = {
	data?: SnykRelationshipObjectToOneData | null;
};

export type SnykRelationshipObjectToOneData = {
	id?: string | null;
	type?: string | null;
};

export type SnykRemedy3 = {
	/** A markdown-formatted optional description of this remedy. */
	description?: string | null;
	details?: {
		/** A minimum version to upgrade to in order to remedy the issue. */
		upgrade_package?: string | null;
	} | null;
	/** The type of the remedy. Always ‘indeterminate’. */
	type?: string | null;
};

export type SnykRepositoryAliasItemAttributes = {
	/** The alias URL on the canonical document */
	new_url?: string | null;
	/** The primary URL of the canonical document */
	url?: string | null;
};

export type SnykRepositoryAliasesData = {
	attributes?: SnykRepositoryAliasItemAttributes | null;
	/** The _id of the canonical reference document in the asset-reference collection */
	id?: string | null;
	type?: string | null;
};

export type SnykRepositoryAttributesResponse = SnykAssetBaseAttributes &
	SnykRepositoryCommonFields;

/** Attributes specific to repository assets. */
export type SnykRepositoryCommonFields = {
	/** Whether the repository is archived */
	archived?: boolean | null;
	/** The repository branch that this asset represents */
	branch?: string | null;
	/** Default branch name */
	default_branch_name?: string | null;
	/** Optional repository description */
	description?: string | null;
	/** Whether the repository is a fork */
	fork?: boolean | null;
	/** Whether the repository is empty */
	is_empty?: boolean | null;
	/** Whether the repository is a personal repository */
	is_personal?: boolean | null;
	/** Programming languages detected in the repository */
	languages?: Array<SnykRepositoryLanguage> | null;
	/** When the repository was last synced from the SCM */
	last_sync?: string | null;
	org_context?: SnykOrgContext | null;
	/** When code was last pushed to the repository */
	pushed_at?: string | null;
	/** Most recent revision for this repository asset; for git, the commit SHA */
	revision?: string | null;
	/** SCM-specific identifier (GitHub numeric ID, GitLab project ID, etc.) */
	scm_id?: string | null;
	/** Labels derived from the SCM, such as GitHub custom properties */
	scm_labels?: Array<string> | null;
	/** SCM organization name */
	scm_organization?: string | null;
	/** SCM project name */
	scm_project?: string | null;
	/** SCM source, differentiating between providers and instances (e.g. github) */
	scm_source?: string | null;
	/** Broad SCM category, regardless of instance (e.g. github-enterprise, gitlab) */
	scm_type?: string | null;
	/** Repository topics/tags */
	topics?: Array<string> | null;
	/** Web browse URL of the repository (natural key, unique per tenant) */
	url?: string | null;
	/** Repository visibility */
	visibility?: string | null;
};

/** A repository with its matching tags grouped together */
export type SnykRepositoryGroup = {
	/** The repository name */
	repository?: string | null;
	tags?: Array<SnykImageTag> | null;
};

/** Programming language detected in a repository */
export type SnykRepositoryLanguage = {
	/** Number of bytes of code in this language */
	byte_count?: number | null;
	/** Language name */
	name?: string | null;
};

/** An optional field recording when and via what means an issue was resolved, if it was resolved. Resolved issues are retained for XX days. */
export type SnykResolution = {
	/** Optional details about the resolution. Used by Snyk Cloud so far. */
	details?: string | null;
	/** The time when this issue was resolved. */
	resolved_at?: string | null;
	type?: SnykResolutionTypeDef | null;
};

export type SnykResolutionTypeDef = string;

export type SnykResourceAttributes = {
	/** When the resource was first recorded */
	created_at?: string | null;
	deleted_at?: string | null;
	/** Computed hash value for the resource based on its attributes */
	hash?: string | null;
	is_managed?: boolean | null;
	kind?: SnykResourceKind | null;
	/** Physical location (AWS region) */
	location?: string | null;
	/** Human friendly resource name */
	name?: string | null;
	/** Resource namespace (AWS region) */
	namespace?: string | null;
	/** ID of the physical resource from the cloud provider (AWS ARN, if available) */
	native_id?: string | null;
	/** Resource platform: aws */
	platform?: string | null;
	relationships?: Record<string, SnykJsonValue> | null;
	removed_at?: string | null;
	/** Unique ID for the resource */
	resource_id?: string | null;
	/** Terraform resource type */
	resource_type?: string | null;
	/** Increment for each change to a resource */
	revision?: number | null;
	schema_version?: string | null;
	source_location?: Array<Record<string, SnykJsonValue>> | null;
	/** Terraform state attributes */
	state?: Record<string, SnykJsonValue> | null;
	/** Resource tags from the cloud provider */
	tags?: Record<string, SnykJsonValue> | null;
	/** When the resource was last updated */
	updated_at?: string | null;
};

/** Kind of resource: cloud */
export type SnykResourceKind = string;

export type SnykResourcePath = string;

/** An object that contains an opaque identifying string. */
export type SnykResourcePathRepresentation = {
	resource_path?: SnykResourcePath | null;
};

/** Resource relationships */
export type SnykResourceRelationships = Record<string, SnykJsonValue>;

/** Risk prioritization information for an issue */
export type SnykRisk = {
	/** Risk factors identified for an issue */
	factors?: Array<SnykRiskFactor> | null;
	score?: SnykRiskScore | null;
};

export type SnykRiskAttackerGoal = {
	description?: string | null;
	display_name?: string | null;
	/** Matches the `risk_assessment` attacker goal name. */
	name?: string | null;
	/** External framework references (e.g. OWASP LLM, NIST, MITRE ATLAS) keyed by framework. */
	taxonomy_mappings?: Record<string, Array<string>> | null;
};

export type SnykRiskCategory = {
	description?: string | null;
	display_name?: string | null;
	name?: string | null;
	sub_categories?: Array<SnykRiskSubCategory> | null;
};

export type SnykRiskFactor =
	| SnykDeployedRiskFactor
	| SnykOSConditionRiskFactor
	| SnykPublicFacingRiskFactor
	| SnykLoadedPackageRiskFactor;

export type SnykRiskFactorLinks = {
	evidence?: SnykLinkProperty | null;
};

/** Risk prioritization score based on an analysis model */
export type SnykRiskScore = {
	/** Risk scoring model used to calculate the score value */
	model?: string | null;
	updated_at?: string | null;
	/** Risk score value, which may be used for overall prioritization */
	value?: number | null;
};

export type SnykRiskSubCategory = {
	attacker_goals?: Array<SnykRiskAttackerGoal> | null;
	description?: string | null;
	display_name?: string | null;
	/** Matches the `risk_assessment` name. */
	name?: string | null;
};

/** The risk taxonomy in Snyk's Risk Database. Describes the sub-category and attacker goal names scored in `risk_assessment`. Every level is ordered by name. Returned only when your tenant is entitled to Evo Risk Intelligence and there are risk scores in the response. */
export type SnykRiskTaxonomy = {
	categories?: Array<SnykRiskCategory> | null;
};

/** Root filesystem information with ordered layer diff IDs. Each diff_id is a SHA256 digest of the uncompressed layer content. */
export type SnykRootFs = {
	/** Diff IDs for each layer (SHA256 of uncompressed content) */
	diff_ids?: Array<string> | null;
	/** Root filesystem type (e.g., "layers") */
	type?: string | null;
};

/** Timestamp when the rule extension was created */
export type SnykRuleExtensionCreatedAt = string;

/** The description for a rule extension to provide extra details on why it is safe to assume issues for this rule have been sanitized */
export type SnykRuleExtensionDescription = string;

/** Timestamp when the rule extension was published */
export type SnykRuleExtensionPublishedAt = string | null;

/** User ID of the user who published the rule extension */
export type SnykRuleExtensionPublishedBy = string | null;

/** The type identifier for the "rule_extensions" resource. */
export type SnykRuleExtensionRequestType = string;

/** The status for a rule extension. Rule extensions in draft do not apply to any analysis test until published */
export type SnykRuleExtensionStatus = string;

/** Timestamp when the rule extension was last updated */
export type SnykRuleExtensionUpdatedAt = string;

export type SnykSSOConnection = {
	attributes?: SnykSSOConnectionAttributes | null;
	id?: string | null;
	/** Content type. */
	type?: string | null;
};

export type SnykSSOConnectionAttributes = {
	/** The display name of the sso connection. */
	name?: string | null;
};

export type SnykSastEnablement = {
	attributes?: {
		autofix_enabled?: boolean | null;
		/** Whether Snyk Code applies file exclusions from .snyk. Defaults to true when unset. */
		dot_snyk_file_excludes_enabled?: boolean | null;
		sast_enabled?: boolean | null;
	} | null;
	id?: string | null;
	type?: string | null;
};

export type SnykSastRuleExtensionConfiguration = {
	rule_keys?: SnykSastRuleExtensionRuleKeys | null;
	type?: SnykSastRuleExtensionConfigurationType | null;
};

/** The type of the SAST rule extension configuration determines the Snyk SAST analysis behavior against the input fully qualified name. */
export type SnykSastRuleExtensionConfigurationType = string;

/** The fully qualified name of a function that performs sanitization in your codebase. Should Snyk SAST analysis detect this function being used, issues for the given rule will not be raised. */
export type SnykSastRuleExtensionFullyQualifiedName = string;

/** Unique identifier for a SAST rule extension */
export type SnykSastRuleExtensionId = string;

/** The kind of SAST rule extension. */
export type SnykSastRuleExtensionKind = string;

export type SnykSastRuleExtensionResponse = {
	attributes?: SnykSastRuleExtensionResponseAttributes | null;
	id?: SnykSastRuleExtensionId | null;
	type?: SnykRuleExtensionRequestType | null;
};

export type SnykSastRuleExtensionResponseAttributes = {
	configuration?: SnykSastRuleExtensionConfiguration | null;
	/** Timestamp when the SAST rule extension was created */
	created_at?: string | null;
	/** User ID of the user who created the SAST rule extension */
	created_by?: string | null;
	description?: SnykRuleExtensionDescription | null;
	kind?: SnykSastRuleExtensionKind | null;
	/** Timestamp when the SAST rule extension was published */
	published_at?: string | null;
	/** User ID of the user who published the SAST rule extension */
	published_by?: string | null;
	signature?: SnykSastRuleExtensionSignature | null;
	status?: SnykRuleExtensionStatus | null;
	/** Timestamp when the SAST rule extension was last updated */
	updated_at?: string | null;
	/** User ID of the user who last updated the SAST rule extension */
	updated_by?: string | null;
};

export type SnykSastRuleExtensionResponseBody = {
	data?: SnykSastRuleExtensionResponse | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykSelfLink | null;
};

/** Array of rule keys that the SAST rule extension applies to. */
export type SnykSastRuleExtensionRuleKeys = Array<string>;

export type SnykSastRuleExtensionSignature = {
	fully_qualified_name?: SnykSastRuleExtensionFullyQualifiedName | null;
};

/** The type of the SAST rule extensions determine the Snyk SAST analysis behavior against the input fully qualified name. */
export type SnykSastRuleExtensionTypes = string;

export type SnykSastRuleExtensionsResponse =
	Array<SnykSastRuleExtensionResponse>;

export type SnykSastRuleExtensionsResponseBody = {
	data?: SnykSastRuleExtensionsResponse | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykLinks | null;
};

/** Scan configuration parameters for the SAST scanner. */
export type SnykSastScanConfigurationV2 = {
	/** File Patterns to include in the scan. Elements must be less than 256 characters. */
	file_patterns?: Array<SnykString256> | null;
};

export type SnykSastTestChangeItem = {
	/** The relative path to the primary file associated with the finding */
	file_path?: string | null;
	location?: SnykSastTestChangeItemLocation | null;
	/** The calculated priority score for the finding, indicating its relative importance. Scores range from 0 to 1000. */
	priority_score?: number | null;
	/** The SARIF result.ruleId for the finding, in the format "<language>/<short_rule_name>" (e.g. "javascript/XSS"). The language prefix can be stripped by the consumer to derive the short rule name. */
	rule_id?: string | null;
	/** Severity level of the issue. */
	severity?: string | null;
};

/** Code region where the finding was found. */
export type SnykSastTestChangeItemLocation = {
	end_column?: number | null;
	end_line?: number | null;
	start_column?: number | null;
	start_line?: number | null;
};

export type SnykSastTestResponseBody = {
	data?: SnykTestResource | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykSelfLink | null;
};

export type SnykSastTestResultsAddedFindings = {
	/** Details of the findings added. */
	changes?: Array<SnykSastTestChangeItem> | null;
	/** The total number of findings added as a result of the rule extension. */
	count?: number | null;
};

export type SnykSastTestResultsData = {
	attributes?: SnykSastTestResultsDataAttributes | null;
	/** The test id of the resource. */
	id?: string | null;
	type?: SnykTestResultsType | null;
};

export type SnykSastTestResultsDataAttributes = {
	added_findings?: SnykSastTestResultsAddedFindings | null;
	fully_qualified_name?: SnykSastRuleExtensionFullyQualifiedName | null;
	org_id?: SnykOrgID | null;
	project_commit_sha?: SnykProjectCommitSha | null;
	project_id?: SnykProjectID | null;
	removed_findings?: SnykSastTestResultsRemovedFindings | null;
	rule_keys?: SnykTestRuleKeys | null;
	/** The total number of findings added and removed as a result of the rule extension. */
	total_count?: number | null;
	type?: SnykSastRuleExtensionTypes | null;
};

export type SnykSastTestResultsRemovedFindings = {
	/** Details of the findings removed. */
	changes?: Array<SnykSastTestChangeItem> | null;
	/** The total number of findings removed as a result of the rule extension. */
	count?: number | null;
};

export type SnykSastTestResultsResponseBody = {
	data?: SnykSastTestResultsData | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykSelfLink | null;
};

export type SnykSbomAttributesResponse = SnykAssetBaseAttributes & {
	authors?: Array<SnykParty> | null;
	component?: SnykComponent | null;
	/** Document UID (CycloneDX serialNumber, SPDX documentNamespace) */
	document_uid?: string | null;
	/** CycloneDX `version`, null for SPDX */
	document_version?: number | null;
	/** SBOM file path */
	file_path?: string | null;
	/** Integrity hash of the SBOM document */
	integrity_hash?: string | null;
	/** Lifecycles, e.x. one of cyclonedx.model.lifecycle.LifecyclePhase ('design', 'pre-build', etc) */
	lifecycles?: Array<string> | null;
	/** When the SBOM was generated, ISO 8601 format. Can be distinct from created_at */
	sbom_created_at?: string | null;
	/** SBOM standard / format used to generate this asset */
	sbom_standard?: string | null;
	/** Serialization format used to encode this asset */
	serialization?: string | null;
	/** SBOM spec version as provided, for example 1.6, 2.3, 3.0.1. */
	spec_version?: string | null;
	tools?: Array<SnykTool> | null;
};

export type SnykSbomDocument = Record<string, SnykJsonValue>;

/** Scan configuration parameters for the SCA scanner. */
export type SnykScaScanConfigurationV2 = Record<string, SnykJsonValue>;

/** Scan attributes */
export type SnykScanAttributes = {
	/** When the scan was created */
	created_at?: string | null;
	deleted_at?: string | null;
	/** Environment ID */
	environment_id?: string | null;
	/** Error message if the scan failed */
	error?: string | null;
	/** When the scan finished */
	finished_at?: string | null;
	/** Scan kind */
	kind?: string | null;
	options?: Record<string, SnykJsonValue> | null;
	/** Organization ID */
	organization_id?: string | null;
	/** Errors that didn't fail the scan */
	partial_errors?: string | null;
	/** Increment for each change to a scan */
	revision?: number | null;
	/** Scan status */
	status?: string | null;
	/** When the scan was last updated */
	updated_at?: string | null;
};

/** A map of scanner types to their specific set of configuration parameters. The presence of a scanner's configuration in the provided ScanConfiguration is used to determine what scans to run on the list of Resources provided. Note that an empty config object is different than omitting the field.… */
export type SnykScanConfigurationV2 = {
	sast?: SnykSastScanConfigurationV2 | null;
	sca?: SnykScaScanConfigurationV2 | null;
	secrets?: SnykSecretsScanConfigurationV2 | null;
};

/** Scan engine information associated with an asset */
export type SnykScanEngine = {
	issues?: SnykIssueCounts | null;
	/** When the scan engine was last seen */
	last_seen?: string | null;
	/** Link to the scan engine details */
	link?: string | null;
	/** Name of the scan engine */
	name?: string | null;
	/** Type of scan engine */
	type?: string | null;
};

export type SnykScanItemType = string;

/** Scan relationships */
export type SnykScanRelationships = Record<string, SnykJsonValue>;

export type SnykScanType = string;

/** Additional SCM information about a resource. Provides context about where the content came from; the resource itself is the testable item. ScmResource does not use this; it identifies SCM via its own fields. */
export type SnykScmContext = {
	/** Branch within SCM repo that will be tested. */
	branch?: string | null;
	/** Commit hash within the SCM repo containing the tested content. */
	commit_ref?: string | null;
	/** URL at which the repository can be found in the SCM. */
	repo_url?: string | null;
};

/** Resource representing a repository of source files located in a Source Code Management tool (e.g. GitHub). ScmResources provide Snyk with the requisite information to locate and scan the source files located in the repository. Currently supported scans utilizing ScmResources are: - SAST scans on… */
export type SnykScmResourceV2 = {
	/** Context provides information on the specific repository, and reference within that repository, to test. */
	context?: SnykScmContext | null;
	/** Integration ID assigned to the specific SCM. This ID can be found in the Snyk UI by navigating to "Settings" > "Integrations" > "<Your SCM>" The ID will be displayed under "General" > "Integration ID" */
	integration_id?: string | null;
	type?: string | null;
};

/** The scopes this app is allowed to request during authorization. */
export type SnykScopes = Array<string>;

/** SDLC stage where the test was initiated. */
export type SnykSdlcStage = string;

export type SnykSecretsConfiguration = {
	type?: string | null;
};

export type SnykSecretsEnablement = {
	attributes?: {
		secrets_enabled?: boolean | null;
	} | null;
	id?: string | null;
	type?: string | null;
};

/** Kind value for secrets regex rule extensions. */
export type SnykSecretsRegexKind = string;

export type SnykSecretsRegexSignature = {
	/** A RE2-compatible regular expression pattern for detecting secrets in source code. */
	regex_pattern?: string | null;
};

export type SnykSecretsRuleExtensionResponseAttributes = {
	configuration?: SnykSecretsConfiguration | null;
	created_at?: SnykRuleExtensionCreatedAt | null;
	/** User ID of the user who created the Secrets rule extension */
	created_by?: string | null;
	description?: SnykRuleExtensionDescription | null;
	kind?: SnykSecretsRegexKind | null;
	published_at?: SnykRuleExtensionPublishedAt | null;
	published_by?: SnykRuleExtensionPublishedBy | null;
	signature?: SnykSecretsRegexSignature | null;
	status?: SnykRuleExtensionStatus | null;
	updated_at?: SnykRuleExtensionUpdatedAt | null;
	/** User ID of the user who updated the Secrets rule extension */
	updated_by?: string | null;
};

export type SnykSecretsRuleExtensionResponseBody = {
	data?: SnykSecretsRuleExtensionResponseItem | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykSelfLink | null;
};

export type SnykSecretsRuleExtensionResponseItem = {
	attributes?: SnykSecretsRuleExtensionResponseAttributes | null;
	id?: SnykSastRuleExtensionId | null;
	type?: SnykRuleExtensionRequestType | null;
};

export type SnykSecretsRuleExtensionsResponse =
	Array<SnykSecretsRuleExtensionResponseItem>;

export type SnykSecretsRuleExtensionsResponseBody = {
	data?: SnykSecretsRuleExtensionsResponse | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykLinks | null;
};

/** Scan configuration parameters for the Secrets scanner. */
export type SnykSecretsScanConfigurationV2 = {
	/** File Patterns to include in the scan. Elements must be less than 256 characters. */
	file_patterns?: Array<SnykString256> | null;
};

/** Security signals for the package */
export type SnykSecurityDetails = {
	/** Human-readable explanation of the security rating */
	description?: string | null;
	/** Whether the package has direct vulnerabilities */
	direct_vulnerabilities?: boolean | null;
	direct_vulnerabilities_counts?: SnykDirectVulnerabilitiesCounts | null;
	/** Total count of direct vulnerabilities (>= 0) */
	direct_vulnerabilities_total?: number | null;
	/** Security rating based on known vulnerabilities */
	rating?: string | null;
};

export type SnykSelfLink = {
	self?: SnykLinkProperty | null;
};

export type SnykServiceAccount = {
	attributes?: {
		/** The Snyk access token for this service account. Only returned on creation, and only when auth_type is access_token.. */
		access_token?: string | null;
		/** The expiry date of the access token. Only provided when auth_type is access_token. */
		access_token_expires_at?: string | null;
		/** The time, in seconds, that an oauth access token will be valid for. Defaults to 1hr if unset. Only provided when auth_type is oauth_client_secret or oauth_private_key_jwt. */
		access_token_ttl_seconds?: number | null;
		/** The Snyk API Key for this service account. Only returned on creation, and only when auth_type is api_key. */
		api_key?: string | null;
		/** The authentication strategy for the service account: * api_key - Regular Snyk API Key. * oauth_client_secret - OAuth2 client_credentials grant, which returns a client secret that can be used to retrieve an oauth access token. * oauth_private_key_jwt - OAuth2 client_credentials grant, using… */
		auth_type?: string | null;
		/** The service account's attached client-id. Used to request an access-token. Only provided when auth_type is oauth_client_secret or oauth_private_key_jwt. */
		client_id?: string | null;
		/** The client secret used for obtaining oauth access tokens. Only sent on creation of new service accounts and cannot be retrieved thereafter. Only provided when auth_type is oauth_client_secret. */
		client_secret?: string | null;
		/** The time at which the service account was created. */
		created_at?: string | null;
		/** A JWKs URL used to verify signed JWT requests against. Must be https. Only provided when auth_type is oauth_private_key_jwt. */
		jwks_url?: string | null;
		/** The level of access for the service account: * Group - the service account was created at the Group level. * Org - the service account was created at the Org level. */
		level?: string | null;
		/** A human-friendly name of the service account. */
		name?: string | null;
		/** The ID of the role which the Service Account is associated with. */
		role_id?: string | null;
	} | null;
	id?: string | null;
	links?: SnykLinks | null;
	type?: string | null;
};

export type SnykServiceAccount20240422 = {
	/** ID of the default org for the service account. */
	default_org_context?: string | null;
	/** The name of the service account. */
	name?: string | null;
};

export type SnykSessionAttributes = {
	created_at?: string | null;
};

export type SnykSessionData = {
	attributes?: SnykSessionAttributes | null;
	id?: SnykId | null;
	type?: SnykType | null;
};

/** Indicate the severity of a finding discovered by a Test. */
export type SnykSeverity = string;

export type SnykSeverity3 = {
	/** Level of severity calculated via vector */
	level?: string | null;
	/** The CVSS score calculated from the vector, representing the severity of the vulnerability on a scale from 0 to 10. */
	score?: number | null;
	/** The source of this severity. The value must be the id of a referenced problem or class, in which case that problem or class is the source of this issue. If source is omitted, this severity is sourced internally in the Snyk application. */
	source?: string | null;
	/** Indicates if the CVSS item is primary or secondary. Clients should prefer the primary CVSS vector. */
	type?: string | null;
	/** CVSS vector string detailing the metrics of a vulnerability. */
	vector?: string | null;
	/** CVSS version being described. */
	version?: string | null;
};

export type SnykSeverityLevel = string;

/** Minimum Snyk issue severity to send a notification for, messages will not be sent for any issue below this value */
export type SnykSeverityThreshold = string;

export type SnykSlackChannel = {
	attributes?: {
		/** Name of the Slack Channel */
		name?: string | null;
		/** Channel type */
		type?: string | null;
	} | null;
	id?: string | null;
	type?: string | null;
};

export type SnykSlackDefaultSettingsData = {
	attributes?: {
		severity_threshold?: SnykSeverityThreshold | null;
		target_channel_id?: SnykTargetChannelId | null;
		target_channel_name?: SnykTargetChannelName | null;
	} | null;
	id?: SnykUuid | null;
	type?: string | null;
};

export type SnykSlots = {
	/** The time at which this vulnerability was disclosed. */
	disclosure_time?: string | null;
	exploit_details?: SnykExploitDetails | null;
	/** The time at which this vulnerability was published. */
	publication_time?: string | null;
	references?: Array<{
		/** Descriptor for an external reference to the issue */
		title?: string | null;
		/** URL for an external reference to the issue */
		url?: string | null;
	}> | null;
};

export type SnykString256 = string;

/** Details about a finding's suppression in test results. Suppressed findings do not contribute to the test outcome, but they are still provided in the results. */
export type SnykSuppression = {
	/** When the suppression was first created. */
	created_at?: string | null;
	/** When the suppression will expire. */
	expires_at?: string | null;
	/** Reason given for an ignore pending approval. */
	justification?: string | null;
	/** Dependency path to the vulnerable package to be suppressed. If not provided, the suppression will apply to all packages with the given vulnerability ID. */
	path?: Array<string> | null;
	/** Policy responsible for the state of suppression represented here, if available. */
	policy?: SnykPolicyRef | null;
	/** Skip the suppression if an actual fix is available. */
	skipIfFixable?: boolean | null;
	/** Status of the suppression. */
	status?: SnykSuppressionStatus | null;
};

/** Status of a suppression on a finding. */
export type SnykSuppressionStatus = string;

export type SnykTargetChannelId = string;

export type SnykTargetChannelName = string;

/** Attributes of the target resource */
export type SnykTargetRelationshipAttributes = {
	/** Timestamp when the target was imported */
	imported_at?: string | null;
	/** The ID of the integration associated with this target */
	integration_id?: string | null;
	/** Path to the manifest file */
	target_file?: string | null;
	/** Origin of the target (e.g., github, gitlab) */
	target_origin?: string | null;
	/** The target reference (e.g., branch name) */
	target_ref?: string | null;
};

/** Full target resource with attributes */
export type SnykTargetRelationshipData = {
	attributes?: SnykTargetRelationshipAttributes | null;
	/** The unique identifier of the target */
	id?: string | null;
	/** The JSON:API resource type */
	type?: string | null;
};

/** Response containing linked targets with full attributes */
export type SnykTargetRelationshipListResponse = {
	data?: Array<SnykTargetRelationshipData> | null;
	jsonapi?: SnykJsonApiVersion | null;
	links?: SnykRelationshipLinks | null;
};

export type SnykTenant = {
	data?: {
		id?: string | null;
		type?: string | null;
	} | null;
};

export type SnykTenantAttributes = {
	/** The time the tenant was created. */
	created_at?: string | null;
	/** The display name of the tenant. */
	name?: string | null;
	/** The canonical (unique and URL-friendly) name of the tenant. */
	slug?: string | null;
	/** The time the tenant was last modified. */
	updated_at?: string | null;
};

/** Unique identifier for a tenant. */
export type SnykTenantId0 = string;

/** Unique identifier for a tenant membership. */
export type SnykTenantMembershipId = string;

export type SnykTenantMembershipResponseAttributes = {
	created_at?: SnykCreatedAt | null;
};

export type SnykTenantMembershipResponseDataObject = {
	attributes?: SnykTenantMembershipResponseAttributes | null;
	id?: SnykTenantMembershipId | null;
	relationships?: SnykReadTenantMembershipResponseRelationships | null;
	type?: SnykTenantMembershipType | null;
};

export type SnykTenantMembershipTenantRelationshipDataFull = {
	attributes?: {
		name?: SnykTenantName | null;
	} | null;
	id?: SnykTenantId0 | null;
	type?: SnykTenantType | null;
};

/** The tenant to which the membership applies. */
export type SnykTenantMembershipTenantRelationshipFull = {
	data?: SnykTenantMembershipTenantRelationshipDataFull | null;
};

export type SnykTenantMembershipTenantRoleRelationshipDataFull = {
	attributes?: {
		name?: SnykTenantRoleName | null;
	} | null;
	id?: SnykTenantRoleId | null;
	type?: SnykTenantRoleType | null;
};

/** The role held by the user in the tenant. */
export type SnykTenantMembershipTenantRoleRelationshipFull = {
	data?: SnykTenantMembershipTenantRoleRelationshipDataFull | null;
};

/** Resource type for tenant memberships. */
export type SnykTenantMembershipType = string;

export type SnykTenantMembershipUserRelationshipDataAttributes = {
	account_type?: SnykUserAccountType | null;
	active?: SnykUserIsActive | null;
	email?: SnykUserEmail | null;
	login_method?: SnykUserLoginMethod | null;
	name?: SnykUserName | null;
	username?: SnykUserUsername | null;
};

export type SnykTenantMembershipUserRelationshipDataFullWithMeta = {
	attributes?: SnykTenantMembershipUserRelationshipDataAttributes | null;
	id?: SnykUserId | null;
	meta?: {
		/** Whether the user is the owner of the tenant. */
		tenant_owner?: boolean | null;
	} | null;
	type?: SnykUserType | null;
};

/** The user to which the membership belongs. */
export type SnykTenantMembershipUserRelationshipFullWithMeta = {
	data?: SnykTenantMembershipUserRelationshipDataFullWithMeta | null;
};

/** The display name of the tenant. */
export type SnykTenantName = string;

export type SnykTenantRelationships = {
	owner?: {
		data?: {
			id?: string | null;
			/** The type of the resource. Always 'user'. */
			type?: string | null;
		} | null;
	} | null;
};

export type SnykTenantResponseData = {
	attributes?: SnykTenantAttributes | null;
	/** The Snyk ID of the tenant. */
	id?: string | null;
	relationships?: SnykTenantRelationships | null;
	type?: SnykTypes | null;
};

/** Unique identifier for a tenant role. */
export type SnykTenantRoleId = string;

export type SnykTenantRoleMeta = {
	app_count?: number | null;
	service_account_count?: number | null;
	user_count?: number | null;
};

/** The display name of the role. */
export type SnykTenantRoleName = string;

export type SnykTenantRoleResponseAttributes = {
	custom?: boolean | null;
	description?: string | null;
	name?: string | null;
	normalized_name?: string | null;
	permissions?: Array<string> | null;
};

export type SnykTenantRoleResponseData = {
	attributes?: SnykTenantRoleResponseAttributes | null;
	id?: string | null;
	meta?: SnykTenantRoleMeta | null;
	relationships?: {
		tenant?: SnykTenant | null;
	} | null;
	type?: SnykTenantRoleType20241015 | null;
};

/** Resource type for tenant roles. */
export type SnykTenantRoleType = string;

/** The type of the resource for tenant role operations */
export type SnykTenantRoleType20241015 = string;

export type SnykTenantRolesExternalMeta = {
	permissions?: Array<{
		description?: string | null;
		name?: string | null;
		parent?: string | null;
		value?: string | null;
	}> | null;
};

/** Resource type for tenants. */
export type SnykTenantType = string;

export type SnykTestAttributes = {
	/** An error catalog code to identify the error. */
	code?: string | null;
	/** A human-readable explanation specific to the test error status. */
	detail?: string | null;
	/** A unique identifier for this particular occurrence of the problem. */
	id?: string | null;
	links?: SnykErrorLink | null;
	meta?: Record<string, SnykJsonValue> | null;
	source?: {
		/** A string indicating which URI query parameter caused the error. */
		parameter?: string | null;
		/** A JSON Pointer [RFC6901] to the associated entity in the request document. */
		pointer?: string | null;
	} | null;
	/** The status of the impact test. */
	status?: string | null;
	/** A short, human-readable summary of the problem that SHOULD NOT change from occurrence to occurrence of the problem. */
	title?: string | null;
};

/** TestAttributes contains the attributes of the Test resource. */
export type SnykTestAttributesV2 = {
	/** Creation time of the Test resource. */
	created_at?: string | null;
	/** Input parameters describing the kind of Test to run. */
	inputs?: SnykTestInputs | null;
	/** Outputs from the Test, including Outcome, discovered Facts and Components, and summarized Findings. */
	outputs?: SnykTestOutputs | null;
	/** The state of the Test's execution. */
	state?: SnykTestState | null;
};

/** TestComponents are discrete units of content within the testable resources provided that were scanned individually. E.g. in SCA scans, individual package manifests within a repo or an aggregated SBOM will be flagged as their own TestComponents. */
export type SnykTestComponentV2 = {
	/** ID of Asset associated with Component. */
	asset_id?: SnykUuid | null;
	/** Coverage details from the scan. */
	coverage?: Array<SnykCoverage> | null;
	/** Key identifying the component within the Test. */
	key?: SnykString256 | null;
	/** ID of Project associated with Component. */
	project_id?: SnykUuid | null;
	/** Name of Project associated with Component. */
	project_name?: string | null;
	/** Class of Scanner used to discover Findings associated with this Component. */
	scan_type?: string | null;
	/** Link to the relevant snapshot if one was created for an associated project. */
	snapshot_url?: string | null;
	/** Tool used to perform the scan. */
	tool?: SnykString256 | null;
};

/** 2026-09-09 models.Configuration options for running the requested Test. */
export type SnykTestConfigurationV2 = {
	/** Options for configuring the scanners to run as part of the Test. Requires exactly one scanner included. Cannot run a Test with zero scans, and running multiple scans per Test is not (yet) supported. */
	scan_config?: SnykScanConfigurationV2 | null;
	/** Criteria to apply to this Test when determining whether the Test has passed or failed. Includes thresholds on acceptable Severity or Risk and filters to apply on discovered Findings. */
	test_criteria?: SnykTestCriteria | null;
	/** Maximum test time in seconds, after which test progress will be abandoned and the test will be failed with reason "timeout". */
	timeout?: number | null;
};

/** Locally configured policy options for determining outcome of this specific test. */
export type SnykTestCriteria = {
	/** Use to fail a Test when there is at least one vulnerable Finding that can be fixed by upgrading the version of the related dependency. E.g. bumping lodash from 1.1.1 to 1.1.2. */
	fail_on_upgradable?: boolean | null;
	/** Defines ignore rules for known Issues. Findings related to these local ignores will be suppressed. */
	ignored_issues?: Array<SnykLocalIgnore> | null;
	/** Filter out Findings based on their Reachability, to be used in conjunction with additional Reachability analysis on SCA scans. */
	reachability_filter?: SnykReachabilityFilter | null;
	/** Findings of equal or greater Risk Score will fail the Test. */
	risk_score_threshold?: number | null;
	/** Findings of equal or greater Severity will fail the Test. */
	severity_threshold?: SnykSeverity | null;
	/** Suppress Findings which have Ignores still Pending Approval, so that they do not fail the test. If allowed by administrators, this might be set in developer workflows in order to unblock local development while an Ignore is Pending Approval. */
	suppress_pending_ignores?: boolean | null;
};

/** TestData encapsulates a Test resource object. */
export type SnykTestDataV2 = {
	attributes?: SnykTestAttributesV2 | null;
	id?: string | null;
	links?: {
		/** Link to the findings discovered by the test. Populated when the Test is successfully finished. */
		findings?: SnykIoSnykApiCommonLinkProperty | null;
	} | null;
	type?: string | null;
};

export type SnykTestExecutionStates = string;

export type SnykTestExecutionType = string;

/** TestFacts provide information about what occured during the Test. Note that Facts are separate from Findings in that they do not represent vulnerabilities or issues with the tested content, but instead describe what the scanners did during the Test. */
export type SnykTestFact = SnykDependencyCountFact;

/** Inputs used to determine what should be Tested and how. */
export type SnykTestInputs = {
	/** The test configuration describing how to run the Test as well as its pass or failure conditions. */
	config?: SnykTestConfigurationV2 | null;
	/** Information concerning how the Test was initiated. */
	origin?: SnykTestOrigin | null;
	/** The units of testable content to be scanned by Snyk. A list of Resources should represent a single testable entity in that all Resources should relate to one another. There is a "best-fit" approach taken when sending Resources to the scanner requested in the ScanConfig. It is not guaranteed that… */
	resources?: Array<SnykTestResourceV2> | null;
};

export type SnykTestOrigin = {
	/** SDLC stage where the Test was initiated. */
	sdlc_stage?: SnykSdlcStage | null;
	/** Public identifier of the user who initiated the Test. */
	user_public_id?: string | null;
};

/** Outcome of a test; pass or fail. */
export type SnykTestOutcome = {
	/** Test-level policies which were breached in a failing outcome. This array may be truncated for a large number of policies. */
	breached_policies?: SnykPolicyRefSet | null;
	/** Reason for the outcome, if applicable. */
	reason?: SnykTestOutcomeReason | null;
	/** Whether the test passed or failed. */
	result?: SnykPassFail | null;
};

/** Reasons for the outcome. */
export type SnykTestOutcomeReason = string;

export type SnykTestOutputs = {
	/** Scanned Components of the tested content. Unique on a per-test basis, originating from a single Scan type. A single Scan may identify multiple Components. */
	components?: Array<SnykTestComponentV2> | null;
	/** Facts about the Test that were computed during execution. */
	facts?: Array<SnykTestFact> | null;
	/** The outcome of the Test. This attribute is set when the Test execution completes (state.execution == 'finished') successfully or when the Test times out. */
	outcome?: SnykTestOutcome | null;
	/** High-level summary of the Findings discovered during the Test. */
	summary?: SnykTestSummary | null;
};

export type SnykTestResource = {
	attributes?: SnykTestAttributes | null;
	id?: string | null;
	links?: SnykSelfLink | null;
	type?: SnykTestType | null;
};

/** TestResources contain retrievable instances of testable content to be provided to Snyk scanners. */
export type SnykTestResourceV2 = SnykScmResourceV2;

/** The type identifier for the "results" resource. */
export type SnykTestResultsType = string;

/** Array of rule keys for the impact test. */
export type SnykTestRuleKeys = Array<string>;

/** Test execution state information. */
export type SnykTestState = {
	/** Errors which occurred during the execution of a test. If execution state is errored, at least one error will be indicated here. */
	errors?: Array<SnykIoSnykApiCommonError> | null;
	/** Current execution state of the test. This should be polled to completion ("completed" or "errored") when waiting for a test result. Completion is no guarantee of an outcome in the event of fatal errors. */
	execution?: SnykTestExecutionStates | null;
	/** Non-fatal errors which occurred during the execution of a test. Execution state and warnings are not linked; any of passed/failed/ errored tests can have warnings. */
	warnings?: Array<SnykIoSnykApiCommonError> | null;
};

/** Overview of the counts of Findings discovered in the Test. */
export type SnykTestSummary = {
	/** Summary of findings discovered by the test, effective to the outcome decision. This summary excludes findings suppressed by policy. This attribute is set when the test execution completes (state.execution == 'finished') successfully (without fatal errors blocking an outcome). */
	effective?: SnykFindingSummary | null;
	/** Summary of findings regardless of whether they are effective or not. This summary includes all findings, even those suppressed by policy. This attribute is set when the test execution completes (state.execution == 'finished') successfully (without fatal errors blocking an outcome). */
	raw?: SnykFindingSummary | null;
};

/** The type identifier for the "tests" resource. */
export type SnykTestType = string;

/** A tool (piece of software, etc) */
export type SnykTool = {
	/** Name of the tool */
	name?: string | null;
	supplier?: SnykParty | null;
	/** The version of this tool */
	version?: string | null;
};

export type SnykType = string;

/** The type of an issue. */
export type SnykTypeDef = string;

export type SnykTypes = string;

export type SnykUpdateBrokerConnectionIntegrationWithContextResponse = {
	data?: SnykBrokerConnectionIntegrationWithContextResource | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykPaginatedLinks | null;
};

/** The last time the settings were updated. */
export type SnykUpdated = string;

/** Upgrade a package from one version to another. */
export type SnykUpgradePackageAdvice = {
	format?: string | null;
	/** The package that's receiving an upgrade to fix this vulnerability */
	package_name?: string | null;
	/** Upgrading a package may lead to one or more paths to change. These paths are modelled as evidence in DependencyPathEvidence. Ultimately upgradePaths illustrates the minimum version upgrades that need to happen to apply this action. */
	upgrade_paths?: Array<SnykUpgradePath> | null;
};

/** Upgrade path model all known dependency paths that will change when applying an upgrade action. */
export type SnykUpgradePath = {
	dependency_path?: Array<SnykPackage> | null;
	/** A drop describes an upgrade path, where the vulnerability gets addressed by removing the vulnerable dependency. This typically happens when a package somewhere mid-way drops this library in newer versions. Note: For drops, the length of the upgradePath will be smaller than the length of the… */
	is_drop?: boolean | null;
};

export type SnykUploadRevisionPostResponse20241015 = {
	data?: {
		attributes?: {
			revision_type?: string | null;
			/** The upload revision is sealed */
			sealed?: boolean | null;
		} | null;
		/** The upload revision identifier */
		id?: string | null;
		type?: string | null;
	} | null;
	jsonapi?: SnykJsonApi | null;
	links?: SnykLinkSelf | null;
};

export type SnykUser = {
	attributes?: {
		/** Whether the user status is enabled or not */
		active?: boolean | null;
		/** The email of the user. */
		email?: string | null;
		membership?: {
			/** The date the membership was established. */
			created_at?: string | null;
			/** Whether the membership is a direct, or indirect membership. */
			strategy?: string | null;
		} | null;
		/** The name of the user. */
		name?: string | null;
		/** The username of the user. */
		username?: string | null;
	} | null;
	/** The Snyk ID corresponding to this user */
	id?: string | null;
	/** Content type. */
	type?: string | null;
};

export type SnykUser20240422 = {
	/** The avatar url of the user. */
	avatar_url?: string | null;
	/** ID of the default org for the user. */
	default_org_context?: string | null;
	/** The email of the user. */
	email?: string | null;
	/** The name of the user. */
	name?: string | null;
	/** The username of the user. */
	username?: string | null;
};

/** The type of the user account. */
export type SnykUserAccountType = string;

/** The e-mail address of the user. */
export type SnykUserEmail = string;

/** Unique identifier for a user. */
export type SnykUserId = string;

/** Whether the user is active. */
export type SnykUserIsActive = boolean;

/** The authentication method used by the user. */
export type SnykUserLoginMethod = string;

/** The real name of the user. */
export type SnykUserName = string;

/** Resource type for users. */
export type SnykUserType = string;

/** The username of the user. */
export type SnykUserUsername = string;

export type SnykUuid = string;

export type SnykUvBuildArgs = {
	uv_workspace_root?: string | null;
};

export type SnykV1Addatagtoaprojectresponse = {
	/** Tags now applied to the project */
	tags?: Array<SnykV1Tag> | null;
};

export type SnykV1Addnewintegrationresponse = {
	id?: string | null;
};

export type SnykV1AggregatedProjectIssue = {
	/** The identifier of the issue */
	id?: string | null;
	/** type of the issue ('vuln', 'license' or 'configuration') */
	issueType?: string | null;
	/** The package name (Non-IaC projects only) */
	pkgName?: string | null;
	/** List of affected package versions (Non-IaC projects only) */
	pkgVersions?: Array<string> | null;
	issueData?: (SnykV1IssueData & SnykJsonValue) | null;
	/** The list of what introduced the issue (it is available only for container project with Dockerfile) */
	introducedThrough?: Array<SnykV1IntroducedThrough> | null;
	/** Whether the issue has been patched (Non-IaC projects only) */
	isPatched?: boolean | null;
	/** Whether the issue has been ignored */
	isIgnored?: boolean | null;
	/** The list of reasons why the issue was ignored */
	ignoreReasons?: Array<SnykV1IgnoreReasons> | null;
	fixInfo?: (SnykV1FixInfo & SnykJsonValue) | null;
	priority?: (SnykV1Priority & SnykJsonValue) | null;
	links?: (SnykV1Links & SnykJsonValue) | null;
};

export type SnykV1Aggregatedprojectissues = {
	/** An array of identified issues */
	issues?: Array<SnykV1AggregatedProjectIssue> | null;
};

/** The project's ignores, keyed by issue id; each holds its ignore rules. */
export type SnykV1Allignores = Record<string, Array<SnykV1Ignore>>;

export type SnykV1Alljiraissues = {
	/** The issue ID and relating jira issue. */
	issueId?: Array<SnykV1Jiraissue> | null;
};

export type SnykV1Applyingattributesresponse = {
	attributes?: SnykV1Projectattributes | null;
};

/** Defines automatic remediation policies */
export type SnykV1AutoRemediationPrs2 = {
	/** If true, allows automatic remediation of prioritized backlog issues */
	backlogPrsEnabled?: boolean | null;
	backlogPrStrategy?: (SnykV1BacklogPrStrategy & SnykJsonValue) | null;
	/** If true, allows automatic remediation of newly identified issues, or older issues where a fix has been identified */
	freshPrsEnabled?: boolean | null;
	/** If true, allows using patched remediation */
	usePatchRemediation?: boolean | null;
};

/** Determine which issues are fixed in a backlog PR */
export type SnykV1BacklogPrStrategy = string;

export type SnykV1Cloneanintegrationwithsettingsandcredentialsresponse = {
	newIntegrationId?: string | null;
};

export type SnykV1Createaneworganizationresponse = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
	url?: string | null;
	created?: string | null;
	group?: SnykV1Group1 | null;
};

export type SnykV1Createawebhookresponse = {
	id?: string | null;
	url?: string | null;
};

export type SnykV1Criticality = string;

export type SnykV1Deletetagbody = {
	/** Valid tag key. */
	key?: string | null;
	/** Valid tag value. */
	value?: string | null;
	/** force delete tag that has entities (default is `false`). */
	force?: boolean | null;
};

/** The dependency-graph object */
export type SnykV1DepGraph = {
	/** The scheme version of the depGraph object */
	schemaVersion?: string | null;
	pkgManager?: SnykV1PkgManager2 | null;
	/** A list of dependencies in the project */
	pkgs?: Array<SnykV1Pkgs> | null;
	graph?: SnykV1Graph2 | null;
};

export type SnykV1Dependencies = {
	/** A list of issues */
	results?: Array<SnykV1Results> | null;
	/** The number of results returned */
	total?: number | null;
};

export type SnykV1Dependencies1 = {
	/** The identifier of the package */
	id?: string | null;
	/** The name of the package */
	name?: string | null;
	/** The version of the package */
	version?: string | null;
	/** The package manager of the dependency */
	packageManager?: string | null;
};

export type SnykV1Deps = {
	/** The id of the node */
	nodeId?: string | null;
};

export type SnykV1Environment = string;

export type SnykV1ExploitDetail = {
	/** The sources by which Snyk determined the exploit maturity level */
	sources?: Array<string> | null;
	maturityLevels?: Array<SnykV1MaturityLevel> | null;
};

/** Information about fix/upgrade/pinnable options for the issue (Non-IaC projects only) */
export type SnykV1FixInfo = {
	/** Whether all of the issue's paths are upgradable */
	isUpgradable?: boolean | null;
	/** Whether the issue can be fixed by pinning a transitive */
	isPinnable?: boolean | null;
	/** Whether all the of issue's paths are patchable */
	isPatchable?: boolean | null;
	/** Whether all of the issue's paths are fixable. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package manager… */
	isFixable?: boolean | null;
	/** Whether any of the issue's paths can be fixed. Paths that are already patched are not considered fixable unless they have an alternative remediation (e.g. pinning or upgrading). An upgrade path where the only changes are in transitive dependencies is only considered fixable if the package… */
	isPartiallyFixable?: boolean | null;
	/** Nearest version which includes a fix for the issue. This is populated for container projects only. */
	nearestFixedInVersion?: string | null;
	/** The set of versions in which this issue has been fixed. If the issue spanned multiple versions (i.e. `1.x` and `2.x`) then there will be multiple `fixedIn` entries */
	fixedIn?: Array<string> | null;
};

export type SnykV1Fixable = {
	/** The number of fixable issues */
	true?: number | null;
	/** The number of non-fixable issues */
	false?: number | null;
};

export type SnykV1Function1 = {
	functionId?: SnykV1FunctionId1 | null;
	version?: Array<string> | null;
};

export type SnykV1Function11 = {
	functionId?: SnykV1FunctionId1 | null;
	version?: Array<string> | null;
};

export type SnykV1Function2 = {
	functionId?: SnykV1FunctionId3 | null;
	version?: Array<string> | null;
};

export type SnykV1Function3 = {
	functionId?: SnykV1FunctionId3 | null;
	version?: Array<string> | null;
};

export type SnykV1FunctionId1 = {
	className?: string | null;
	functionName?: string | null;
};

export type SnykV1FunctionId3 = {
	filePath?: string | null;
	functionName?: string | null;
};

export type SnykV1GetUserDetailsresponse = {
	/** The id of the user. */
	id?: string | null;
	/** The name of the user. */
	name?: string | null;
	/** The username of the user. */
	username?: string | null;
	/** The email of the user. */
	email?: string | null;
};

export type SnykV1Getexistingintegrationbytyperesponse = {
	/** Alphanumeric UUID including - with a limit of 36 characters */
	id?: string | null;
};

export type SnykV1Getimportjobdetailsresponse = {
	/** A uuid representing the job's id */
	id?: string | null;
	/** a string representing the status of a job. One of: pending, failed, aborted or complete. */
	status?: string | null;
	/** the time when an import job was created represented as a [UTC (ISO-8601)](https://tools.ietf.org/html/rfc3339) string */
	created?: string | null;
	/** all organizations imported by the job */
	logs?: Array<SnykV1Logs> | null;
};

/** A directional graph of the packages in the project */
export type SnykV1Graph2 = {
	/** The internal id of the root node */
	rootNodeId?: string | null;
	/** A list of the first-level packages */
	nodes?: Array<SnykV1Nodes> | null;
};

export type SnykV1Group1 = {
	name?: string | null;
	id?: string | null;
};

export type SnykV1Groupsettings = {
	requestAccess?: (SnykV1RequestAccess & SnykJsonValue) | null;
	/** The new session length for the group in minutes. This must be an integer between 1 and 43200 (30 days). Setting this value to null will result in this group inheriting from the global default of 30 days. */
	sessionLength?: number | null;
};

/** External identifiers assigned to the issue (Non-IaC projects only) */
export type SnykV1Identifiers = {
	/** Common Vulnerability Enumeration identifiers */
	CVE?: Array<string> | null;
	/** Common Weakness Enumeration identifiers */
	CWE?: Array<string> | null;
	/** Identifiers assigned by the Open Source Vulnerability Database (OSVDB) */
	OSVDB?: Array<string> | null;
};

export type SnykV1Identifiers10 = {
	CVE?: Array<string> | null;
	CWE?: Array<string> | null;
	OSVDB?: Array<string> | null;
};

export type SnykV1Identifiers2 = {
	CVE?: Array<string> | null;
	CWE?: Array<string> | null;
};

export type SnykV1Identifiers4 = {
	ALTERNATIVE?: Array<string> | null;
	CVE?: Array<string> | null;
	CWE?: Array<string> | null;
	NSP?: Array<number> | null;
};

export type SnykV1Identifiers5 = {
	ALTERNATIVE?: Array<string> | null;
	CVE?: Array<string> | null;
	CWE?: Array<string> | null;
	NSP?: Array<number> | null;
};

/** One ignore rule, keyed by the dependency path it applies to (`*` for every path). */
export type SnykV1Ignore = Record<string, SnykV1IgnorePath>;

/** The path that should be ignored. Wildcards can be specified with a `*`. */
export type SnykV1IgnorePath = {
	/** The reason that the issue was ignored. */
	reason?: string | null;
	reasonType?: SnykV1ReasonType | null;
	ignoredBy?: SnykV1IgnoredBy | null;
	/** Only ignore the issue if no upgrade or patch is available. */
	disregardIfFixable?: boolean | null;
	/** The timestamp that the issue will no longer be ignored. */
	expires?: string | null;
	/** The timestamp that the issue was ignored. */
	created?: string | null;
};

export type SnykV1IgnoreReasons = {
	/** A reason why the issue was ignored */
	reason?: string | null;
	/** The date when the ignore will no longer apply */
	expires?: string | null;
	source?: (SnykV1Source & SnykJsonValue) | null;
};

/** The person who ignored the issue. */
export type SnykV1IgnoredBy = {
	/** The name of the person who ignored the issue. */
	name?: string | null;
	/** The email of the person who ignored the issue. */
	email?: string | null;
	/** The user ID of the person who ignored the issue. */
	id?: string | null;
};

export type SnykV1Info = {
	/** The name of the package */
	name?: string | null;
	/** The version of the package */
	version?: string | null;
};

export type SnykV1Integrationsettings = {
	/** A limit on how many automatic dependency upgrade PRs can be opened simultaneously */
	autoDepUpgradeLimit?: number | null;
	/** A list of strings defining what dependencies should be ignored */
	autoDepUpgradeIgnoredDependencies?: Array<string> | null;
	/** Defines if the functionality is enabled */
	autoDepUpgradeEnabled?: boolean | null;
	/** The age (in days) that an automatic dependency check is valid for */
	autoDepUpgradeMinAge?: number | null;
	/** If an opened PR should fail to be validated if any vulnerable dependencies have been detected */
	pullRequestFailOnAnyVulns?: boolean | null;
	/** If an opened PR only should fail its validation if any dependencies are marked as being of high severity */
	pullRequestFailOnlyForHighSeverity?: boolean | null;
	/** If opened PRs should be tested with Snyk Code */
	pullRequestTestCodeEnabled?: boolean | null;
	/** Snyk severity for this issue. One of: `low`, `medium`, `high`, or `null`. */
	pullRequestTestCodeSeverity?: string | null;
	/** If opened PRs should be tested with Snyk Secrets */
	pullRequestTestSecretsEnabled?: boolean | null;
	/** Snyk severity for this issue. One of: `low`, `medium`, or `high` */
	pullRequestTestSecretsSeverity?: string | null;
	/** If opened PRs should be tested */
	pullRequestTestEnabled?: boolean | null;
	/** assign Snyk pull requests */
	pullRequestAssignment?: string | null;
	autoRemediationPrs?: (SnykV1AutoRemediationPrs2 & SnykJsonValue) | null;
	manualRemediationPrs?: (SnykV1ManualRemediationPrs & SnykJsonValue) | null;
	/** If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes */
	dockerfileSCMEnabled?: boolean | null;
};

export type SnykV1IntroducedThrough = {
	/** The data kind, each data kind can have different data fields e.g. "ImageLayer" */
	kind?: string | null;
	/** The information about what introduced the issue. The data structure varies based on the data kind. */
	data?: Record<string, SnykJsonValue> | null;
};

export type SnykV1IsPrivate = {
	/** The number of tests conducted against private projects */
	true?: number | null;
	/** The number of tests conducted against public projects */
	false?: number | null;
};

export type SnykV1IssueCounts = {
	/** A list of issue counts by day */
	results?: Array<SnykV1Results3> | null;
};

/** Number of known vulnerabilities in the project, not including ignored issues */
export type SnykV1IssueCounts2 = {
	vuln?: SnykV1Vuln | null;
	license?: SnykV1License | null;
	sast?: SnykV1Sast | null;
};

/** The details of the issue */
export type SnykV1IssueData = {
	/** The identifier of the issue */
	id?: string | null;
	/** The issue title */
	title?: string | null;
	/** The severity status of the issue, after policies are applied */
	severity?: string | null;
	/** The original severity status of the issue, as retrieved from Snyk Vulnerability database, before policies are applied */
	originalSeverity?: string | null;
	/** URL to a page containing information about the issue */
	url?: string | null;
	description?: string | null;
	identifiers?: (SnykV1Identifiers & SnykJsonValue) | null;
	/** The list of people responsible for first uncovering or reporting the issue (Non-IaC projects only) */
	credit?: Array<string> | null;
	/** The exploit maturity of the issue */
	exploitMaturity?: string | null;
	semver?: (SnykV1Semver & SnykJsonValue) | null;
	/** The date that the vulnerability was first published by Snyk (Non-IaC projects only) */
	publicationTime?: string | null;
	/** The date that the vulnerability was first disclosed */
	disclosureTime?: string | null;
	/** The CVSS v3 string that signifies how the CVSS score was calculated (Non-IaC projects only) */
	CVSSv3?: string | null;
	/** The CVSS score that results from running the vector from `severities` with the highest CVSS version available. */
	cvssScore?: number | null;
	/** The list of cvssSources renamed to severities for issueData model */
	severities?: Array<SnykV1SeverityData> | null;
	/** The exploit maturity of the vulnerability in different industry-standard formats, as well as the sources of the information. */
	exploitDetails?: {
		target?: SnykV1ExploitDetail | null;
	} | null;
	/** The language of the issue (Non-IaC projects only) */
	language?: string | null;
	/** A list of patches available for the given issue (Non-IaC projects only) */
	patches?: Array<SnykV1Patches> | null;
	/** Nearest version which includes a fix for the issue. This is populated for container projects only. (Non-IaC projects only) */
	nearestFixedInVersion?: string | null;
	/** Path to the resource property violating the policy within the scanned project. (IaC projects only) */
	path?: string | null;
	/** The ID of the violated policy in the issue (IaC projects only) */
	violatedPolicyPublicId?: string | null;
	/** Whether the issue is intentional, indicating a malicious package */
	isMaliciousPackage?: boolean | null;
};

/** Onward links from this record */
export type SnykV1IssuePathsLinks = {
	/** The URL of the previous page of paths for the issue, if not on the first page */
	prev?: string | null;
	/** The URL of the next page of paths for the issue, if not on the last page */
	next?: string | null;
	/** The URL of the last page of paths for the issue */
	last?: string | null;
};

/** The severity levels of issues to send notifications for (only applicable for `new-remediations-vulnerabilities` notificationType) */
export type SnykV1IssueSeverity = string;

/** Filter the types of issue to include in notifications (only applicable for `new-remediations-vulnerabilities` notificationType) */
export type SnykV1IssueType = string;

export type SnykV1Issuepaths = {
	/** The identifier of the snapshot for which the paths have been found */
	snapshotId?: string | null;
	/** A list of the dependency paths that introduce the issue */
	paths?: Array<Array<SnykJsonValue>> | null;
	/** The total number of results */
	total?: number | null;
	links?: SnykV1IssuePathsLinks | null;
};

export type SnykV1Issues = {
	/** A list of issues */
	results?: Array<Array<SnykV1Projects2> | SnykV1Project1> | null;
	/** The total number of results found */
	total?: number | null;
};

export type SnykV1Issues1 = {
	vulnerabilities?: Array<SnykV1Vulnerability1> | null;
	licenses?: Array<string> | null;
};

export type SnykV1Issues10 = {
	vulnerabilities?: Array<SnykV1Vulnerability9> | null;
	licenses?: Array<string> | null;
};

export type SnykV1Issues14 = {
	vulnerabilities?: Array<SnykV1Vulnerability13> | null;
	licenses?: Array<SnykV1Licenses3> | null;
};

export type SnykV1Issues18 = {
	pkgName?: string | null;
	pkgVersion?: string | null;
	issueId?: string | null;
	fixInfo?: Record<string, SnykJsonValue> | null;
};

export type SnykV1Issues3 = {
	vulnerabilities?: Array<SnykV1Vulnerability2> | null;
	licenses?: Array<string> | null;
};

export type SnykV1Issues4 = {
	vulnerabilities?: Array<SnykV1Vulnerability3> | null;
	licenses?: Array<string> | null;
};

export type SnykV1Issues5 = {
	vulnerabilities?: Array<SnykV1Vulnerability4> | null;
	licenses?: Array<string> | null;
};

export type SnykV1Issues6 = {
	vulnerabilities?: Array<SnykV1Vulnerability5> | null;
	licenses?: Array<SnykV1Licenses1> | null;
};

export type SnykV1Issues7 = {
	vulnerabilities?: Array<SnykV1Vulnerability5> | null;
	licenses?: Array<string> | null;
};

export type SnykV1IssuesData = {
	'SNYK-JAVA-CHQOSLOGBACK-30208'?: SnykV1SNYKJAVACHQOSLOGBACK30208 | null;
};

export type SnykV1IssuesPrevented = {
	/** The number of tests that prevented issues from being introduced */
	true?: number | null;
	/** The number of tests that did not prevent issues from being introduced */
	false?: number | null;
};

/** The details about the jira issue. */
export type SnykV1JiraIssue1 = {
	/** The id of the issue in Jira. */
	id?: string | null;
	/** The key of the issue in Jira. */
	key?: string | null;
};

export type SnykV1Jiraissue = {
	jiraIssue?: SnykV1JiraIssue1 | null;
};

export type SnykV1License = {
	/** Number of low severity vulnerabilities */
	low?: number | null;
	/** Number of medium severity vulnerabilities */
	medium?: number | null;
	/** Number of high severity vulnerabilities */
	high?: number | null;
	/** Number of critical severity vulnerabilities */
	critical?: number | null;
};

export type SnykV1Licenses = {
	/** A list of licenses */
	results?: Array<SnykV1Results1> | null;
	/** The number of results returned */
	total?: number | null;
};

export type SnykV1Licenses1 = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	type?: string | null;
	from?: Array<string> | null;
	package?: string | null;
	version?: string | null;
	severity?: string | null;
	language?: string | null;
	packageManager?: string | null;
	semver?: SnykV1Semver7 | null;
};

export type SnykV1Licenses2 = {
	/** The identifier of the license */
	id?: string | null;
	/** The title of the license */
	title?: string | null;
	/** The type of the license */
	license?: string | null;
};

export type SnykV1Licenses3 = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	type?: string | null;
	from?: Array<string> | null;
	package?: string | null;
	version?: string | null;
	severity?: string | null;
	language?: string | null;
	packageManager?: string | null;
	semver?: SnykV1Semver2 | null;
};

export type SnykV1Lifecycle = string;

/** Onward links from this record (Non-IaC projects only) */
export type SnykV1Links = {
	/** The URL for the dependency paths that introduce this issue */
	paths?: string | null;
};

export type SnykV1Listallentitlementsresponse = {
	licenses?: boolean | null;
	reports?: boolean | null;
	fullVulnDB?: boolean | null;
};

export type SnykV1Listallrolesinagroupresponse = {
	name?: string | null;
	description?: string | null;
	publicId?: string | null;
	created?: string | null;
	modified?: string | null;
};

export type SnykV1Listalltagsinagroupresponse = {
	tags?: Array<SnykV1Tagbody> | null;
};

export type SnykV1Listpendinguserprovisionsresponse = {
	/** The email of the user. */
	email?: string | null;
	/** Name of the role granted for this user. */
	role?: string | null;
	/** ID of the role to granted for this user. */
	rolePublicId?: string | null;
	/** Timestamp of when this provision record was created. */
	created?: string | null;
};

export type SnykV1Listwebhooksresponse = {
	results?: Array<SnykV1Results6> | null;
	total?: number | null;
};

export type SnykV1Logs = {
	/** the name of an organization */
	name?: string | null;
	/** the time when the importing the organization was attempted represented as a [UTC (ISO-8601)](https://tools.ietf.org/html/rfc3339) string */
	created?: string | null;
	/** a string representing the status of the attempted import One of: pending, failed, aborted or complete. */
	status?: string | null;
	/** a flag indicating if the import was truncated */
	truncated?: boolean | null;
	/** projects assigned to the imported organization */
	projects?: Array<SnykV1Projects3> | null;
};

/** Defines manual remediation policies */
export type SnykV1ManualRemediationPrs = {
	/** If true, allows using patched remediation */
	usePatchRemediation?: boolean | null;
	/** If true, manual fix pull requests use patches (the name the docs examples use). */
	useManualPatchRemediation?: boolean | null;
};

export type SnykV1MaturityLevel = {
	/** The standard by which the “maturity” value is shown */
	format?: string | null;
	/** The exploit maturity of the issue */
	level?: string | null;
};

export type SnykV1MavenModuleName = {
	artifactId?: string | null;
	groupId?: string | null;
};

/** The method by which this snapshot was created. */
export type SnykV1Method = string;

export type SnykV1MonitorDepGraphresponse = {
	ok?: boolean | null;
	id?: string | null;
	uri?: string | null;
};

export type SnykV1Moveprojecttoadifferentorganizationresponse = {
	originOrg?: string | null;
	destinationOrg?: string | null;
	movedProject?: string | null;
};

export type SnykV1Newissuesnotificationsettingrequest = {
	/** Whether notifications should be sent */
	enabled?: boolean | null;
	issueSeverity?: (SnykV1IssueSeverity & SnykJsonValue) | null;
	issueType?: (SnykV1IssueType & SnykJsonValue) | null;
};

export type SnykV1Nodes = {
	/** The internal id of the node */
	nodeId?: string | null;
	/** The id of the package */
	pkgId?: string | null;
	/** A list of the direct dependencies of the package */
	deps?: Array<SnykV1Deps> | null;
};

export type SnykV1Notificationsettingresponse =
	SnykV1Newissuesnotificationsettingrequest & {
		/** Whether the setting was found on the requested context directly or inherited from a parent */
		inherited?: boolean | null;
	};

export type SnykV1Notificationsettingsresponse = {
	'new-issues-remediations'?: SnykV1Notificationsettingresponse | null;
	'project-imported'?: SnykV1Simplenotificationsettingresponse | null;
	'test-limit'?: SnykV1Simplenotificationsettingresponse | null;
	'weekly-report'?: SnykV1Simplenotificationsettingresponse | null;
	'request-updates'?: SnykV1Simplenotificationsettingresponse | null;
	'pending-requests'?: SnykV1Simplenotificationsettingresponse | null;
};

export type SnykV1Org1 = {
	name?: string | null;
	id?: string | null;
};

/** Will only be returned if `API_KEY` has read access to ignore settings. */
export type SnykV1OrgIgnoreSettings = {
	/** Whether pending ignores can be auto-approved. */
	autoApproveIgnores?: boolean | null;
	/** Whether a reason is required for creating ignores. */
	reasonRequired?: boolean | null;
	/** Whether ignores from the Snyk CLI or a `.snyk` file are disregarded, so only ignores created in the Snyk Web UI or API apply. */
	disregardFilesystemIgnores?: boolean | null;
	/** Whether Ignore Approval Workflow is enabled. */
	approvalWorkflowEnabled?: boolean | null;
};

export type SnykV1Orgsettingsresponse = {
	requestAccess?: (SnykV1RequestAccess1 & SnykJsonValue) | null;
	ignores?: SnykV1OrgIgnoreSettings | null;
};

export type SnykV1Patches = {
	/** The identifier of the patch */
	id?: string | null;
	/** The URLs where the patch files can be downloaded */
	urls?: Array<string> | null;
	/** The version number(s) that the patch can be applied to */
	version?: string | null;
	/** Any comments about the patch */
	comments?: Array<string> | null;
	/** When the patch was last modified */
	modificationTime?: string | null;
};

export type SnykV1Patches2 = {
	comments?: Array<string> | null;
	id?: string | null;
	modificationTime?: string | null;
	urls?: Array<string> | null;
	version?: string | null;
};

export type SnykV1PipTestforissuesinapublicpackagebynameandversionresponse = {
	ok?: boolean | null;
	issues?: SnykV1Issues1 | null;
	dependencyCount?: number | null;
	org?: SnykV1Org1 | null;
	licensesPolicy?: string | null;
	packageManager?: string | null;
};

/** The package manager of the project */
export type SnykV1PkgManager2 = {
	/** The name of the package manager */
	name?: string | null;
	/** The version of the package manager */
	version?: string | null;
	repositories?: Array<SnykV1Repositories> | null;
};

export type SnykV1Pkgs = {
	/** The internal id of the package */
	id?: string | null;
	info?: SnykV1Info | null;
};

/** Information about the priority of the issue (Non-IaC projects only) */
export type SnykV1Priority = {
	/** The priority score of the issue */
	score?: number | null;
	/** The list of factors that contributed to the priority of the issue */
	factors?: Array<Record<string, SnykJsonValue>> | null;
};

/** When no `groupBy` is used, a single project is returned per issue */
export type SnykV1Project1 = {
	/** URL to a page containing information about the project */
	url?: string | null;
	/** The identifier of the project */
	id?: string | null;
	/** The name of the project */
	name?: string | null;
	/** The source of the project (e.g. github, heroku etc) */
	source?: string | null;
	/** The package manager for the project (e.g. npm, rubygems etc) */
	packageManager?: string | null;
	/** The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc) */
	targetFile?: string | null;
};

export type SnykV1ProjectCounts = {
	/** A list of project counts by day */
	results?: Array<SnykV1Results4> | null;
};

export type SnykV1Projectattributes = {
	criticality?: Array<SnykV1Criticality> | null;
	environment?: Array<SnykV1Environment> | null;
	lifecycle?: Array<SnykV1Lifecycle> | null;
};

export type SnykV1Projectdependencygraph = {
	depGraph?: SnykV1DepGraph | null;
};

export type SnykV1Projects = {
	/** The identifier of the project */
	id?: string | null;
	/** The name of the project */
	name?: string | null;
};

export type SnykV1Projects2 = {
	/** URL to a page containing information about the project */
	url?: string | null;
	/** The identifier of the project */
	id?: string | null;
	/** The name of the project */
	name?: string | null;
	/** The source of the project (e.g. github, heroku etc) */
	source?: string | null;
	/** The package manager for the project (e.g. npm, rubygems etc) */
	packageManager?: string | null;
	/** The file path to the dependency manifest or lock file (e.g. package.json, Gemfile.lock etc) */
	targetFile?: string | null;
};

export type SnykV1Projects3 = {
	/** the project's package manifest file */
	targetFile?: string | null;
	/** specifies if the project was successfully imported */
	success?: boolean | null;
	/** the URL to the project */
	projectUrl?: string | null;
	/** the Snyk project publicId */
	projectId?: string | null;
};

export type SnykV1Projectsettings = {
	/** If set to `true`, Snyk will raise dependency upgrade PRs automatically. */
	autoDepUpgradeEnabled?: boolean | null;
	/** An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade. */
	autoDepUpgradeIgnoredDependencies?: Array<string> | null;
	/** The age (in days) that an automatic dependency check is valid for */
	autoDepUpgradeMinAge?: number | null;
	/** The limit on auto dependency upgrade PRs. */
	autoDepUpgradeLimit?: number | null;
	/** If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency. */
	pullRequestFailOnAnyVulns?: boolean | null;
	/** If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities */
	pullRequestFailOnlyForHighSeverity?: boolean | null;
	/** If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq */
	pullRequestTestEnabled?: boolean | null;
	/** assign Snyk pull requests */
	pullRequestAssignment?: string | null;
	/** Defines automatic remediation policies */
	autoRemediationPrs?: string | null;
};

export type SnykV1Projectsnapshots = {
	/** A list of the project's snapshots, ordered according to date (latest first). */
	snapshots?: Array<SnykV1Snapshots> | null;
	/** The total number of results */
	total?: number | null;
};

export type SnykV1Provisionnewbrokertokenresponse = {
	id?: string | null;
	provisionalBrokerToken?: string | null;
};

/** The classification of the ignore. */
export type SnykV1ReasonType = string;

export type SnykV1Removeatagfromaprojectresponse = {
	/** Tags now applied to the project */
	tags?: Array<SnykV1Tag> | null;
};

export type SnykV1Repositories = {
	alias?: string | null;
};

/** Can only be updated if `API_KEY` has edit access to request access settings. */
export type SnykV1RequestAccess = {
	/** Choose whether a user may request access to Snyk orgs in this group that they are not a member of. */
	enabled?: boolean | null;
};

/** Will only be returned if `API_KEY` has read access to request access settings. */
export type SnykV1RequestAccess1 = {
	/** Whether requesting access to the organization is enabled. */
	enabled?: boolean | null;
};

export type SnykV1Results = {
	/** The identifier of the package */
	id?: string | null;
	/** The name of the package */
	name?: string | null;
	/** The version of the package */
	version?: string | null;
	/** The latest version available for the specified package */
	latestVersion?: string | null;
	/** The timestamp for when the latest version of the specified package was published. */
	latestVersionPublishedDate?: string | null;
	/** The timestamp for when the specified package was first published. */
	firstPublishedDate?: string | null;
	/** True if the latest version of the package is marked as deprecated; False otherwise. */
	isDeprecated?: boolean | null;
	/** The numbers for those versions that are marked as deprecated */
	deprecatedVersions?: Array<string> | null;
	/** The identifiers of dependencies with issues that are depended upon as a result of this dependency */
	dependenciesWithIssues?: Array<string> | null;
	/** The package type of the dependency */
	type?: string | null;
	/** The number of critical severity issues in this dependency */
	issuesCritical?: number | null;
	/** The number of high severity issues in this dependency */
	issuesHigh?: number | null;
	/** The number of medium severity issues in this dependency */
	issuesMedium?: number | null;
	/** The number of low severity issues in this dependency */
	issuesLow?: number | null;
	/** The licenses of the dependency */
	licenses?: Array<SnykV1Licenses2> | null;
	/** The projects which depend on the dependency */
	projects?: Array<SnykV1Projects> | null;
};

export type SnykV1Results1 = {
	/** The identifier of the license */
	id?: string | null;
	severity?: (SnykV1Severity & SnykJsonValue) | null;
	/** Custom instructions assigned to this license */
	instructions?: string | null;
	/** The dependencies of projects in the organization which have the license */
	dependencies?: Array<SnykV1Dependencies1> | null;
	/** The projects which contain the license */
	projects?: Array<SnykV1Projects> | null;
};

export type SnykV1Results3 = {
	/** The date in the format `YYYY-MM-DD` */
	day?: string | null;
	/** The number of issues */
	count?: number | null;
	severity?: SnykV1Severity1 | null;
	fixable?: SnykV1Fixable | null;
};

export type SnykV1Results4 = {
	/** The date in the format `YYYY-MM-DD` */
	day?: string | null;
	/** The number of projects */
	count?: number | null;
};

export type SnykV1Results5 = {
	/** The number of tests conducted */
	count?: number | null;
	isPrivate?: SnykV1IsPrivate | null;
	issuesPrevented?: SnykV1IssuesPrevented | null;
};

export type SnykV1Results6 = {
	id?: string | null;
	url?: string | null;
};

export type SnykV1Retrieveawebhookresponse = {
	id?: string | null;
	url?: string | null;
};

export type SnykV1SNYKJAVACHQOSLOGBACK30208 = {
	CVSSv3?: string | null;
	credit?: Array<string> | null;
	cvssScore?: number | null;
	description?: string | null;
	disclosureTime?: string | null;
	fixedIn?: Array<string> | null;
	id?: string | null;
	identifiers?: SnykV1Identifiers2 | null;
	language?: string | null;
	mavenModuleName?: SnykV1MavenModuleName | null;
	moduleName?: string | null;
	packageManager?: string | null;
	packageName?: string | null;
	patches?: Array<string> | null;
	semver?: SnykV1Semver2 | null;
	severity?: string | null;
	title?: string | null;
};

export type SnykV1Sast = {
	/** Number of low severity vulnerabilities */
	low?: number | null;
	/** Number of medium severity vulnerabilities */
	medium?: number | null;
	/** Number of high severity vulnerabilities */
	high?: number | null;
	/** Number of critical severity vulnerabilities */
	critical?: number | null;
};

export type SnykV1SbtTestforissuesinapublicpackagebygroupidartifactidandversionresponse =
	{
		ok?: boolean | null;
		issues?: SnykV1Issues1 | null;
		dependencyCount?: number | null;
		org?: SnykV1Org1 | null;
		licensesPolicy?: string | null;
		packageManager?: string | null;
	};

/** The ranges that are vulnerable and unaffected by the issue (Non-IaC projects only) */
export type SnykV1Semver = {
	/** The ranges that are vulnerable to the issue. May be an array or a string. */
	vulnerable?: Array<string> | null;
	/** The ranges that are unaffected by the issue */
	unaffected?: string | null;
};

export type SnykV1Semver2 = {
	vulnerable?: Array<string> | null;
};

export type SnykV1Semver6 = {
	hashesRange?: Array<string> | null;
	vulnerable?: Array<string> | null;
	vulnerableHashes?: Array<string> | null;
};

export type SnykV1Semver7 = {
	vulnerable?: Array<string> | null;
	vulnerableHashes?: Array<string> | null;
};

/** The severity assigned to this license */
export type SnykV1Severity = string;

export type SnykV1Severity1 = {
	/** The number of critical severity issues */
	critical?: number | null;
	/** The number of high severity issues */
	high?: number | null;
	/** The number of medium severity issues */
	medium?: number | null;
	/** The number of low severity issues */
	low?: number | null;
};

export type SnykV1SeverityData = {
	/** The entity that assigned this CVSS vector */
	assigner?: string | null;
	/** The severity calculated via vector */
	severity?: string | null;
	/** The CVSS score that results from running the CVSS string (Non-IaC projects only) */
	baseScore?: number | null;
	/** The CVSS string that signifies how the CVSS score was calculated (Non-IaC projects only) */
	vector?: string | null;
	/** The CVSS version that is being described */
	cvssVersion?: string | null;
	/** The date severities was last modified */
	modificationTime?: string | null;
};

export type SnykV1Simplenotificationsettingrequest = {
	/** Whether notifications should be sent */
	enabled?: boolean | null;
};

export type SnykV1Simplenotificationsettingresponse =
	SnykV1Simplenotificationsettingrequest & {
		/** Whether the setting was found on the requested context directly or inherited from a parent */
		inherited?: boolean | null;
	};

export type SnykV1Snapshots = {
	/** The snapshot identifier */
	id?: string | null;
	/** The date that the snapshot was taken */
	created?: string | null;
	/** Number of dependencies of the project */
	totalDependencies?: number | null;
	issueCounts?: (SnykV1IssueCounts2 & SnykJsonValue) | null;
	imageId?: string | null;
	imageTag?: string | null;
	imageBaseImage?: string | null;
	imagePlatform?: string | null;
	method?: (SnykV1Method & SnykJsonValue) | null;
};

/** The place where the ignore rule was applied from */
export type SnykV1Source = string;

export type SnykV1Tag = {
	/** Alphanumeric including - and _ with a limit of 30 characters */
	key?: string | null;
	/** Alphanumeric including - and _ with a limit of 50 characters */
	value?: string | null;
};

export type SnykV1Tagbody = {
	/** Valid tag key. */
	key?: string | null;
	/** Valid tag value. */
	value?: string | null;
};

export type SnykV1TestCounts = {
	/** A list of test counts */
	results?: Array<SnykV1Results5> | null;
};

export type SnykV1TestDepGraphresponse = {
	ok?: boolean | null;
	packageManager?: string | null;
	issuesData?: SnykV1IssuesData | null;
	issues?: Array<SnykV1Issues18> | null;
	org?: SnykV1Org1 | null;
};

export type SnykV1TestGopkgtomlGopkglockFileresponse = {
	ok?: boolean | null;
	issues?: SnykV1Issues6 | null;
	dependencyCount?: number | null;
	org?: SnykV1Org1 | null;
	licensesPolicy?: string | null;
	packageManager?: string | null;
};

export type SnykV1Testcomposerjsoncomposerlockfileresponse = {
	ok?: boolean | null;
	issues?: SnykV1Issues1 | null;
	dependencyCount?: number | null;
	org?: SnykV1Org1 | null;
	licensesPolicy?: string | null;
	packageManager?: string | null;
};

export type SnykV1Testforissuesinapublicgembynameandversionresponse = {
	ok?: boolean | null;
	issues?: SnykV1Issues1 | null;
	dependencyCount?: number | null;
	org?: SnykV1Org1 | null;
	licensesPolicy?: string | null;
	packageManager?: string | null;
};

export type SnykV1Testforissuesinapublicpackagebygroupidartifactidandversionresponse =
	{
		ok?: boolean | null;
		issues?: SnykV1Issues1 | null;
		dependencyCount?: number | null;
		org?: SnykV1Org1 | null;
		licensesPolicy?: string | null;
		packageManager?: string | null;
	};

export type SnykV1Testforissuesinapublicpackagebygroupnameandversionresponse = {
	ok?: boolean | null;
	issues?: SnykV1Issues1 | null;
	dependencyCount?: number | null;
	org?: SnykV1Org1 | null;
	licensesPolicy?: string | null;
	packageManager?: string | null;
};

export type SnykV1Testforissuesinapublicpackagebynameandversionresponse = {
	ok?: boolean | null;
	issues?: SnykV1Issues4 | null;
	dependencyCount?: number | null;
	org?: SnykV1Org1 | null;
	licensesPolicy?: string | null;
	packageManager?: string | null;
};

export type SnykV1Testgemfilelockfileresponse = {
	ok?: boolean | null;
	issues?: SnykV1Issues10 | null;
	dependencyCount?: number | null;
	org?: SnykV1Org1 | null;
	licensesPolicy?: string | null;
	packageManager?: string | null;
};

export type SnykV1Testgradlefileresponse = {
	ok?: boolean | null;
	issues?: SnykV1Issues1 | null;
	dependencyCount?: number | null;
	org?: SnykV1Org1 | null;
	licensesPolicy?: string | null;
	packageManager?: string | null;
};

export type SnykV1Testmavenfileresponse = {
	ok?: boolean | null;
	issues?: SnykV1Issues3 | null;
	dependencyCount?: number | null;
	org?: SnykV1Org1 | null;
	licensesPolicy?: string | null;
	packageManager?: string | null;
};

export type SnykV1TestpackagejsonpackagelockjsonFileresponse = {
	ok?: boolean | null;
	issues?: SnykV1Issues5 | null;
	dependencyCount?: number | null;
	org?: SnykV1Org1 | null;
	licensesPolicy?: string | null;
	packageManager?: string | null;
};

export type SnykV1TestpackagejsonyarnlockFileresponse = {
	ok?: boolean | null;
	issues?: SnykV1Issues5 | null;
	dependencyCount?: number | null;
	org?: SnykV1Org1 | null;
	licensesPolicy?: string | null;
	packageManager?: string | null;
};

export type SnykV1Testrequirementstxtfileresponse = {
	ok?: boolean | null;
	issues?: SnykV1Issues1 | null;
	dependencyCount?: number | null;
	org?: SnykV1Org1 | null;
	licensesPolicy?: string | null;
	packageManager?: string | null;
};

export type SnykV1Testsbtfileresponse = {
	ok?: boolean | null;
	issues?: SnykV1Issues14 | null;
	dependencyCount?: number | null;
	org?: SnykV1Org1 | null;
	licensesPolicy?: string | null;
	packageManager?: string | null;
};

export type SnykV1TestvendorjsonFileresponse = {
	ok?: boolean | null;
	issues?: SnykV1Issues7 | null;
	dependencyCount?: number | null;
	org?: SnykV1Org1 | null;
	licensesPolicy?: string | null;
	packageManager?: string | null;
};

export type SnykV1Updateexistingintegrationresponse = {
	id?: string | null;
	brokerToken?: string | null;
};

export type SnykV1Vuln = {
	/** Number of low severity vulnerabilities */
	low?: number | null;
	/** Number of medium severity vulnerabilities */
	medium?: number | null;
	/** Number of high severity vulnerabilities */
	high?: number | null;
	/** Number of critical severity vulnerabilities */
	critical?: number | null;
};

export type SnykV1Vulnerability1 = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	type?: string | null;
	description?: string | null;
	functions?: Array<string> | null;
	from?: Array<string> | null;
	package?: string | null;
	version?: string | null;
	severity?: string | null;
	exploitMaturity?: string | null;
	language?: string | null;
	packageManager?: string | null;
	semver?: SnykV1Semver2 | null;
	publicationTime?: string | null;
	disclosureTime?: string | null;
	isUpgradable?: boolean | null;
	isPatchable?: boolean | null;
	isPinnable?: boolean | null;
	identifiers?: SnykV1Identifiers2 | null;
	credit?: Array<string> | null;
	CVSSv3?: string | null;
	cvssScore?: number | null;
	patches?: Array<string> | null;
	upgradePath?: Array<string> | null;
};

export type SnykV1Vulnerability13 = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	type?: string | null;
	description?: string | null;
	functions?: Array<
		SnykV1Function1 | (SnykV1Function11 & SnykJsonValue)
	> | null;
	from?: Array<string> | null;
	package?: string | null;
	version?: string | null;
	severity?: string | null;
	exploitMaturity?: string | null;
	language?: string | null;
	packageManager?: string | null;
	semver?: SnykV1Semver2 | null;
	publicationTime?: string | null;
	disclosureTime?: string | null;
	isUpgradable?: boolean | null;
	isPatchable?: boolean | null;
	isPinnable?: boolean | null;
	identifiers?: SnykV1Identifiers2 | null;
	credit?: Array<string> | null;
	CVSSv3?: string | null;
	cvssScore?: number | null;
	patches?: Array<string> | null;
	upgradePath?: Array<string> | null;
};

export type SnykV1Vulnerability2 = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	type?: string | null;
	description?: string | null;
	functions?: Array<
		SnykV1Function1 | (SnykV1Function11 & SnykJsonValue)
	> | null;
	from?: Array<string> | null;
	package?: string | null;
	version?: string | null;
	severity?: string | null;
	exploitMaturity?: string | null;
	language?: string | null;
	packageManager?: string | null;
	semver?: SnykV1Semver2 | null;
	publicationTime?: string | null;
	disclosureTime?: string | null;
	isUpgradable?: boolean | null;
	isPatchable?: boolean | null;
	isPinnable?: boolean | null;
	identifiers?: SnykV1Identifiers2 | null;
	credit?: Array<string> | null;
	CVSSv3?: string | null;
	cvssScore?: number | null;
	patches?: Array<string> | null;
	upgradePath?: Array<string> | null;
};

export type SnykV1Vulnerability3 = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	type?: string | null;
	description?: string | null;
	functions?: Array<SnykV1Function2> | null;
	from?: Array<string> | null;
	package?: string | null;
	version?: string | null;
	severity?: string | null;
	exploitMaturity?: string | null;
	language?: string | null;
	packageManager?: string | null;
	semver?: SnykV1Semver2 | null;
	publicationTime?: string | null;
	disclosureTime?: string | null;
	isUpgradable?: boolean | null;
	isPatchable?: boolean | null;
	isPinnable?: boolean | null;
	identifiers?: SnykV1Identifiers4 | null;
	credit?: Array<string> | null;
	CVSSv3?: string | null;
	cvssScore?: number | null;
	patches?: Array<SnykV1Patches2> | null;
	upgradePath?: Array<string> | null;
};

export type SnykV1Vulnerability4 = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	type?: string | null;
	description?: string | null;
	functions?: Array<SnykV1Function3 | (SnykV1Function2 & SnykJsonValue)> | null;
	from?: Array<string> | null;
	package?: string | null;
	version?: string | null;
	severity?: string | null;
	exploitMaturity?: string | null;
	language?: string | null;
	packageManager?: string | null;
	semver?: SnykV1Semver2 | null;
	publicationTime?: string | null;
	disclosureTime?: string | null;
	isUpgradable?: boolean | null;
	isPatchable?: boolean | null;
	isPinnable?: boolean | null;
	identifiers?: SnykV1Identifiers5 | null;
	credit?: Array<string> | null;
	CVSSv3?: string | null;
	cvssScore?: number | null;
	patches?: Array<SnykV1Patches2> | null;
	upgradePath?: Array<string> | null;
};

export type SnykV1Vulnerability5 = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	type?: string | null;
	description?: string | null;
	functions?: Array<string> | null;
	from?: Array<string> | null;
	package?: string | null;
	version?: string | null;
	severity?: string | null;
	exploitMaturity?: string | null;
	language?: string | null;
	packageManager?: string | null;
	semver?: SnykV1Semver6 | null;
	publicationTime?: string | null;
	disclosureTime?: string | null;
	isUpgradable?: boolean | null;
	isPatchable?: boolean | null;
	isPinnable?: boolean | null;
	identifiers?: SnykV1Identifiers2 | null;
	credit?: Array<string> | null;
	CVSSv3?: string | null;
	cvssScore?: number | null;
	patches?: Array<string> | null;
	upgradePath?: Array<string> | null;
};

export type SnykV1Vulnerability9 = {
	id?: string | null;
	url?: string | null;
	title?: string | null;
	type?: string | null;
	description?: string | null;
	functions?: Array<string> | null;
	from?: Array<string> | null;
	package?: string | null;
	version?: string | null;
	severity?: string | null;
	exploitMaturity?: string | null;
	language?: string | null;
	packageManager?: string | null;
	semver?: SnykV1Semver2 | null;
	publicationTime?: string | null;
	disclosureTime?: string | null;
	isUpgradable?: boolean | null;
	isPatchable?: boolean | null;
	isPinnable?: boolean | null;
	identifiers?: SnykV1Identifiers10 | null;
	credit?: Array<string> | null;
	CVSSv3?: string | null;
	cvssScore?: number | null;
	patches?: Array<string> | null;
	upgradePath?: Array<string> | null;
};

/** A reference to a version control system, with optional branch, tag, or revision information */
export type SnykVcsReference = {
	/** The VCS branch */
	branch?: string | null;
	/** Commit SHA or revision */
	revision?: string | null;
	/** The VCS tag, if applicable */
	tag?: string | null;
	/** A link to the VCS repository */
	url?: string | null;
};

/** The versioning scheme used by images in the repository. A versioning schema is a system for identifying and organizing different versions of a project. It is used to track changes and updates to the project over time, and to help users identify which version they are using. A versioning schema… */
export type SnykVersioningSchema =
	| SnykVersioningSchemaSemverType
	| SnykVersioningSchemaCustomType
	| SnykVersioningSchemaSingleSelectionType;

/** The Custom Schema type is a way for Snyk to understand your company’s container image tag versioning scheme, enabling Snyk to give more accurate base image upgrade recommendations. This schema type is essentially a regular expression that groups the different parts of an image’s tag into… */
export type SnykVersioningSchemaCustomType = {
	/** The regular expression used to describe the format of tags. Keep in mind that backslashes in the expression need to be escaped due to being encompassed in a JSON string. */
	expression?: string | null;
	/** A customizable string that can be set for a custom versioning schema to describe its meaning. This label has no function. */
	label?: string | null;
	type?: string | null;
};

export type SnykVersioningSchemaSemverType = {
	type?: string | null;
};

/** The Single Selection Versioning Schema allows manual setting of which image should be given as a recommendation. Only one image can be set as the current recommendation. If no images are set as the current selection, no recommendation will be given. It is recommended to use this versioning… */
export type SnykVersioningSchemaSingleSelectionType = {
	/** Whether this image should be the recommendation. Only one image can be selected at a given time. Setting this as true will remove previous selection. */
	is_selected?: boolean | null;
	type?: string | null;
};

export type SnykYarnBuildArgs = {
	root_workspace?: string | null;
};

export type SnykIoSnykApiCommonError = {
	/** An application-specific error code, expressed as a string value. */
	code?: string | null;
	/** A human-readable explanation specific to this occurrence of the problem. */
	detail?: string | null;
	/** A unique identifier for this particular occurrence of the problem. */
	id?: string | null;
	links?: SnykIoSnykApiCommonErrorLink | null;
	meta?: Record<string, SnykJsonValue> | null;
	source?: {
		parameter?: string | null;
		pointer?: string | null;
	} | null;
	/** The HTTP status code applicable to this problem, expressed as a string value. */
	status?: string | null;
	/** A short, human-readable summary of the problem that SHOULD NOT change from occurrence to occurrence of the problem, except for purposes of localization. */
	title?: string | null;
};

/** A link that leads to further details about this particular occurrance of the problem. */
export type SnykIoSnykApiCommonErrorLink = {
	about?: SnykIoSnykApiCommonLinkProperty | null;
};

export type SnykIoSnykApiCommonJsonApi = {
	/** Version of the JSON API specification this server supports. */
	version?: string | null;
};

export type SnykIoSnykApiCommonLinkObject = {
	href?: SnykIoSnykApiCommonLinkString | null;
	meta?: SnykIoSnykApiCommonMeta | null;
};

export type SnykIoSnykApiCommonLinkProperty =
	| SnykIoSnykApiCommonLinkString
	| SnykIoSnykApiCommonLinkObject;

export type SnykIoSnykApiCommonLinkString = string;

/** Free-form object that may contain non-standard information. */
export type SnykIoSnykApiCommonMeta = Record<string, SnykJsonValue>;

export type SnykIoSnykApiCommonPaginatedLinks = {
	first?: SnykIoSnykApiCommonLinkProperty | null;
	last?: SnykIoSnykApiCommonLinkProperty | null;
	next?: SnykIoSnykApiCommonLinkProperty | null;
	prev?: SnykIoSnykApiCommonLinkProperty | null;
	self?: SnykIoSnykApiCommonLinkProperty | null;
};

export type SnykIoSnykApiCommonRelatedLink = {
	related?: SnykIoSnykApiCommonLinkProperty | null;
};

export type SnykOperationInputs = {
	'aiBoms.create': {
		/** Org ID */
		org_id: string;
		/** When true, runs additional slower enrichment steps on the AI-BOM. */
		enriched?: boolean;
		data: SnykCreateAiBomRequestDataInput;
	};
	'aiBoms.get': {
		/** Org ID */
		org_id: string;
		/** The ai_bom id */
		ai_bom_id: string;
	};
	'aiBoms.getJob': {
		/** Org ID */
		org_id: string;
		/** The job id */
		job_id: string;
	};
	'aiBoms.upload': {
		/** Org ID */
		org_id: string;
		/** When true, runs additional slower enrichment steps on the AI-BOM. */
		enriched?: boolean;
		data: SnykCreateAndUploadAiBomRequestDataInput;
	};
	'appInstalls.create': {
		/** Org ID */
		org_id: string;
		data: {
			type?: 'app_install';
		};
		relationships: {
			app: {
				data: {
					id: SnykUuidInput;
					type: 'app';
				};
			};
		};
	};
	'appInstalls.delete': {
		/** Org ID */
		org_id: string;
		/** Install ID */
		install_id: string;
	};
	'appInstalls.list': {
		/** Expand relationships. */
		expand?: Array<'app'>;
		/** Organization ID */
		org_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'appInstalls.manageSecret': {
		/** Org ID */
		org_id: string;
		/** Install ID */
		install_id: string;
		data: {
			attributes: {
				/** Operation to perform: * `replace` - Replace existing secrets with a new generated secret * `create` - Add a new secret, preserving existing secrets * `delete` - Remove an existing secret by value */
				mode: 'replace' | 'create' | 'delete';
				/** Secret to delete when using `delete` mode */
				secret?: string;
			};
			type: 'app';
		};
	};
	'apps.create': {
		/** Org ID */
		org_id: string;
		data: {
			attributes: {
				access_token_ttl_seconds?: SnykAccessTokenTtlSecondsInput;
				context: SnykContext0Input;
				name: SnykAppNameInput;
				redirect_uris: SnykRedirectUrisInput;
				scopes: SnykScopesInput;
			};
			type: 'app';
		};
	};
	'apps.delete': {
		/** Org ID */
		org_id: string;
		/** App ID */
		app_id: SnykUuidInput;
	};
	'apps.get': {
		/** Org ID */
		org_id: string;
		/** App ID */
		app_id: SnykUuidInput;
	};
	'apps.list': {
		/** Org ID */
		org_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'apps.manageSecret': {
		/** Org ID */
		org_id: string;
		/** App ID */
		app_id: SnykUuidInput;
		data: {
			attributes: {
				/** Operation to perform: * `replace` - Replace existing secrets with a new generated secret * `create` - Add a new secret, preserving existing secrets * `delete` - Remove an existing secret by value */
				mode: 'replace' | 'create' | 'delete';
				/** Secret to delete when using `delete` mode */
				secret?: string;
			};
			type: 'app';
		};
	};
	'apps.update': {
		/** Org ID */
		org_id: string;
		/** App ID */
		app_id: SnykUuidInput;
		data: {
			attributes?: {
				access_token_ttl_seconds?: SnykAccessTokenTtlSecondsInput;
				name?: SnykAppNameInput;
				redirect_uris?: SnykRedirectUrisInput;
			};
			type?: 'app';
		};
	};
	'auditLogs.search': {
		/** The ID of the organization. */
		org_id: string;
		/** The ID for the next page of results. */
		cursor?: string;
		/** The start date (inclusive) of the audit logs search. If not specified, the start of yesterday is used. Dates should be formatted as RFC3339, e.g. 2024-01-02T16:30:00Z. */
		from?: string;
		/** The end date (exclusive) of the audit logs search. Dates should be formatted as RFC3339, e.g. 2024-01-02T16:30:00Z. */
		to?: string;
		/** Number of results to return per page. */
		size?: number;
		/** Order in which results are returned. */
		sort_order?: 'ASC' | 'DESC';
		/** Filter logs by user ID. */
		user_id?: string;
		/** Filter logs by project ID. */
		project_id?: string;
		/** Filter logs by event types, cannot be used in conjunction with exclude_events parameter. */
		events?: Array<string>;
		/** Exclude event types from results, cannot be used in conjunctions with events parameter. */
		exclude_events?: Array<string>;
	};
	'brokerConnections.list': {
		/** Org ID */
		org_id: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'cloud.environments.create': {
		/** Organization ID */
		org_id: string;
		data: {
			attributes?: SnykEnvironmentCreateAttributesInput;
			type: SnykEnvironmentTypeInput;
		};
	};
	'cloud.environments.delete': {
		/** Organization ID */
		org_id: string;
		/** Unique identifier for an environment */
		environment_id: string;
	};
	'cloud.environments.list': {
		/** Organization ID */
		org_id: string;
		/** Return environments created after this date */
		created_after?: string;
		/** Return environments created before this date */
		created_before?: string;
		/** Return environments updated after this date */
		updated_after?: string;
		/** Return environments updated before this date */
		updated_before?: string;
		/** Filter environments by name (multi-value, comma-separated) */
		name?: SnykEnvironmentNameInput;
		/** Filter environments by kind (multi-value, comma-separated): aws */
		kind?: SnykEnvironmentKindInput;
		/** Filter environments by latest scan status (multi-value, comma-separated) */
		status?: 'queued' | 'in_progress' | 'success' | 'error' | 'null';
		/** Filter environments by environment ID (multi-value, comma-separated) */
		id?: string;
		/** Filter environments by project ID */
		project_id?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'cloud.environments.update': {
		/** Organization ID */
		org_id: string;
		/** Unique identifier for an environment */
		environment_id: string;
		data: {
			attributes?: SnykEnvironmentUpdateAttributesInput;
			id: string;
			type: SnykEnvironmentTypeInput;
		};
	};
	'cloud.permissions.generate': {
		/** Organization ID */
		org_id: string;
		data: {
			attributes: SnykCreatePermissionsAttributesInput;
			type: string;
		};
	};
	'cloud.resources.list': {
		/** Organization ID */
		org_id: string;
		/** Filter resources by environment ID (multi-value, comma-separated) */
		environment_id?: string;
		/** Filter resources by resource type (multi-value, comma-separated) */
		resource_type?: string;
		/** Filter resources by resource ID (multi-value, comma-separated) */
		resource_id?: string;
		/** Filter resources by native ID (multi-value, comma-separated) (AWS ARN) */
		native_id?: string;
		/** Filter resources by resource UUID (multi-value, comma-separated) */
		id?: string;
		/** Filter resources by platform (multi-value, comma-separated): aws */
		platform?: string;
		/** Filter resources by name (multi-value, comma-separated) */
		name?: string;
		/** Filter resources by kind (multi-value, comma-separated): cloud */
		kind?: SnykResourceKindInput;
		/** Filter resources by location (multi-value, comma-separated) (AWS region) */
		location?: string;
		/** Filter resources by whether they have been removed or not. */
		removed?: boolean;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'cloud.scans.create': {
		/** Organization ID */
		org_id: string;
		data: {
			attributes?: SnykScanCreateAttributesInput;
			relationships?: SnykScanCreateRelationshipsInput;
			type: SnykScanTypeInput;
		};
	};
	'cloud.scans.get': {
		/** Organization ID */
		org_id: string;
		/** Scan ID */
		scan_id: string;
	};
	'cloud.scans.list': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Organization ID */
		org_id: string;
	};
	'collections.addProjects': {
		/** Org ID */
		org_id: string;
		/** Unique identifier for a collection */
		collection_id: string;
		/** IDs of items to add to a collection */
		data: Array<{
			id: string;
			/** Type of the item id */
			type: 'project';
		}>;
	};
	'collections.create': {
		/** Org ID */
		org_id: string;
		data: {
			attributes: {
				name: SnykNameInput;
			};
			type: SnykTypesInput;
		};
	};
	'collections.delete': {
		/** Org ID */
		org_id: string;
		/** Unique identifier for a collection */
		collection_id: string;
	};
	'collections.get': {
		/** Org ID */
		org_id: string;
		/** Unique identifier for a collection */
		collection_id: string;
	};
	'collections.list': {
		/** Org ID */
		org_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Return collections sorted by the specified attributes */
		sort?: 'name' | 'projectsCount' | 'issues';
		/** Return collections sorted in the specified direction */
		direction?: 'ASC' | 'DESC';
		/** Return collections which names include the provided string */
		name?: string;
		/** Return collections where is_generated matches the provided boolean */
		is_generated?: boolean;
	};
	'collections.listProjects': {
		/** Org ID */
		org_id: string;
		/** Unique identifier for a collection */
		collection_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Return projects sorted by the specified attributes */
		sort?: 'imported' | 'last_tested_at' | 'issues';
		/** Return projects sorted in the specified direction */
		direction?: 'ASC' | 'DESC';
		/** Return projects that belong to the provided targets */
		target_id?: Array<string>;
		/** Return projects that are with or without issues */
		show?: Array<'vuln-groups' | 'clean-groups'>;
		/** Return projects that match the provided integration types */
		integration?: Array<
			| 'acr'
			| 'api'
			| 'artifactory-cr'
			| 'aws-lambda'
			| 'azure-functions'
			| 'azure-repos'
			| 'bitbucket-cloud'
			| 'bitbucket-connect-app'
			| 'bitbucket-server'
			| 'cli'
			| 'cloud-foundry'
			| 'digitalocean-cr'
			| 'docker-hub'
			| 'ecr'
			| 'gcr'
			| 'github-cr'
			| 'github-enterprise'
			| 'github'
			| 'gitlab-cr'
			| 'gitlab'
			| 'google-artifact-cr'
			| 'harbor-cr'
			| 'heroku'
			| 'ibm-cloud'
			| 'kubernetes'
			| 'nexus-cr'
			| 'pivotal'
			| 'quay-cr'
			| 'terraform-cloud'
		>;
	};
	'collections.removeProjects': {
		/** Org ID */
		org_id: string;
		/** Unique identifier for a collection */
		collection_id: string;
		/** IDs of items to remove from a collection */
		data: Array<{
			id: string;
			/** Type of the item id */
			type: 'project';
		}>;
	};
	'collections.update': {
		/** Org ID */
		org_id: string;
		/** Unique identifier for a collection */
		collection_id: string;
		data: {
			attributes: {
				name: SnykNameInput;
			};
			id?: string;
			type: SnykTypesInput;
		};
	};
	'containerImages.get': {
		/** Org ID */
		org_id: string;
		/** Image ID */
		image_id: string;
	};
	'containerImages.list': {
		/** Org ID */
		org_id: string;
		/** A comma-separated list of Image IDs */
		image_ids?: Array<string>;
		/** The image Operating System and processor architecture */
		platform?:
			| 'aix/ppc64'
			| 'android/386'
			| 'android/amd64'
			| 'android/arm'
			| 'android/arm/v5'
			| 'android/arm/v6'
			| 'android/arm/v7'
			| 'android/arm64'
			| 'android/arm64/v8'
			| 'darwin/amd64'
			| 'darwin/arm'
			| 'darwin/arm/v5'
			| 'darwin/arm/v6'
			| 'darwin/arm/v7'
			| 'darwin/arm64'
			| 'darwin/arm64/v8'
			| 'dragonfly/amd64'
			| 'freebsd/386'
			| 'freebsd/amd64'
			| 'freebsd/arm'
			| 'freebsd/arm/v5'
			| 'freebsd/arm/v6'
			| 'freebsd/arm/v7'
			| 'illumos/amd64'
			| 'ios/arm64'
			| 'ios/arm64/v8'
			| 'js/wasm'
			| 'linux/386'
			| 'linux/amd64'
			| 'linux/arm'
			| 'linux/arm/v5'
			| 'linux/arm/v6'
			| 'linux/arm/v7'
			| 'linux/arm64'
			| 'linux/arm64/v8'
			| 'linux/loong64'
			| 'linux/mips'
			| 'linux/mipsle'
			| 'linux/mips64'
			| 'linux/mips64le'
			| 'linux/ppc64'
			| 'linux/ppc64le'
			| 'linux/riscv64'
			| 'linux/s390x'
			| 'linux/x86_64'
			| 'netbsd/386'
			| 'netbsd/amd64'
			| 'netbsd/arm'
			| 'netbsd/arm/v5'
			| 'netbsd/arm/v6'
			| 'netbsd/arm/v7'
			| 'openbsd/386'
			| 'openbsd/amd64'
			| 'openbsd/arm'
			| 'openbsd/arm/v5'
			| 'openbsd/arm/v6'
			| 'openbsd/arm/v7'
			| 'openbsd/arm64'
			| 'openbsd/arm64/v8'
			| 'plan9/386'
			| 'plan9/amd64'
			| 'plan9/arm'
			| 'plan9/arm/v5'
			| 'plan9/arm/v6'
			| 'plan9/arm/v7'
			| 'solaris/amd64'
			| 'windows/386'
			| 'windows/amd64'
			| 'windows/arm'
			| 'windows/arm/v5'
			| 'windows/arm/v6'
			| 'windows/arm/v7'
			| 'windows/arm64'
			| 'windows/arm64/v8';
		/** The container registry names */
		names?: Array<SnykImageNameInput>;
		/** Number of results to return per page */
		limit?: number;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
	};
	'containerImages.listTargetRefs': {
		/** Org ID */
		org_id: string;
		/** Image ID */
		image_id: string;
		/** Number of results to return per page */
		limit?: number;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
	};
	'containerImportPolicies.create': {
		/** Org ID */
		org_id: string;
		/** Container Registry Integration ID */
		integration_id: string;
		data: {
			attributes: SnykContainerRegistryImportPolicyAttributesInput;
			type: 'container_registry_import_policy';
		};
	};
	'containerImportPolicies.delete': {
		/** Org ID */
		org_id: string;
		/** Container Registry Integration ID */
		integration_id: string;
	};
	'containerImportPolicies.dryRun': {
		/** Org ID */
		org_id: string;
		/** Container Registry Integration ID */
		integration_id: string;
		data: {
			attributes: SnykContainerRegistryImportPolicyAttributesInput;
			type: 'container_registry_import_policy';
		};
	};
	'containerImportPolicies.get': {
		/** Org ID */
		org_id: string;
		/** Container Registry Integration ID */
		integration_id: string;
	};
	'containerImportPolicies.getDryRun': {
		/** Org ID */
		org_id: string;
		/** Container Registry Integration ID */
		integration_id: string;
		/** Dry run job ID */
		job_id: string;
	};
	'containerImportPolicies.update': {
		/** Org ID */
		org_id: string;
		/** Container Registry Integration ID */
		integration_id: string;
		data: {
			attributes: SnykContainerRegistryImportPolicyAttributesInput;
			id?: SnykIntegrationIdInput;
			type: 'container_registry_import_policy';
		};
	};
	'customBaseImages.create': {
		data: {
			attributes: SnykCustomBaseImageAttributesInput;
			/** This should always be "custom_base_image" */
			type: string;
		};
	};
	'customBaseImages.delete': {
		/** Unique identifier for custom base image */
		custombaseimage_id: string;
	};
	'customBaseImages.get': {
		/** Unique identifier for custom base image */
		custombaseimage_id: string;
	};
	'customBaseImages.list': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** The ID of the container project that the custom base image is based off of. */
		project_id?: string;
		/** The organization ID of the custom base image */
		org_id?: string;
		/** The group ID of the custom base image */
		group_id?: string;
		/** The image repository */
		repository?: string;
		/** The image tag */
		tag?: string;
		/** Whether this image should be recommended as a base image upgrade */
		include_in_recommendations?: boolean;
		/** Which column to sort by. If sorting by version, the versioning schema is used. */
		sort_by?: 'repository' | 'tag' | 'version';
		/** Which direction to sort */
		sort_direction?: 'ASC' | 'DESC';
	};
	'customBaseImages.update': {
		/** Unique identifier for custom base image */
		custombaseimage_id: string;
		data: {
			attributes: {
				include_in_recommendations?: boolean;
				versioning_schema?: SnykVersioningSchemaInput;
			};
			/** The ID of the custom base image that should be updated. (Same one used in the URI) */
			id?: string;
			/** This should always be "custom_base_image" */
			type: string;
		};
	};
	'depGraphs.monitor': {
		/** The organization to test the package with. */
		org?: string;
		/** Will prune large dep-graphs by removing identical sub-graphs under a top level dependency. If you receive a 422 error, it's likely that your dep-graph is too large to monitor. Pruning can help reduce the number of repetative paths but still retain at least one fully resolved path to ensure… */
		'prune-dep-graph'?: boolean;
		depGraph: SnykV1MonitorDepGraphDataInput;
		meta?: SnykV1MonitorMetaDataInput;
	};
	'depGraphs.test': {
		/** The organization to test the package with. */
		org?: string;
		depGraph: SnykV1DepGraphDataInput;
	};
	'dependencies.list': {
		/** The organization ID to list projects for. */
		orgId: string;
		/** The field to sort results by. */
		sortBy?: SnykV1SortByInput;
		/** The direction to sort results by. */
		order?: SnykV1OrderInput;
		/** The page of results to fetch. */
		page?: number;
		/** The number of results to fetch per page (maximum is 1000). */
		perPage?: number;
		filters?: SnykV1Filters4Input;
	};
	'ecosystemPackages.get': {
		/** Org ID */
		org_id: string;
		/** The package ecosystem */
		ecosystem: 'npm' | 'pypi' | 'maven' | 'nuget' | 'golang';
		/** Package name (URL encoded if needed) */
		package_name: string;
	};
	'ecosystemPackages.getVersion': {
		/** Org ID */
		org_id: string;
		/** The package ecosystem */
		ecosystem: 'npm' | 'pypi' | 'maven' | 'nuget' | 'golang';
		/** Package name (URL encoded if needed) */
		package_name: string;
		/** Package version (URL encoded if needed). Accepts semantic versioning formats (e.g., 1.2.3, v1.2.3). Note: Golang commit hashes are NOT supported. */
		package_version: string;
	};
	'entitlements.get': {
		/** The organization ID to query the entitlement for. */
		orgId: string;
		/** The entitlement to query. */
		entitlementKey: SnykV1EntitlementKeyInput & SnykJsonValue;
	};
	'entitlements.list': {
		/** The organization ID to list entitlements for. */
		orgId: string;
	};
	'exports.create': {
		/** Org ID */
		org_id: string;
		/** Optional parameter to include deleted issues in results */
		include_deleted?: string;
		/** Optional parameter to include disabled issues in results */
		include_deactivated?: string;
		data: {
			attributes: SnykExportOrgAttributesInput;
			type: SnykTypesInput;
		};
	};
	'exports.getResult': {
		/** Org ID */
		org_id: string;
		/** Unique export identifier */
		export_id: string;
	};
	'exports.getStatus': {
		/** Org ID */
		org_id: string;
		/** Unique export identifier */
		export_id: string;
	};
	'findingsDocuments.create': {
		/** Snyk Org ID under which to run or query information about a Job or Test. */
		org_id: string;
		data: {
			attributes: SnykFindingsDocumentAttributesInput;
			type: 'findings_document_requests';
		};
	};
	'findingsDocuments.get': {
		/** Snyk Org ID under which to run or query information about a Job or Test. */
		org_id: string;
		/** ID of a completed Findings document. */
		document_id: string;
	};
	'findingsDocuments.getJob': {
		/** Snyk Org ID under which to run or query information about a Job or Test. */
		org_id: string;
		/** Job ID returned from the Test API to query. */
		job_id: string;
	};
	'groups.appInstalls.create': {
		/** Group ID */
		group_id: string;
		data: {
			type?: 'app_install';
		};
		relationships: {
			app: {
				data: {
					id: SnykUuidInput;
					type: 'app';
				};
			};
		};
	};
	'groups.appInstalls.delete': {
		/** Group ID */
		group_id: string;
		/** Install ID */
		install_id: string;
	};
	'groups.appInstalls.list': {
		/** Expand relationships. */
		expand?: Array<'app'>;
		/** Group ID */
		group_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'groups.appInstalls.manageSecret': {
		/** Group ID */
		group_id: string;
		/** Install ID */
		install_id: string;
		data: {
			attributes: {
				/** Operation to perform: * `replace` - Replace existing secrets with a new generated secret * `create` - Add a new secret, preserving existing secrets * `delete` - Remove an existing secret by value */
				mode: 'replace' | 'create' | 'delete';
				/** Secret to delete when using `delete` mode */
				secret?: string;
			};
			type: 'app';
		};
	};
	'groups.assets.get': {
		/** Unique identifier for the Asset */
		asset_id: string;
		/** Group ID */
		group_id: string;
	};
	'groups.assets.listProjects': {
		/** Group ID */
		group_id: string;
		/** Unique identifier for the Asset */
		asset_id: string;
		/** Return records after the record identified by cursor position starting_after */
		starting_after?: string;
		/** Return records before the record identified by cursor position ending_before */
		ending_before?: string;
		/** Number of records to return */
		limit?: number;
	};
	'groups.assets.listRelatedAssets': {
		/** Group ID */
		group_id: string;
		/** Unique identifier for the Asset */
		asset_id: string;
		/** Return records after the record identified by cursor position starting_after */
		starting_after?: string;
		/** Return records before the record identified by cursor position ending_before */
		ending_before?: string;
		/** Number of records to return */
		limit?: number;
		/** Filter by asset type */
		type?: 'repository' | 'package' | 'image';
	};
	'groups.assets.search': {
		/** Group ID */
		group_id: string;
		query?: {
			attributes: SnykSearchAttributesObjectInput;
		};
	};
	'groups.assets.update': {
		/** Unique identifier for the Asset */
		asset_id: string;
		/** Group ID */
		group_id: string;
		data: SnykUpdateAssetRequestDataInput;
	};
	'groups.auditLogs.search': {
		/** The ID of the Group. */
		group_id: string;
		/** The ID for the next page of results. */
		cursor?: string;
		/** The start date (inclusive) of the audit logs search. If not specified, the start of yesterday is used. Dates should be formatted as RFC3339, e.g. 2024-01-02T16:30:00Z. */
		from?: string;
		/** The end date (exclusive) of the audit logs search. Dates should be formatted as RFC3339, e.g. 2024-01-02T16:30:00Z. */
		to?: string;
		/** Number of results to return per page. */
		size?: number;
		/** Order in which results are returned. */
		sort_order?: 'ASC' | 'DESC';
		/** Filter logs by user ID. */
		user_id?: string;
		/** Filter logs by project ID. */
		project_id?: string;
		/** Filter logs by event types, cannot be used in conjunction with exclude_events parameter. */
		events?: Array<string>;
		/** Exclude event types from results, cannot be used in conjunctions with events parameter. */
		exclude_events?: Array<string>;
	};
	'groups.brokerSettings.create': {
		/** Group ID */
		group_id: string;
		data?: Record<string, SnykJsonValue>;
	};
	'groups.brokerSettings.delete': {
		/** Group ID */
		group_id: string;
	};
	'groups.brokerSettings.get': {
		/** Group ID */
		group_id: string;
	};
	'groups.exports.create': {
		/** Group ID */
		group_id: string;
		/** Optional parameter to include deleted issues in results */
		include_deleted?: string;
		/** Optional parameter to include disabled issues in results */
		include_deactivated?: string;
		data: {
			attributes: SnykExportGroupAttributesInput;
			type: SnykTypesInput;
		};
	};
	'groups.exports.getResult': {
		/** Group ID */
		group_id: string;
		/** Unique export identifier */
		export_id: string;
	};
	'groups.exports.getStatus': {
		/** Group ID */
		group_id: string;
		/** Unique export identifier */
		export_id: string;
	};
	'groups.get': {
		/** Unique identifier of the group. */
		group_id: string;
	};
	'groups.iacSettings.get': {
		/** The id of the group whose Infrastructure as Code settings are requested */
		group_id: string;
	};
	'groups.iacSettings.update': {
		/** The id of the group whose Infrastructure as Code settings are getting updated */
		group_id: string;
		data?: SnykGroupIacSettingsRequestInput;
	};
	'groups.inventoryAssets.createSearch': {
		/** The unique identifier of the group */
		group_id: string;
		data?: {
			attributes?: {
				filter?: SnykRsqlFilterStringInput;
				/** Number of results to return per page */
				limit?: number;
				/** Whether to include the total count of results in the response meta object. When `with` is provided, the count will be included in the response meta object. When `only` is provided, the count will be included in the response meta object and no data will be returned. */
				meta_count?: 'with' | 'only';
				/** Comma-separated sort fields. Prefix with `-` for descending order. Supported fields: - `created_at` - Asset creation timestamp - `updated_at` - Asset last update timestamp - `type` - Asset type (container_images) - `class` - Asset class - `risk_score` - Asset risk score (max across project… */
				sort?: string;
			};
			type?: 'searches';
		};
	};
	'groups.inventoryAssets.get': {
		/** The unique identifier of the group */
		group_id: string;
		/** The unique identifier of the asset */
		asset_id: string;
		/** Sparse fieldsets allow clients to request only specific fields for a given resource type. Use the format `fields[<type>]=field1,field2` where `<type>` is the JSON:API resource type. Container image fields (use with `fields[container_images]`): - `class` - Classification of the asset - `registry`… */
		fields?: Record<string, string>;
	};
	'groups.inventoryAssets.getId': {
		/** The unique identifier of the group */
		group_id: string;
		/** JSON:API asset type to search within, such as repositories, container_images, or sboms */
		type: string;
		/** Required when type is incubating. */
		subtype?: string;
		/** Natural key or alias. A natural key match is preferred over an alias match. */
		key: string;
	};
	'groups.inventoryAssets.list': {
		/** The unique identifier of the group */
		group_id: string;
		/** RSQL filter expression for filtering results. See schema for full documentation. */
		filter?: SnykRsqlFilterStringInput;
		/** Comma-separated sort fields. Prefix with `-` for descending order. */
		sort?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
		/** Sparse fieldsets allow clients to request only specific fields for a given resource type. Use the format `fields[<type>]=field1,field2` where `<type>` is the JSON:API resource type. Container image fields (use with `fields[container_images]`): - `class` - Classification of the asset - `registry`… */
		fields?: Record<string, string>;
		/** Provide summary count in the response meta object when requested. When `with` is provided, the count will be included in the response meta object. When `only` is provided, the count will be included in the response meta object and no data will be returned. */
		meta_count?: 'with' | 'only';
	};
	'groups.inventoryAssets.listFilterValues': {
		/** The unique identifier of the group */
		group_id: string;
		/** The UUID of the filter field to get values for (from the filter fields list endpoint) */
		filter_id: string;
		/** Full text search term to filter the list of values. If keys_only is true, this will filter the keys of the object filter values. If key is provided, this will filter the value for the specific key of the object filter values. */
		q?: string;
		/** Number of results to return */
		limit?: number;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
		/** Return only the keys of the object filter values */
		keys_only?: boolean;
		/** Return only the value for a specific key of the object filter values */
		key?: string;
	};
	'groups.inventoryAssets.listFilters': {
		/** The unique identifier of the group */
		group_id: string;
		/** Comma-separated list of asset types to filter the available filter fields */
		asset_types?: string;
		/** Number of results to return */
		limit?: number;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
	};
	'groups.inventoryAssets.listGroupingValues': {
		/** The unique identifier of the group */
		group_id: string;
		/** The UUID of the group field to get values for (from the group fields list endpoint) */
		group_field_id: string;
		/** Comma-separated list of asset types to filter the aggregation */
		asset_types?: string;
		/** RSQL filter expression for filtering which assets are included in aggregation. Supports the same syntax as the main search filter including full text search with the `q` field. See the RsqlFilterString schema for complete documentation. */
		filter?: SnykRsqlFilterStringInput;
		/** Comma-separated sort fields for group values. Prefix with `-` for descending order. Multiple sort fields are supported (e.g., `-issues,count`). Defaults to `created_at` (ascending) when not specified. Results are always tie-broken by `value` for deterministic ordering. Available sort fields: -… */
		sort?: string;
		/** Maximum number of group values to return */
		limit?: number;
		/** Cursor for forward pagination */
		starting_after?: string;
		/** Cursor for backward pagination */
		ending_before?: string;
		/** Meta fields to include in the response. Multiple fields can be specified. Available fields: - `count` - Number of assets with this value - `created_at` - Aggregated asset creation timestamp (default aggregation: last) - `last_seen_at` - Aggregated last_seen_at timestamp (default aggregation:… */
		meta_fields?: Array<
			| 'count'
			| 'created_at'
			| 'last_seen_at'
			| 'updated_at'
			| 'risk_score'
			| 'issues'
			| 'labels'
			| 'tags'
			| 'built_at'
			| 'all'
		>;
		/** Per-field aggregate function override for meta fields. All fields default to `last` when not specified. `max`/`min` compute the SQL MAX/MIN across all assets in the group (scalar fields only). `first`/`last` returns the value from the single asset with the earliest/latest updated_at in the group… */
		aggregate?: {
			built_at?: 'max' | 'min' | 'first' | 'last';
			created_at?: 'max' | 'min' | 'first' | 'last';
			issues?: 'first' | 'last' | 'sum';
			labels?: 'first' | 'last' | 'sum';
			last_seen_at?: 'max' | 'min' | 'first' | 'last';
			risk_score?: 'max' | 'min' | 'first' | 'last' | 'sum';
			tags?: 'first' | 'last' | 'sum';
			updated_at?: 'max' | 'min' | 'first' | 'last';
		};
	};
	'groups.inventoryAssets.listGroupings': {
		/** The unique identifier of the group */
		group_id: string;
		/** Comma-separated list of asset types to filter group fields */
		asset_types?: string;
		/** Maximum number of results to return */
		limit?: number;
		/** Cursor for forward pagination */
		starting_after?: string;
		/** Cursor for backward pagination */
		ending_before?: string;
	};
	'groups.inventoryAssets.listProjects': {
		/** The unique identifier of the group */
		group_id: string;
		/** The unique identifier of the asset */
		asset_id: string;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
		/** Maximum number of results to return per page */
		limit?: number;
		/** Filter projects by canonical status. - `with`: Returns all projects (canonical attribute is populated). - `only`: Returns only canonical projects (those used for vulnerability counts). - `none`: Returns only non-canonical projects. When omitted, returns all projects without canonical filtering. */
		canonical?: 'with' | 'only' | 'none';
		/** Filter projects by target ID. When provided, returns only projects that belong to the specified target. When omitted, returns projects from all targets. */
		target_id?: string;
		/** Sort field with optional direction prefix. Prefix with `-` for descending order. Supported fields: - `snapshot_created_at` - Snapshot creation timestamp - `issues` - Issue counts by severity (critical, high, medium, low) When omitted, results are ordered by `snapshot_created_at` ascending. */
		sort?:
			| 'snapshot_created_at'
			| '-snapshot_created_at'
			| 'issues'
			| '-issues';
	};
	'groups.inventoryAssets.listSearchResults': {
		/** The unique identifier of the group */
		group_id: string;
		/** The unique identifier of the search operation */
		search_id: string;
		/** Sort order for results (e.g., -created_at for descending) */
		sort?: string;
		/** Maximum number of results to return */
		limit?: number;
		/** Cursor for forward pagination */
		starting_after?: string;
		/** Cursor for backward pagination */
		ending_before?: string;
		/** Sparse fieldsets allow clients to request only specific fields for a given resource type. Use the format `fields[<type>]=field1,field2` where `<type>` is the JSON:API resource type. Container image fields (use with `fields[container_images]`): - `class` - Classification of the asset - `registry`… */
		fields?: Record<string, string>;
	};
	'groups.inventoryAssets.listTargets': {
		/** The unique identifier of the group */
		group_id: string;
		/** The unique identifier of the asset */
		asset_id: string;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
		/** Maximum number of results to return per page */
		limit?: number;
	};
	'groups.inventoryAssets.lookup': {
		/** The unique identifier of the group */
		group_id: string;
		/** JSON:API asset type to search within, such as repositories, container_images, or sboms */
		type: string;
		/** Required when type is incubating. */
		subtype?: string;
		/** Natural key or alias. A natural key match is preferred over an alias match. */
		key: string;
		/** Sparse fieldsets allow clients to request only specific fields for a given resource type. Use the format `fields[<type>]=field1,field2` where `<type>` is the JSON:API resource type. Container image fields (use with `fields[container_images]`): - `class` - Classification of the asset - `registry`… */
		fields?: Record<string, string>;
	};
	'groups.inventoryAssets.update': {
		/** The unique identifier of the group */
		group_id: string;
		/** The unique identifier of the asset */
		asset_id: string;
		data: SnykAssetSinglePatchDataInput;
	};
	'groups.inventoryAssets.updateMany': {
		/** The unique identifier of the group */
		group_id: string;
		data: Array<SnykAssetPatchDataInput>;
	};
	'groups.issues.get': {
		/** Group ID */
		group_id: string;
		/** Issue ID */
		issue_id: string;
		/** A filter to include data flows for Code issues. */
		include_code_flows?: boolean;
	};
	'groups.issues.list': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Group ID */
		group_id: string;
		/** A scan item id to filter issues through their scan item relationship. */
		'scan_item.id'?: string;
		/** A scan item types to filter issues through their scan item relationship. */
		'scan_item.type'?: SnykScanItemTypeInput;
		/** An issue type to filter issues. */
		type?: SnykTypeDefInput;
		/** A filter to select issues updated before this date. */
		updated_before?: string;
		/** A filter to select issues updated after this date. */
		updated_after?: string;
		/** A filter to select issues created before this date. */
		created_before?: string;
		/** A filter to select issues created after this date. */
		created_after?: string;
		/** A filter to select issues from one or more target [sources](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-projects#origin-or-source). */
		source_types?: Array<SnykSourceTypeInput>;
		/** A filter to select issues from monitored or deactivated projects. */
		project_status?: SnykProjectStatusInput;
		/** One or more effective severity levels to filter issues. */
		effective_severity_level?: Array<
			'info' | 'low' | 'medium' | 'high' | 'critical'
		>;
		/** An issue's status */
		status?: Array<'open' | 'resolved'>;
		/** Whether an issue is ignored or not. */
		ignored?: boolean;
		/** A filter to include data flows for Code issues. */
		include_code_flows?: boolean;
	};
	'groups.list': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'groups.memberships.create': {
		/** The ID of the group */
		group_id: string;
		data: {
			relationships: {
				group: {
					data: {
						id: string;
						/** Always "group" */
						type?: 'group';
					};
				};
				role: {
					data: {
						id: string;
						/** Always "group_role" */
						type?: 'group_role';
					};
				};
				user: {
					data: {
						id: string;
						/** Always "user" */
						type?: 'user';
					};
				};
			};
			/** type of membership according to its entity */
			type?: 'group_membership';
		};
	};
	'groups.memberships.delete': {
		/** The ID of the group */
		group_id: string;
		/** The ID of the Group Membership */
		membership_id: string;
		/** indicates whether to delete the child org memberships of the group membership. */
		cascade?: boolean;
	};
	'groups.memberships.list': {
		/** The ID of the group */
		group_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Which column to sort by. */
		sort_by?:
			| 'username'
			| 'user_display_name'
			| 'email'
			| 'login_method'
			| 'role_name';
		/** Order in which results are returned. */
		sort_order?: 'ASC' | 'DESC';
		/** Filter the response by Users that match the provided email */
		email?: string;
		/** Filter the response by Users that match the provided user ID */
		user_id?: string;
		/** Filter the response by Users that match the provided username */
		username?: string;
		/** Filter the response for results only with the specified role. */
		role_name?: string;
		/** indicates whether the count of group memberships is included */
		include_group_membership_count?: boolean;
	};
	'groups.memberships.update': {
		/** The ID of the group */
		group_id: string;
		/** The ID of the Group Membership */
		membership_id: string;
		data?: SnykMembershipPatchRequestBodyInput;
	};
	'groups.orgMemberships.list': {
		/** The ID of the group */
		group_id: string;
		/** The ID of the User */
		user_id: string;
		/** The Name of the org */
		org_name?: string;
		/** Filter the response for results only with the specified role. */
		role_name?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'groups.orgs.list': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Unique identifier for group */
		group_id: string;
		/** Only return organizations whose name contains this value. Case insensitive. */
		name?: string;
		/** Only return organizations whose slug exactly matches this value. Case sensitive. */
		slug?: string;
		/** Expand the response with additional fields. When set to `count`, the response will include a `meta` object containing a `total_count` field with the total number of organizations in the group, ignoring any filters applied to the original query. */
		expand?: 'count';
	};
	'groups.policies.create': {
		/** Group ID */
		group_id: string;
		data: {
			attributes: SnykGroupPolicyRequestAttributesInput;
			type: 'policy';
		};
	};
	'groups.policies.delete': {
		/** Group ID */
		group_id: string;
		/** Policy ID */
		policy_id: string;
	};
	'groups.policies.list': {
		/** Group ID */
		group_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'groups.policies.update': {
		/** Group ID */
		group_id: string;
		/** Policy ID */
		policy_id: string;
		data: {
			attributes: SnykUpdateGroupPolicyAttributesInput;
			/** the UUID of the policy to update. */
			id: string;
			type: 'policy';
		};
	};
	'groups.pullRequestTemplate.create': {
		/** Snyk Group ID */
		group_id: string;
		data: {
			attributes: SnykPullRequestTemplateAttributesInput;
			type: SnykTypesInput;
		};
	};
	'groups.pullRequestTemplate.delete': {
		/** Snyk Group ID */
		group_id: string;
	};
	'groups.pullRequestTemplate.get': {
		/** Snyk Group ID */
		group_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'groups.repositoryAliases.create': {
		/** Group ID */
		group_id: string;
		data: Array<SnykAddRepositoryAliasRequestDataInput>;
	};
	'groups.repositoryAliases.deleteMany': {
		/** Group ID */
		group_id: string;
		data: Array<SnykRemoveRepositoryAliasRequestDataInput>;
	};
	'groups.repositoryAliases.list': {
		/** Group ID */
		group_id: string;
		/** Optional repository URL filter — restricts results to the canonical document containing this URL */
		url?: string;
		/** Maximum number of alias items to return per page. A single canonical document with multiple aliases may span more than one page. */
		limit?: number;
		/** Return records after the record identified by this cursor */
		starting_after?: string;
		/** Return records before the record identified by this cursor */
		ending_before?: string;
	};
	'groups.roles.list': {
		/** The group ID. The `API_KEY` must have READ access to this group. */
		groupId: string;
	};
	'groups.ruleExtensionAssignments.create': {
		/** Unique identifier for group in request path */
		group_id: string;
		data: SnykAssignmentsRequestDataInput;
	};
	'groups.ruleExtensionAssignments.deleteMany': {
		/** Unique identifier for group in request path */
		group_id: string;
		/** Filter by IDs */
		id?: Array<string>;
		/** Filter by rule extension ID */
		rule_extension_id?: string;
	};
	'groups.ruleExtensionAssignments.list': {
		/** Unique identifier for group in request path */
		group_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Filter by rule extension IDs */
		rule_extension_id?: Array<string>;
		/** Filter by organization ID */
		org_id?: string;
	};
	'groups.sastRuleExtensions.create': {
		/** Unique identifier for group in request path */
		group_id: string;
		data: SnykSastRuleExtensionRequestDataInput;
	};
	'groups.sastRuleExtensions.delete': {
		/** Unique identifier for group in request path */
		group_id: string;
		/** Unique identifier for SAST rule extension in request path */
		rule_extension_id: string;
	};
	'groups.sastRuleExtensions.get': {
		/** Unique identifier for group in request path */
		group_id: string;
		/** Unique identifier for SAST rule extension in request path */
		rule_extension_id: string;
	};
	'groups.sastRuleExtensions.getTest': {
		/** Unique identifier for group in request path */
		group_id: string;
		/** Unique identifier for a test result */
		test_id: string;
	};
	'groups.sastRuleExtensions.list': {
		/** Unique identifier for group in request path */
		group_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'groups.sastRuleExtensions.listTestResults': {
		/** Unique identifier for group in request path */
		group_id: string;
		/** Unique identifier for a test result */
		test_id: string;
	};
	'groups.sastRuleExtensions.runTest': {
		/** Unique identifier for group in request path */
		group_id: string;
		data: SnykTestRequestBodyDataInput;
	};
	'groups.sastRuleExtensions.update': {
		/** Unique identifier for group in request path */
		group_id: string;
		/** Unique identifier for SAST rule extension in request path */
		rule_extension_id: string;
		data: SnykUpdateSastRuleExtensionRequestDataInput;
	};
	'groups.secretsRuleExtensions.create': {
		/** Unique identifier for group in request path */
		group_id: string;
		data: SnykSecretsRuleExtensionRequestDataInput;
	};
	'groups.secretsRuleExtensions.delete': {
		/** Unique identifier for group in request path */
		group_id: string;
		/** Unique identifier for a rule extension in request path */
		rule_extension_id: string;
	};
	'groups.secretsRuleExtensions.get': {
		/** Unique identifier for group in request path */
		group_id: string;
		/** Unique identifier for a rule extension in request path */
		rule_extension_id: string;
	};
	'groups.secretsRuleExtensions.list': {
		/** Unique identifier for group in request path */
		group_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'groups.secretsRuleExtensions.update': {
		/** Unique identifier for group in request path */
		group_id: string;
		/** Unique identifier for a rule extension in request path */
		rule_extension_id: string;
		data: SnykUpdateSecretsRuleExtensionRequestDataInput;
	};
	'groups.serviceAccounts.create': {
		/** The ID of the Snyk Group that is creating and owns the service account */
		group_id: string;
		data: {
			attributes: {
				/** The expiry date of the access token. Required only when auth_type is access_token. */
				access_token_expires_at?: string;
				/** The time, in seconds, that a generated oauth access token will be valid for. Defaults to 1 hour if unset. Only used when auth_type is one of the oauth_* variants. */
				access_token_ttl_seconds?: number;
				/** The authentication strategy for the service account: * api_key - Regular Snyk API Key. * oauth_client_secret - OAuth2 client_credentials grant, which returns a client secret that can be used to retrieve an oauth access token. * oauth_private_key_jwt - OAuth2 client_credentials grant, using… */
				auth_type:
					| 'api_key'
					| 'oauth_client_secret'
					| 'oauth_private_key_jwt'
					| 'access_token';
				/** A JWKs URL hosting your public keys, used to verify signed JWT requests. Must be https. Required only when auth_type is oauth_private_key_jwt. */
				jwks_url?: string;
				/** A human-friendly name for the service account. */
				name: string;
				/** The ID of the role which the created service account should use. Obtained in the Snyk UI, via "Group Page" -> "Settings" -> "Member Roles" -> "Create new Role". Can be shared among multiple accounts. */
				role_id: string;
			};
			/** The Resource type. */
			type: 'service_account';
		};
	};
	'groups.serviceAccounts.delete': {
		/** The ID of the Snyk Group that owns the service account. */
		group_id: string;
		/** The ID of the service account. */
		serviceaccount_id: string;
	};
	'groups.serviceAccounts.get': {
		/** The ID of the Snyk Group that owns the service account. */
		group_id: string;
		/** The ID of the service account. */
		serviceaccount_id: string;
	};
	'groups.serviceAccounts.list': {
		/** The ID of the Snyk Group that owns the service accounts. */
		group_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'groups.serviceAccounts.manageSecret': {
		/** The ID of the Snyk Group that owns the service account. */
		group_id: string;
		/** The ID of the service account. */
		serviceaccount_id: string;
		data: {
			attributes: {
				/** Operation to perform: * `replace` - Replace existing secrets with a new generated secret. * `create` - Add a new secret, preserving existing secrets. A maximum of to two secrets can exist at a time. * `delete` - Remove an existing secret by value. At least one secret must remain per service account. */
				mode: 'replace' | 'create' | 'delete';
				/** Secret to delete when using `delete` mode */
				secret?: string;
			};
			/** The Resource type. */
			type: 'service_account';
		};
	};
	'groups.serviceAccounts.update': {
		/** The ID of the Snyk Group that owns the service account. */
		group_id: string;
		/** The ID of the service account. */
		serviceaccount_id: string;
		data: {
			attributes: {
				/** A human-friendly name for the service account. Must be unique within the group. */
				name: string;
			};
			/** The ID of the service account. Must match the id in the url path. */
			id: string;
			/** The Resource type. */
			type: 'service_account';
		};
	};
	'groups.settings.get': {
		/** The group ID. The `API_KEY` must have admin access to this group. */
		groupId: string;
	};
	'groups.settings.update': {
		/** The group ID. The `API_KEY` must have admin access to this group. */
		groupId: string;
		requestAccess?: SnykV1RequestAccessInput & SnykJsonValue;
		/** The new session length for the group in minutes. This must be an integer between 1 and 43200 (30 days). Setting this value to null will result in this group inheriting from the global default of 30 days. */
		sessionLength?: number | null;
	};
	'groups.ssoConnections.deleteUser': {
		/** The ID of the group */
		group_id: string;
		/** The ID of the SSO */
		sso_id: string;
		/** The ID of the User */
		user_id: string;
	};
	'groups.ssoConnections.list': {
		/** The ID of the group */
		group_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'groups.ssoConnections.listUsers': {
		/** The ID of the group */
		group_id: string;
		/** The ID of the SSO */
		sso_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'groups.tags.delete': {
		/** The group ID. The `API_KEY` must have access admin to this group. */
		groupId: string;
		/** Valid tag key. */
		key?: string;
		/** Valid tag value. */
		value?: string;
		/** force delete tag that has entities (default is `false`). */
		force?: boolean;
	};
	'groups.tags.list': {
		/** The group ID. The `API_KEY` must have access admin to this group. */
		groupId: string;
		/** The number of results to return (the default is 1000). */
		perPage?: number;
		/** The offset from which to start returning results from. */
		page?: number;
	};
	'groups.users.update': {
		/** The id of the group */
		group_id: string;
		/** The id of the user */
		id: string;
		data?: SnykUserPatchRequestBodyInput;
	};
	'ignores.create': {
		/** The organization ID to modify ignores for. */
		orgId: string;
		/** The project ID to modify ignores for. */
		projectId: string;
		/** The issue ID to modify ignores for. Can be a vulnerability or a license Issue. */
		issueId: string;
		/** The path to ignore (default is `*` which represents all paths). */
		ignorePath?: string;
		/** The reason that the issue was ignored. */
		reason?: string;
		reasonType: SnykV1ReasonTypeInput & SnykJsonValue;
		/** Only ignore the issue if no upgrade or patch is available. */
		disregardIfFixable: boolean;
		/** The timestamp that the issue will no longer be ignored. */
		expires?: string;
	};
	'ignores.delete': {
		/** The organization ID to modify ignores for. */
		orgId: string;
		/** The project ID to modify ignores for. */
		projectId: string;
		/** The issue ID to modify ignores for. Can be a vulnerability or a license Issue. */
		issueId: string;
	};
	'ignores.get': {
		/** The organization ID to modify ignores for. */
		orgId: string;
		/** The project ID to modify ignores for. */
		projectId: string;
		/** The issue ID to modify ignores for. Can be a vulnerability or a license Issue. */
		issueId: string;
	};
	'ignores.list': {
		/** The organization ID to list ignores for. */
		orgId: string;
		/** The project ID to list ignores for. */
		projectId: string;
	};
	'ignores.replace': {
		/** The organization ID to modify ignores for. */
		orgId: string;
		/** The project ID to modify ignores for. */
		projectId: string;
		/** The issue ID to modify ignores for. Can be a vulnerability or a license Issue. */
		issueId: string;
		rules: Array<SnykV1IgnorerulesInput>;
	};
	'integrations.clone': {
		/** Source organization public ID to clone integration settings from. */
		orgId: string;
		/** Source integration public ID to clone. */
		integrationId: string;
		/** The organization public ID. */
		destinationOrgPublicId: string;
	};
	'integrations.create': {
		/** The organization ID. The `API_KEY` must have admin access to this organization. */
		orgId: string;
		type: SnykV1IntegrationTypeInput;
		credentials?: SnykV1IntegrationCredentialsInput;
		broker?: SnykV1BrokerSettingsInput;
	};
	'integrations.deleteCredentials': {
		/** The organization ID. */
		orgId: string;
		/** The integration ID. */
		integrationId: string;
	};
	'integrations.getByType': {
		/** The `API_KEY` must have admin access to this organization. */
		orgId: string;
		/** Integration type. */
		type: SnykV1IntegrationTypeInput;
	};
	'integrations.getImportJob': {
		/** The organization ID. The `API_KEY` must have admin access to this organization. */
		orgId: string;
		/** The unique identifier for the configured integration. This can be found on the [Integration page in the Settings area](https://app.snyk.io/manage/integrations) for all integrations that have been configured. */
		integrationId: string;
		/** The ID of the job. This can be found in the Location response header from the corresponding POST request that triggered the import job. */
		jobId: string;
	};
	'integrations.getSettings': {
		/** The organization ID. The `API_KEY` must have admin access to this organization. */
		orgId: string;
		/** The unique identifier for the configured integration. This can be found on the [Integration page in the Settings area](https://app.snyk.io/manage/integrations) for all integrations that have been configured. */
		integrationId: string;
	};
	'integrations.importTargets': {
		/** The organization ID. The `API_KEY` must have admin access to this organization. */
		orgId: string;
		/** The unique identifier for the configured integration. This can be found on the [Integration page in the Settings area](https://app.snyk.io/manage/integrations) for all integrations that have been configured. */
		integrationId: string;
		target?:
			| SnykV1GithubAndGithubEnterpriseRepoTargetInput
			| SnykV1AzureReposTargetInput
			| SnykV1GitLabRepoTargetInput
			| SnykV1BitbucketCloudTargetInput
			| SnykV1BitbucketServerTargetInput
			| SnykV1HerokuTargetInput
			| SnykV1AWSLambdaTargetInput
			| SnykV1CloudFoundryPivotalIBMCloudTargetInput
			| SnykV1DockerHubTargetInput
			| SnykV1AzureContainerRegistryElasticContainerRegistryArifactoryContainerRegistryNexusTargetInput
			| SnykV1GoogleCRGoogleARHarborDigitalOceanCRQuayGitlabCRGithubCRInput;
		/** an array of file objects */
		files?: Array<SnykV1ImportFilesInput>;
		exclusionGlobs?: string;
	};
	'integrations.list': {
		/** The organization public ID. The `API_KEY` must have admin access to this organization. */
		orgId: string;
	};
	'integrations.provisionBrokerToken': {
		orgId: string;
		integrationId: string;
	};
	'integrations.switchBrokerToken': {
		orgId: string;
		integrationId: string;
	};
	'integrations.update': {
		/** The organization ID. The `API_KEY` must have admin access to this organization. */
		orgId: string;
		/** The unique identifier for the configured integration. This can be found on the [Integration page in the Settings area](https://app.snyk.io/manage/integrations) for all integrations that have been configured. */
		integrationId: string;
		type: SnykV1IntegrationTypeInput;
		broker?: SnykV1BrokerSettingsInput;
		credentials?: SnykV1IntegrationCredentialsInput;
	};
	'integrations.updateSettings': {
		/** The organization ID. The `API_KEY` must have admin access to this organization. */
		orgId: string;
		/** The unique identifier for the configured integration. This can be found on the [Integration page in the Settings area](https://app.snyk.io/manage/integrations) for all integrations that have been configured. */
		integrationId: string;
		/** A limit on how many automatic dependency upgrade PRs can be opened simultaneously */
		autoDepUpgradeLimit?: number;
		/** A list of strings defining what dependencies should be ignored */
		autoDepUpgradeIgnoredDependencies?: Array<string>;
		/** Defines if the functionality is enabled */
		autoDepUpgradeEnabled?: boolean;
		/** The age (in days) that an automatic dependency check is valid for */
		autoDepUpgradeMinAge?: number;
		/** If an opened PR should fail to be validated if any vulnerable dependencies have been detected */
		pullRequestFailOnAnyVulns?: boolean;
		/** If an opened PR only should fail its validation if any dependencies are marked as being of high severity */
		pullRequestFailOnlyForHighSeverity?: boolean;
		/** If opened PRs should be tested with Snyk Code */
		pullRequestTestCodeEnabled?: boolean;
		/** Snyk severity for this issue. One of: `low`, `medium`, `high`, or `null`. */
		pullRequestTestCodeSeverity?: 'low' | 'medium' | 'high' | null;
		/** If opened PRs should be tested with Snyk Secrets */
		pullRequestTestSecretsEnabled?: boolean;
		/** Snyk severity for this issue. One of: `low`, `medium`, or `high` */
		pullRequestTestSecretsSeverity?: 'low' | 'medium' | 'high';
		/** If opened PRs should be tested */
		pullRequestTestEnabled?: boolean;
		/** assign Snyk pull requests */
		pullRequestAssignment?: string;
		autoRemediationPrs?: SnykV1AutoRemediationPrs2Input & SnykJsonValue;
		manualRemediationPrs?: SnykV1ManualRemediationPrsInput & SnykJsonValue;
		/** If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes */
		dockerfileSCMEnabled?: boolean;
	};
	'inventoryAssets.createSearch': {
		/** The unique identifier of the organization */
		org_id: string;
		data?: {
			attributes?: {
				filter?: SnykRsqlFilterStringInput;
				/** Number of results to return per page */
				limit?: number;
				/** Whether to include the total count of results in the response meta object. When `with` is provided, the count will be included in the response meta object. When `only` is provided, the count will be included in the response meta object and no data will be returned. */
				meta_count?: 'with' | 'only';
				/** Comma-separated sort fields. Prefix with `-` for descending order. Supported fields: - `created_at` - Asset creation timestamp - `updated_at` - Asset last update timestamp - `type` - Asset type (container_images) - `class` - Asset class - `risk_score` - Asset risk score (max across project… */
				sort?: string;
			};
			type?: 'searches';
		};
	};
	'inventoryAssets.get': {
		/** The unique identifier of the organization */
		org_id: string;
		/** The unique identifier of the asset */
		asset_id: string;
		/** Sparse fieldsets allow clients to request only specific fields for a given resource type. Use the format `fields[<type>]=field1,field2` where `<type>` is the JSON:API resource type. Container image fields (use with `fields[container_images]`): - `class` - Classification of the asset - `registry`… */
		fields?: Record<string, string>;
	};
	'inventoryAssets.getId': {
		/** The unique identifier of the organization */
		org_id: string;
		/** JSON:API asset type to search within, such as repositories, container_images, or sboms */
		type: string;
		/** Required when type is incubating. */
		subtype?: string;
		/** Natural key or alias. A natural key match is preferred over an alias match. */
		key: string;
	};
	'inventoryAssets.list': {
		/** The unique identifier of the organization */
		org_id: string;
		/** RSQL filter expression for filtering results. See schema for full documentation. */
		filter?: SnykRsqlFilterStringInput;
		/** Comma-separated sort fields. Prefix with `-` for descending order. */
		sort?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
		/** Sparse fieldsets allow clients to request only specific fields for a given resource type. Use the format `fields[<type>]=field1,field2` where `<type>` is the JSON:API resource type. Container image fields (use with `fields[container_images]`): - `class` - Classification of the asset - `registry`… */
		fields?: Record<string, string>;
		/** Provide summary count in the response meta object when requested. When `with` is provided, the count will be included in the response meta object. When `only` is provided, the count will be included in the response meta object and no data will be returned. */
		meta_count?: 'with' | 'only';
	};
	'inventoryAssets.listFilterValues': {
		/** The unique identifier of the organization */
		org_id: string;
		/** The UUID of the filter field to get values for (from the filter fields list endpoint) */
		filter_id: string;
		/** Full text search term to filter the list of values. If keys_only is true, this will filter the keys of the object filter values. If key is provided, this will filter the value for the specific key of the object filter values. */
		q?: string;
		/** Number of results to return */
		limit?: number;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
		/** Return only the keys of the object filter values */
		keys_only?: boolean;
		/** Return only the value for a specific key of the object filter values */
		key?: string;
	};
	'inventoryAssets.listFilters': {
		/** The unique identifier of the organization */
		org_id: string;
		/** Comma-separated list of asset types to filter the available filter fields */
		asset_types?: string;
		/** Number of results to return */
		limit?: number;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
	};
	'inventoryAssets.listGroupingValues': {
		/** The unique identifier of the organization */
		org_id: string;
		/** The UUID of the group field to get values for (from the group fields list endpoint) */
		group_field_id: string;
		/** Comma-separated list of asset types to filter the aggregation */
		asset_types?: string;
		/** RSQL filter expression for filtering which assets are included in aggregation. Supports the same syntax as the main search filter including full text search with the `q` field. See the RsqlFilterString schema for complete documentation. */
		filter?: SnykRsqlFilterStringInput;
		/** Comma-separated sort fields for group values. Prefix with `-` for descending order. Multiple sort fields are supported (e.g., `-issues,count`). Defaults to `created_at` (ascending) when not specified. Results are always tie-broken by `value` for deterministic ordering. Available sort fields: -… */
		sort?: string;
		/** Maximum number of group values to return */
		limit?: number;
		/** Cursor for forward pagination */
		starting_after?: string;
		/** Cursor for backward pagination */
		ending_before?: string;
		/** Meta fields to include in the response. Multiple fields can be specified. Available fields: - `count` - Number of assets with this value - `created_at` - Aggregated asset creation timestamp (default aggregation: last) - `last_seen_at` - Aggregated last_seen_at timestamp (default aggregation:… */
		meta_fields?: Array<
			| 'count'
			| 'created_at'
			| 'last_seen_at'
			| 'updated_at'
			| 'risk_score'
			| 'issues'
			| 'labels'
			| 'tags'
			| 'built_at'
			| 'all'
		>;
		/** Per-field aggregate function override for meta fields. All fields default to `last` when not specified. `max`/`min` compute the SQL MAX/MIN across all assets in the group (scalar fields only). `first`/`last` returns the value from the single asset with the earliest/latest updated_at in the group… */
		aggregate?: {
			built_at?: 'max' | 'min' | 'first' | 'last';
			created_at?: 'max' | 'min' | 'first' | 'last';
			issues?: 'first' | 'last' | 'sum';
			labels?: 'first' | 'last' | 'sum';
			last_seen_at?: 'max' | 'min' | 'first' | 'last';
			risk_score?: 'max' | 'min' | 'first' | 'last' | 'sum';
			tags?: 'first' | 'last' | 'sum';
			updated_at?: 'max' | 'min' | 'first' | 'last';
		};
	};
	'inventoryAssets.listGroupings': {
		/** The unique identifier of the organization */
		org_id: string;
		/** Comma-separated list of asset types to filter group fields */
		asset_types?: string;
		/** Maximum number of results to return */
		limit?: number;
		/** Cursor for forward pagination */
		starting_after?: string;
		/** Cursor for backward pagination */
		ending_before?: string;
	};
	'inventoryAssets.listProjects': {
		/** The unique identifier of the organization */
		org_id: string;
		/** The unique identifier of the asset */
		asset_id: string;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
		/** Maximum number of results to return per page */
		limit?: number;
		/** Filter projects by canonical status. - `with`: Returns all projects (canonical attribute is populated). - `only`: Returns only canonical projects (those used for vulnerability counts). - `none`: Returns only non-canonical projects. When omitted, returns all projects without canonical filtering. */
		canonical?: 'with' | 'only' | 'none';
		/** Filter projects by target ID. When provided, returns only projects that belong to the specified target. When omitted, returns projects from all targets. */
		target_id?: string;
		/** Sort field with optional direction prefix. Prefix with `-` for descending order. Supported fields: - `snapshot_created_at` - Snapshot creation timestamp - `issues` - Issue counts by severity (critical, high, medium, low) When omitted, results are ordered by `snapshot_created_at` ascending. */
		sort?:
			| 'snapshot_created_at'
			| '-snapshot_created_at'
			| 'issues'
			| '-issues';
	};
	'inventoryAssets.listSearchResults': {
		/** The unique identifier of the organization */
		org_id: string;
		/** The unique identifier of the search operation */
		search_id: string;
		/** Sort order for results (e.g., -created_at for descending) */
		sort?: string;
		/** Maximum number of results to return */
		limit?: number;
		/** Cursor for forward pagination */
		starting_after?: string;
		/** Cursor for backward pagination */
		ending_before?: string;
		/** Sparse fieldsets allow clients to request only specific fields for a given resource type. Use the format `fields[<type>]=field1,field2` where `<type>` is the JSON:API resource type. Container image fields (use with `fields[container_images]`): - `class` - Classification of the asset - `registry`… */
		fields?: Record<string, string>;
	};
	'inventoryAssets.listTargets': {
		/** The unique identifier of the organization */
		org_id: string;
		/** The unique identifier of the asset */
		asset_id: string;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
		/** Maximum number of results to return per page */
		limit?: number;
	};
	'inventoryAssets.lookup': {
		/** The unique identifier of the organization */
		org_id: string;
		/** JSON:API asset type to search within, such as repositories, container_images, or sboms */
		type: string;
		/** Required when type is incubating. */
		subtype?: string;
		/** Natural key or alias. A natural key match is preferred over an alias match. */
		key: string;
		/** Sparse fieldsets allow clients to request only specific fields for a given resource type. Use the format `fields[<type>]=field1,field2` where `<type>` is the JSON:API resource type. Container image fields (use with `fields[container_images]`): - `class` - Classification of the asset - `registry`… */
		fields?: Record<string, string>;
	};
	'inventoryAssets.update': {
		/** The unique identifier of the organization */
		org_id: string;
		/** The unique identifier of the asset */
		asset_id: string;
		data: SnykAssetSinglePatchDataInput;
	};
	'inventoryAssets.updateMany': {
		/** The unique identifier of the organization */
		org_id: string;
		data: Array<SnykAssetPatchDataInput>;
	};
	'invites.create': {
		/** The id of the org the user is being invited to */
		org_id: string;
		data: SnykOrgInvitationPostDataInput;
	};
	'invites.delete': {
		/** The id of the org the user is being invited to */
		org_id: string;
		/** The id of the pending invite to cancel */
		invite_id: string;
	};
	'invites.list': {
		/** The id of the org the user is being invited to */
		org_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'issues.get': {
		/** Org ID */
		org_id: string;
		/** Issue ID */
		issue_id: string;
		/** A filter to include data flows for Code issues. */
		include_code_flows?: boolean;
	};
	'issues.list': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Org ID */
		org_id: string;
		/** A scan item id to filter issues through their scan item relationship. */
		'scan_item.id'?: string;
		/** A scan item types to filter issues through their scan item relationship. */
		'scan_item.type'?: SnykScanItemTypeInput;
		/** An issue type to filter issues. */
		type?: SnykTypeDefInput;
		/** A filter to select issues updated before this date. */
		updated_before?: string;
		/** A filter to select issues updated after this date. */
		updated_after?: string;
		/** A filter to select issues created before this date. */
		created_before?: string;
		/** A filter to select issues created after this date. */
		created_after?: string;
		/** A filter to select issues from one or more target [sources](https://docs.snyk.io/scan-fix-and-prevent/scan-with-snyk/snyk-projects#origin-or-source). */
		source_types?: Array<SnykSourceTypeInput>;
		/** A filter to select issues from monitored or deactivated projects. */
		project_status?: SnykProjectStatusInput;
		/** One or more effective severity levels to filter issues. */
		effective_severity_level?: Array<
			'info' | 'low' | 'medium' | 'high' | 'critical'
		>;
		/** An issue's status */
		status?: Array<'open' | 'resolved'>;
		/** Whether an issue is ignored or not. */
		ignored?: boolean;
		/** A filter to include data flows for Code issues. */
		include_code_flows?: boolean;
	};
	'licenses.list': {
		/** The organization ID to list projects for. */
		orgId: string;
		/** The field to sort results by. */
		sortBy?: SnykV1SortBy1Input & SnykJsonValue;
		/** The direction to sort results by. */
		order?: SnykV1OrderInput & SnykJsonValue;
		filters?: SnykV1Filters5Input;
	};
	'memberships.create': {
		/** The ID of the org */
		org_id: string;
		data: {
			relationships: {
				org: {
					data: {
						id: string;
						/** Always "org" */
						type: 'org';
					};
				};
				role: {
					data: {
						id: string;
						/** Always "org_role" */
						type: 'org_role';
					};
				};
				user: {
					data: {
						id: string;
						/** Always "user" */
						type: 'user';
					};
				};
			};
			/** type of membership according to its entity */
			type: 'org_membership';
		};
	};
	'memberships.delete': {
		/** The id of the org */
		org_id: string;
		/** The id of the org membership */
		membership_id: string;
	};
	'memberships.list': {
		/** The ID of the org */
		org_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Which column to sort by. */
		sort_by?:
			| 'username'
			| 'user_display_name'
			| 'email'
			| 'login_method'
			| 'role';
		/** Order in which results are returned. */
		sort_order?: 'ASC' | 'DESC';
		/** Filter the response by Users that match the provided email */
		email?: string;
		/** Filter the response by Users that match the provided user ID */
		user_id?: string;
		/** Filter the response by Users that match the provided username */
		username?: string;
		/** Filter the response for results only with the specified role. */
		role_name?: string;
	};
	'memberships.update': {
		/** The id of the org */
		org_id: string;
		/** The id of the org membership */
		membership_id: string;
		data: SnykUpdateOrgMembershipRequestBody20240825Input;
	};
	'openapi.get': {
		/** The requested version of the API */
		version: string;
	};
	'openapi.listVersions': Record<string, never>;
	'orgs.create': {
		/** The name of the new organization */
		name: string;
		/** The group ID. The `API_KEY` must have access to this group. */
		groupId?: string;
		/** The id of an organization to copy settings from. If provided, this organization must be associated with the same group. The items that will be copied are: Source control integrations (GitHub, GitLab, BitBucket); Container registries integrations (ACR, Docker Hub, ECR, GCR); Container… */
		sourceOrgId?: string;
	};
	'orgs.delete': {
		/** The organization ID. The `API_KEY` must have permission to delete the provided organization. Currently this operation is only supported for organizations without any projects. */
		orgId: string;
	};
	'orgs.get': {
		/** Unique identifier for org */
		org_id: string;
		/** Expand the specified related resources in the response to include their attributes. */
		expand?: Array<'tenant'>;
	};
	'orgs.getNotificationSettings': {
		/** The organization ID. */
		orgId: string;
	};
	'orgs.getSettings': {
		/** The organization ID. */
		orgId: string;
	};
	'orgs.list': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** If set, only return organizations within the specified group */
		group_id?: string;
		/** If true, only return organizations that are not part of a group. */
		is_personal?: boolean;
		/** Only return orgs whose slug exactly matches this value. */
		slug?: string;
		/** Only return orgs whose name contains this value. */
		name?: string;
		/** Expand the specified related resources in the response to include their attributes. */
		expand?: Array<'member_role'>;
	};
	'orgs.update': {
		/** Unique identifier for org */
		org_id: string;
		data: {
			attributes: SnykOrgUpdateAttributesInput;
			/** The ID of the resource. */
			id: string;
			/** The type of the resource. */
			type: 'org';
		};
	};
	'orgs.updateNotificationSettings': {
		/** The organization ID. */
		orgId: string;
		'new-issues-remediations'?: SnykV1NewissuesnotificationsettingrequestInput;
		'project-imported'?: SnykV1SimplenotificationsettingrequestInput;
		'test-limit'?: SnykV1SimplenotificationsettingrequestInput;
		'weekly-report'?: SnykV1SimplenotificationsettingrequestInput;
		'request-updates'?: {
			/** Whether Ignore Approval Workflow Request Update notifications should be sent */
			enabled: boolean;
		};
		'pending-requests'?: {
			/** Whether Ignore Approval Workflow Pending Requests notifications should be sent */
			enabled: boolean;
		};
	};
	'orgs.updateSettings': {
		/** The organization ID. The `API_KEY` must have admin access to this organization. */
		orgId: string;
		requestAccess?: SnykV1RequestAccess1Input & SnykJsonValue;
		ignores?: SnykV1OrgIgnoreSettingsInput;
	};
	'packageTests.runComposerFile': {
		/** The organization to test the package with. */
		org?: string;
		encoding?: SnykV1EncodingInput & SnykJsonValue;
		files: SnykV1Files9Input & SnykJsonValue;
	};
	'packageTests.runGolangdepFile': {
		/** The organization to test the package with. */
		org?: string;
		encoding?: SnykV1EncodingInput & SnykJsonValue;
		files: SnykV1Files2Input & SnykJsonValue;
	};
	'packageTests.runGovendorFile': {
		/** The organization to test the package with. */
		org?: string;
		encoding?: SnykV1EncodingInput & SnykJsonValue;
		files: SnykV1Files1Input & SnykJsonValue;
	};
	'packageTests.runGradle': {
		/** The organization to test the package with. */
		org?: string;
		/** The repository hosting this package. The default value is Maven Central. More than one value is supported, in order. */
		repository?: string;
		/** The package's group ID. */
		group: string;
		/** The package's artifact ID. */
		name: string;
		/** The package version to test. */
		version: string;
	};
	'packageTests.runGradleFile': {
		/** The organization to test the package with. */
		org?: string;
		/** The repository hosting this package. The default value is Maven Central. More than one value is supported, in order. */
		repository?: string;
		encoding?: SnykV1EncodingInput & SnykJsonValue;
		files: SnykV1Files6Input & SnykJsonValue;
	};
	'packageTests.runMaven': {
		/** The package's group ID. */
		groupId: string;
		/** The package's artifact ID. */
		artifactId: string;
		/** The package version to test. */
		version: string;
		/** The organization to test the package with. */
		org?: string;
		/** The Maven repository hosting this package. The default value is Maven Central. More than one value is supported, in order. */
		repository?: string;
	};
	'packageTests.runMavenFile': {
		/** The organization to test the package with. */
		org?: string;
		/** The Maven repository hosting this package. The default value is Maven Central. More than one value is supported, in order. */
		repository?: string;
		encoding?: SnykV1EncodingInput & SnykJsonValue;
		files: SnykV1FilesInput & SnykJsonValue;
	};
	'packageTests.runNpm': {
		/** The organization to test the package with. */
		org?: string;
		/** The package name. For scoped packages, must be url-encoded, so to test "@angular/core" version 4.3.2, one should `GET /test/npm/%40angular%2Fcore/4.3.2`. */
		packageName: string;
		/** The Package version to test. */
		version: string;
	};
	'packageTests.runNpmFile': {
		/** The organization to test the package with. */
		org?: string;
		encoding?: SnykV1EncodingInput & SnykJsonValue;
		files: SnykV1Files3Input & SnykJsonValue;
	};
	'packageTests.runPip': {
		/** The organization to test the package with. */
		org?: string;
		/** The package name. */
		packageName: string;
		/** The Package version to test. */
		version: string;
	};
	'packageTests.runPipFile': {
		/** The organization to test the package with. */
		org?: string;
		encoding?: SnykV1EncodingInput & SnykJsonValue;
		files: SnykV1Files8Input & SnykJsonValue;
	};
	'packageTests.runRubygems': {
		/** The organization to test the package with. */
		org?: string;
		/** The gem name. */
		gemName: string;
		/** The gem version to test. */
		version: string;
	};
	'packageTests.runRubygemsFile': {
		/** The organization to test the package with. */
		org?: string;
		encoding?: SnykV1EncodingInput & SnykJsonValue;
		files: SnykV1Files5Input & SnykJsonValue;
	};
	'packageTests.runSbt': {
		/** The organization to test the package with. */
		org?: string;
		/** The repository hosting this package. The default value is Maven Central. More than one value is supported, in order. */
		repository?: string;
		/** The package's group ID. */
		groupId: string;
		/** The package's artifact ID. */
		artifactId: string;
		/** The package version to test. */
		version: string;
	};
	'packageTests.runSbtFile': {
		/** The organization to test the package with. */
		org?: string;
		/** The repository hosting this package. The default value is Maven Central. More than one value is supported, in order. */
		repository?: string;
		encoding?: SnykV1EncodingInput & SnykJsonValue;
		files: SnykV1Files7Input & SnykJsonValue;
	};
	'packageTests.runYarnFile': {
		/** The organization to test the package with. */
		org?: string;
		encoding?: SnykV1EncodingInput & SnykJsonValue;
		files: SnykV1Files4Input & SnykJsonValue;
	};
	'packages.listIssues': {
		/** A URI-encoded Package URL (purl). Supported purl types are apk, cargo, cocoapods, composer, conan, deb, gem, generic, golang, hex, maven, npm, nuget, pub, pypi, rpm, and swift. A version for the package is also required. Maven packages support an optional checksum qualifier to request checksum… */
		purl: string;
		/** Unique identifier for an organization */
		org_id: string;
		/** Specify the number of results to skip before returning results. Must be greater than or equal to 0. Default is 0. */
		offset?: number;
		/** Specify the number of results to return. Must be greater than 0 and less than 1000. Default is 1000. */
		limit?: number;
		/** Match package names and versions without regard to case. Accepts `true` or `false`; any other value is rejected with 400. When several stored package identifiers differ only by case, an exact match is preferred; otherwise the first identifier in bytewise order is used. Only that identifier is… */
		ignore_case?: boolean;
	};
	'packages.listIssuesForMany': {
		/** Unique identifier for an organization */
		org_id: string;
		/** Match package names and versions without regard to case. Accepts `true` or `false`; any other value is rejected with 400. When several stored package identifiers differ only by case, an exact match is preferred; otherwise the first identifier in bytewise order is used. Only that identifier is… */
		ignore_case?: boolean;
		data: {
			attributes: {
				/** An array of Package URLs (purl). Supported purl types are apk, cargo, cocoapods, composer, conan, deb, gem, generic, golang, hex, maven, npm, nuget, pub, pypi, rpm, and swift. A version for the package is also required. */
				purls: Array<string>;
			};
			type?: SnykTypesInput;
		};
	};
	'policies.create': {
		/** Org ID */
		org_id: string;
		data: {
			attributes: SnykPolicyAttributesInput;
			meta?: SnykMetaInput;
			type: 'policy';
		};
	};
	'policies.delete': {
		/** Org ID */
		org_id: string;
		/** Policy ID */
		policy_id: string;
	};
	'policies.get': {
		/** Org ID */
		org_id: string;
		/** Policy ID */
		policy_id: string;
	};
	'policies.list': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Search keyword for searching fields ignored_by.name, ignored_by.email, ignore_type in policy_rules */
		search?: string;
		/** The column name to sort on */
		order_by?: 'created' | 'expires' | 'ignore-type' | 'requested-by';
		/** Sorting direction ASC/DESC */
		order_direction?: 'asc' | 'desc';
		/** Org ID */
		org_id: string;
		/** Policy rule review state e.g. approved */
		review?: Array<SnykPolicyReviewInput>;
		/** Select only policies with an expiry strictly before the given time. */
		expires_before?: string;
		/** Select only policies with an expiry strictly past the given time. */
		expires_after?: string;
		/** Select only policies that never expire. */
		expires_never?: boolean;
	};
	'policies.listEvents': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Org ID */
		org_id: string;
		/** Policy ID */
		policy_id: string;
	};
	'policies.update': {
		/** Org ID */
		org_id: string;
		/** Policy ID */
		policy_id: string;
		data: {
			attributes: SnykUpdatePolicyAttributesInput;
			/** the UUID of the policy to update. */
			id?: string;
			meta?: SnykMetaInput;
			type: 'policy';
		};
	};
	'projects.activate': {
		/** The organization ID the project belongs to. */
		orgId: string;
		/** The project ID. */
		projectId: string;
	};
	'projects.addTag': {
		/** The organization ID. */
		orgId: string;
		/** The project ID to apply the tag to */
		projectId: string;
		/** Alphanumeric including - and _ with a limit of 30 characters */
		key?: string;
		/** Alphanumeric including - and _ with a limit of 50 characters */
		value?: string;
	};
	'projects.applyAttributes': {
		/** The organization ID. */
		orgId: string;
		/** The project ID to remove a tag from */
		projectId: string;
		criticality?: Array<SnykV1CriticalityInput>;
		environment?: Array<SnykV1EnvironmentInput>;
		lifecycle?: Array<SnykV1LifecycleInput>;
	};
	'projects.createJiraIssue': {
		/** The organization ID to list Jira issues for. */
		orgId: string;
		/** The project ID to list Jira issues for. */
		projectId: string;
		/** The issue ID to create Jira issue for. */
		issueId: string;
		fields?: SnykV1FieldsInput;
	};
	'projects.deactivate': {
		/** The organization ID the project belongs to. */
		orgId: string;
		/** The project ID. */
		projectId: string;
	};
	'projects.delete': {
		/** The ID of the org to which the project belongs to. */
		org_id: string;
		/** The ID of the project. */
		project_id: string;
	};
	'projects.deleteMany': {
		/** The ID of the org that the projects belong to. */
		org_id: string;
		/** The projects to delete, at most 100 per request. */
		data: Array<SnykBulkDeleteProjectRefInput>;
		/** Options that apply to this request. */
		meta?: {
			/** Before deleting each project, exclude its target file (the manifest or lockfile path in the repository) from future scans of the same target reference, so it is not re-imported or retested. Only projects backed by a single file in an SCM repository are excluded. The rest are deleted as normal. A… */
			exclude_from_future_scans?: boolean;
		};
	};
	'projects.deleteSettings': {
		/** The organization ID to which the project belongs. The API_KEY must have access to this organization. */
		orgId: string;
		/** The project ID */
		projectId: string;
	};
	'projects.get': {
		/** The ID of the org to which the project belongs to. */
		org_id: string;
		/** The ID of the project. */
		project_id: string;
		/** Expand relationships. */
		expand?: Array<'target'>;
		/** Include a summary count for the issues found in the most recent scan of this project */
		'meta.latest_issue_counts'?: boolean;
		/** Include the total number of dependencies found in the most recent scan of this project */
		'meta.latest_dependency_total'?: boolean;
	};
	'projects.getDepGraph': {
		/** The organization ID. */
		orgId: string;
		/** The project ID to return issues for. */
		projectId: string;
	};
	'projects.getSbom': {
		/** Unique identifier for an organization */
		org_id: string;
		/** Unique identifier for a project */
		project_id: string;
		/** The desired SBOM format of the response. */
		format?:
			| 'cyclonedx1.6+json'
			| 'cyclonedx1.6+xml'
			| 'cyclonedx1.5+json'
			| 'cyclonedx1.5+xml'
			| 'cyclonedx1.4+json'
			| 'cyclonedx1.4+xml'
			| 'spdx2.3+json';
		/** An array of features to be excluded from the generated SBOM. */
		exclude?: Array<'licenses'>;
		/** When true, consolidate Go package-level dependencies into module-level components in the SBOM. Only applies to gomodules graphs; default is false. */
		go_module_level?: boolean;
	};
	'projects.getSettings': {
		/** The organization ID to which the project belongs. The API_KEY must have access to this organization. */
		orgId: string;
		/** The project ID */
		projectId: string;
	};
	'projects.list': {
		/** The ID of the org that the projects belong to. */
		org_id: string;
		/** Return projects that belong to the provided targets */
		target_id?: Array<string>;
		/** Return projects that match the provided target reference */
		target_reference?: string;
		/** Return projects that match the provided target file */
		target_file?: string;
		/** Return projects that match the provided target runtime */
		target_runtime?: string;
		/** The collection count. */
		meta_count?: 'only';
		/** Return projects that match the provided IDs. */
		ids?: Array<string>;
		/** Return projects that match the provided names. */
		names?: Array<string>;
		/** Return projects with names starting with the specified prefix. */
		names_start_with?: Array<string>;
		/** Return projects that match the provided origins. */
		origins?: Array<string>;
		/** Return projects that match the provided types. */
		types?: Array<string>;
		/** Expand relationships. */
		expand?: Array<'target'>;
		/** Include a summary count for the issues found in the most recent scan of this project */
		'meta.latest_issue_counts'?: boolean;
		/** Include the total number of dependencies found in the most recent scan of this project */
		'meta.latest_dependency_total'?: boolean;
		/** Filter projects uploaded and monitored before this date (encoded value) */
		cli_monitored_before?: string;
		/** Filter projects uploaded and monitored after this date (encoded value) */
		cli_monitored_after?: string;
		/** Return projects that match the provided importing user public ids. */
		importing_user_public_id?: Array<string>;
		/** Return projects that match all the provided tags */
		tags?: Array<string>;
		/** Return projects that match all the provided business_criticality value */
		business_criticality?: Array<'critical' | 'high' | 'medium' | 'low'>;
		/** Return projects that match all the provided environment values */
		environment?: Array<
			| 'frontend'
			| 'backend'
			| 'internal'
			| 'external'
			| 'mobile'
			| 'saas'
			| 'onprem'
			| 'hosted'
			| 'distributed'
		>;
		/** Return projects that match all the provided lifecycle values */
		lifecycle?: Array<'production' | 'development' | 'sandbox'>;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'projects.listAggregatedIssues': {
		/** The organization ID. */
		orgId: string;
		/** The project ID to return issues for. */
		projectId: string;
		/** If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only) */
		includeDescription?: boolean;
		/** If set to `true`, include the dockerfile instruction that the issue is introducedThrough. If set to false (default), it won’t. This only applies to Container projects with an associated Dockerfile (CLI or Container Registry source) */
		includeIntroducedThrough?: boolean;
		filters?: SnykV1AggregatedProjectIssuesfilterInput;
	};
	'projects.listIssuePaths': {
		/** The organization ID. */
		orgId: string;
		/** The project ID for which to return issue paths. */
		projectId: string;
		/** The issue ID for which to return issue paths. */
		issueId: string;
		/** The project snapshot ID for which to return issue paths. If set to `latest`, the most recent snapshot will be used. Use the "List all project snapshots" endpoint to find suitable values for this. */
		snapshotId?: string;
		/** The number of results to return per page (1 - 1000, inclusive). */
		perPage?: number;
		/** The page of results to return. */
		page?: number;
	};
	'projects.listJiraIssues': {
		/** The organization ID to list Jira issues for. */
		orgId: string;
		/** The project ID to list Jira issues for. */
		projectId: string;
	};
	'projects.listSnapshotAggregatedIssues': {
		/** The organization ID. */
		orgId: string;
		/** The project ID. */
		projectId: string;
		/** The snapshot ID. If set to latest, the most recent snapshot will be used. */
		snapshotId: string;
		/** If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only) */
		includeDescription?: boolean;
		/** If set to `true`, include the dockerfile instruction that the issue is introducedThrough. If set to false (default), it won’t. This only applies to Container projects with an associated Dockerfile (CLI or Container Registry source) */
		includeIntroducedThrough?: boolean;
		filters?: SnykV1AggregatedProjectIssuesfilterInput;
	};
	'projects.listSnapshotIssuePaths': {
		/** The organization ID. */
		orgId: string;
		/** The project ID for which to return issue paths. */
		projectId: string;
		/** The project snapshot ID for which to return issue paths. If set to `latest`, the most recent snapshot will be used. Use the "List all project snapshots" endpoint to find suitable values for this. */
		snapshotId: string;
		/** The issue ID for which to return issue paths. */
		issueId: string;
		/** The number of results to return per page (1 - 1000, inclusive). */
		perPage?: number;
		/** The page of results to return. */
		page?: number;
	};
	'projects.listSnapshots': {
		/** The organization ID. */
		orgId: string;
		/** The project ID to return snapshots for. */
		projectId: string;
		/** The number of results to return (the default is 10, the maximum is 100). */
		perPage?: number;
		/** The offset from which to start returning results from. */
		page?: number;
		filters?: SnykV1Filters2Input;
	};
	'projects.move': {
		/** The organization ID to which the project belongs. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed. */
		orgId: string;
		/** The project ID. */
		projectId: string;
		/** The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed. */
		targetOrgId?: string;
	};
	'projects.removeTag': {
		/** The organization ID. */
		orgId: string;
		/** The project ID to remove a tag from */
		projectId: string;
		/** Alphanumeric including - and _ with a limit of 30 characters */
		key?: string;
		/** Alphanumeric including - and _ with a limit of 50 characters */
		value?: string;
	};
	'projects.update': {
		/** The ID of the Org the project belongs to. */
		org_id: string;
		/** The ID of the project to patch. */
		project_id: string;
		/** Expand relationships. */
		expand?: Array<'target'>;
		data: {
			attributes: {
				business_criticality?: Array<'critical' | 'high' | 'medium' | 'low'>;
				environment?: Array<
					| 'frontend'
					| 'backend'
					| 'internal'
					| 'external'
					| 'mobile'
					| 'saas'
					| 'onprem'
					| 'hosted'
					| 'distributed'
				>;
				lifecycle?: Array<'production' | 'development' | 'sandbox'>;
				tags?: Array<{
					key?: string;
					value?: string;
				}>;
				/** Test frequency of a project. Also controls when automated PRs may be created. */
				test_frequency?: 'daily' | 'weekly' | 'never';
			};
			/** The Resource ID. */
			id: string;
			relationships: {
				owner?: {
					data: {
						/** The public ID of the user that owns the project */
						id: string | null;
						type: 'user';
					};
				};
			};
			/** The Resource type. */
			type: 'project';
		};
	};
	'projects.updateSettings': {
		/** The organization ID to which the project belongs. The API_KEY must have access to this organization. */
		orgId: string;
		/** The project ID */
		projectId: string;
		/** If set to `true`, Snyk will raise dependency upgrade PRs automatically. */
		autoDepUpgradeEnabled?: boolean;
		/** An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade. */
		autoDepUpgradeIgnoredDependencies?: Array<string>;
		/** The age (in days) that an automatic dependency check is valid for */
		autoDepUpgradeMinAge?: number;
		/** The limit on auto dependency upgrade PRs. */
		autoDepUpgradeLimit?: number;
		/** If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency. */
		pullRequestFailOnAnyVulns?: boolean;
		/** If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities */
		pullRequestFailOnlyForHighSeverity?: boolean;
		/** If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq */
		pullRequestTestEnabled?: boolean;
		/** assign Snyk pull requests */
		pullRequestAssignment?: string;
		/** Defines automatic remediation policies */
		autoRemediationPrs?: string;
	};
	'provisions.create': {
		/** The organization ID. The `API_KEY` must not exceed the permissions being granted to the provisioned user. */
		orgId: string;
		/** The email of the user. */
		email: string;
		/** ID of the role to grant this user. */
		rolePublicId?: string;
		/** Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request. */
		role?: 'ADMIN' | 'COLLABORATOR' | 'RESTRICTED_COLLABORATOR';
	};
	'provisions.delete': {
		/** The organization ID. */
		orgId: string;
	};
	'provisions.list': {
		/** The organization ID. */
		orgId: string;
	};
	'reporting.countIssues': {
		/** The date you wish to fetch results from, in the format `YYYY-MM-DD` */
		from: string;
		/** The date you wish to fetch results until, in the format `YYYY-MM-DD` */
		to: string;
		/** The field to group results by */
		groupBy?: SnykV1GroupBy2Input & SnykJsonValue;
		filters?: SnykV1Filters7Input;
	};
	'reporting.countLatestIssues': {
		/** The field to group results by */
		groupBy?: SnykV1GroupBy2Input & SnykJsonValue;
		filters?: SnykV1Filters7Input;
	};
	'reporting.countLatestProjects': {
		filters?: SnykV1Filters8Input;
	};
	'reporting.countProjects': {
		/** The date you wish to fetch results from, in the format `YYYY-MM-DD` */
		from: string;
		/** The date you wish to fetch results until, in the format `YYYY-MM-DD` */
		to: string;
		filters?: SnykV1Filters8Input;
	};
	'reporting.countTests': {
		/** The date you wish to count tests from, in the format `YYYY-MM-DD` */
		from: string;
		/** The date you wish to count tests until, in the format `YYYY-MM-DD` */
		to: string;
		/** The field to group results by */
		groupBy?: SnykV1GroupBy4Input & SnykJsonValue;
		filters?: SnykV1Filters9Input;
	};
	'reporting.listIssues': {
		/** The date you wish to fetch results from, in the format `YYYY-MM-DD` */
		from: string;
		/** The date you wish to fetch results until, in the format `YYYY-MM-DD` */
		to: string;
		/** The page of results to request */
		page?: number;
		/** The number of results to return per page (Maximum: 1000) */
		perPage?: number;
		/** The key to sort results by */
		sortBy?: SnykV1SortBy2Input & SnykJsonValue;
		/** The direction to sort results. */
		order?: string;
		/** Set to issue to group the same issue in multiple projects */
		groupBy?: SnykV1GroupByInput & SnykJsonValue;
		filters?: SnykV1Filters6Input;
	};
	'reporting.listLatestIssues': {
		/** The page of results to request */
		page?: number;
		/** The number of results to return per page (Maximum: 1000) */
		perPage?: number;
		/** The key to sort results by */
		sortBy?: SnykV1SortBy2Input & SnykJsonValue;
		/** The direction to sort results. */
		order?: string;
		/** Set to issue to group the same issue in multiple projects */
		groupBy?: SnykV1GroupByInput & SnykJsonValue;
		filters?: SnykV1Filters6Input;
	};
	'repositoryAliases.create': {
		/** Org ID */
		org_id: string;
		data: Array<SnykAddRepositoryAliasRequestDataInput>;
	};
	'repositoryAliases.deleteMany': {
		/** Org ID */
		org_id: string;
		data: Array<SnykRemoveRepositoryAliasRequestDataInput>;
	};
	'repositoryAliases.list': {
		/** Org ID */
		org_id: string;
		/** Optional repository URL filter — restricts results to the canonical document containing this URL */
		url?: string;
		/** Maximum number of alias items to return per page. A single canonical document with multiple aliases may span more than one page. */
		limit?: number;
		/** Return records after the record identified by this cursor */
		starting_after?: string;
		/** Return records before the record identified by this cursor */
		ending_before?: string;
	};
	'sbomTests.create': {
		/** Org ID */
		org_id: string;
		data: {
			attributes?: SnykSbomTestCreateAttributesInput;
			type: SnykTypesInput;
		};
	};
	'sbomTests.get': {
		/** Org ID */
		org_id: string;
		/** Job ID */
		job_id: string;
	};
	'sbomTests.listResults': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Org ID */
		org_id: string;
		/** Job ID */
		job_id: string;
	};
	'self.appInstalls.list': {
		/** Expand relationships. */
		expand?: Array<'app'>;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'self.appInstalls.revoke': {
		/** Install ID */
		install_id: string;
	};
	'self.appSessions.list': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** App ID */
		app_id: SnykUuidInput;
	};
	'self.appSessions.revoke': {
		/** App ID */
		app_id: SnykUuidInput;
		/** Session ID */
		session_id: string;
	};
	'self.apps.list': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'self.apps.revoke': {
		/** App ID */
		app_id: SnykUuidInput;
	};
	'self.get': Record<string, never>;
	'self.getOrgNotificationSettings': {
		/** The organization ID. */
		orgId: string;
	};
	'self.getProjectNotificationSettings': {
		/** The organization ID. */
		orgId: string;
		/** The project ID to return notification settings for. */
		projectId: string;
	};
	'self.listAccessRequests': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** The IDs of the org to filter by */
		org_id?: Array<string>;
	};
	'self.personalAccessTokens.list': {
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
	};
	'self.personalAccessTokens.revoke': {
		/** The personal access token id */
		personal_access_token_id: string;
	};
	'self.updateOrgNotificationSettings': {
		/** The organization ID. */
		orgId: string;
		'new-issues-remediations'?: SnykV1NewissuesnotificationsettingrequestInput;
		'project-imported'?: SnykV1SimplenotificationsettingrequestInput;
		'test-limit'?: SnykV1SimplenotificationsettingrequestInput;
		'weekly-report'?: SnykV1SimplenotificationsettingrequestInput;
		'request-updates'?: {
			/** Whether Ignore Approval Workflow Request Update notifications should be sent */
			enabled: boolean;
		};
		'pending-requests'?: {
			/** Whether Ignore Approval Workflow Pending Requests notifications should be sent */
			enabled: boolean;
		};
	};
	'self.updateProjectNotificationSettings': {
		/** The organization ID. */
		orgId: string;
		/** The project ID to return notification settings for. */
		projectId: string;
		'new-issues-remediations'?: SnykV1NewissuesnotificationsettingrequestInput;
	};
	'serviceAccounts.create': {
		/** The ID of the Snyk Organization that is creating and will own the service account. */
		org_id: string;
		data: {
			attributes: {
				/** The expiry date of the access token. Required only when auth_type is access_token. */
				access_token_expires_at?: string;
				/** The time, in seconds, that a generated oauth access token will be valid for. Defaults to 1 hour if unset. Only used when auth_type is one of the oauth_* variants. */
				access_token_ttl_seconds?: number;
				/** The authentication strategy for the service account: * api_key - Regular Snyk API Key. * oauth_client_secret - OAuth2 client_credentials grant, which returns a client secret that can be used to retrieve an oauth access token. * oauth_private_key_jwt - OAuth2 client_credentials grant, using… */
				auth_type:
					| 'api_key'
					| 'oauth_client_secret'
					| 'oauth_private_key_jwt'
					| 'access_token';
				/** A JWKs URL hosting your public keys, used to verify signed JWT requests. Must be https. Required only when auth_type is oauth_private_key_jwt. */
				jwks_url?: string;
				/** A human-friendly name for the service account. */
				name: string;
				/** The ID of the role which the created service account should use. Obtained in the Snyk UI, via "Group Page" -> "Settings" -> "Member Roles" -> "Create new Role". Can be shared among multiple accounts. */
				role_id: string;
			};
			/** The Resource type. */
			type?: 'service_account';
		};
	};
	'serviceAccounts.delete': {
		/** The ID of org to which the service account belongs. */
		org_id: string;
		/** The ID of the service account. */
		serviceaccount_id: string;
	};
	'serviceAccounts.get': {
		/** The ID of the Snyk Organization that owns the service account. */
		org_id: string;
		/** The ID of the service account. */
		serviceaccount_id: string;
	};
	'serviceAccounts.list': {
		/** The ID of the Snyk Organization that owns the service accounts. */
		org_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'serviceAccounts.manageSecret': {
		/** The ID of the Snyk Organization that owns the service account. */
		org_id: string;
		/** The ID of the service account. */
		serviceaccount_id: string;
		data: {
			attributes: {
				/** Operation to perform: * `replace` - Replace existing secrets with a new generated secret. * `create` - Add a new secret, preserving existing secrets. A maximum of to two secrets can exist at a time. * `delete` - Remove an existing secret by value. At least one secret must remain per service account. */
				mode: 'replace' | 'create' | 'delete';
				/** Secret to delete when using `delete` mode */
				secret?: string;
			};
			/** The Resource type. */
			type: 'service_account';
		};
	};
	'serviceAccounts.update': {
		/** The ID of the Snyk Organization that owns the service account. */
		org_id: string;
		/** The ID of the service account. */
		serviceaccount_id: string;
		data: {
			attributes: {
				/** A human-friendly name for the service account. Must be unique within the organization. */
				name: string;
			};
			/** The ID of the service account. Must match the id in the url path. */
			id: string;
			/** The Resource type. */
			type: 'service_account';
		};
	};
	'settings.broker.create': {
		/** Org ID */
		org_id: string;
		data?: Record<string, SnykJsonValue>;
	};
	'settings.broker.delete': {
		/** Org ID */
		org_id: string;
	};
	'settings.broker.get': {
		/** Org ID */
		org_id: string;
	};
	'settings.ecosystemBroker.get': {
		/** Org ID */
		org_id: string;
		/** The ecosystem identifier */
		ecosystem: 'Dotnet' | 'Golang';
	};
	'settings.ecosystemBroker.update': {
		/** Org ID */
		org_id: string;
		/** The ecosystem identifier */
		ecosystem: 'Dotnet' | 'Golang';
		data: SnykBrokerSettingsInput;
	};
	'settings.iac.get': {
		/** The id of the org whose Infrastructure as Code settings are requested. */
		org_id: string;
	};
	'settings.iac.update': {
		/** The id of the org whose Infrastructure as Code settings are getting updated */
		org_id: string;
		data?: SnykOrgIacSettingsRequestInput;
	};
	'settings.openSource.get': {
		/** The id of the org. */
		org_id: string;
	};
	'settings.openSourceLanguages.list': {
		/** The organization ID. */
		org_id: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'settings.openSourceLanguages.update': {
		/** The organization ID. */
		org_id: string;
		/** The language for which settings are being updated */
		language: 'javascript' | 'python' | 'dotnet' | 'php' | 'golang' | 'java';
		data: SnykLanguagesSettingsUpdateRequestInput;
	};
	'settings.privateRegistries.get': {
		/** Org ID */
		org_id: string;
		/** The ecosystem identifier */
		ecosystem: 'Dotnet' | 'Golang';
	};
	'settings.privateRegistries.update': {
		/** Org ID */
		org_id: string;
		/** The ecosystem identifier */
		ecosystem: 'Dotnet' | 'Golang';
		data: SnykPrivateRegistrySettingsInput;
	};
	'settings.sast.get': {
		/** The organization ID. */
		org_id: string;
	};
	'settings.sast.update': {
		/** The organization ID. */
		org_id: string;
		data: {
			attributes: {
				/** Whether Snyk Code applies file exclusions from .snyk. */
				dot_snyk_file_excludes_enabled?: boolean;
				/** The value of the updated settings for sastEnabled setting */
				sast_enabled?: boolean;
			};
			id: string;
			type: string;
		};
	};
	'settings.secrets.get': {
		/** The organization ID. */
		org_id: string;
	};
	'settings.secrets.update': {
		/** The organization ID. */
		org_id: string;
		data: {
			attributes: {
				/** The value of the updated setting for secretsEnabled */
				secrets_enabled: boolean;
			};
			id: string;
			type: string;
		};
	};
	'slack.createDefaultSettings': {
		/** Org ID */
		org_id: string;
		/** Bot ID */
		bot_id: SnykUuidInput;
		data: {
			attributes: SnykSettingsAttributesInput;
			type: 'slack';
		};
	};
	'slack.createProjectSettings': {
		/** Org ID */
		org_id: string;
		/** Project ID */
		project_id: string;
		/** Bot ID */
		bot_id: SnykUuidInput;
		data: {
			attributes: SnykSettingsAttributesInput;
			type: 'slack';
		};
	};
	'slack.deleteDefaultSettings': {
		/** Org ID */
		org_id: string;
		/** Bot ID */
		bot_id: SnykUuidInput;
	};
	'slack.deleteProjectSettings': {
		/** Org ID */
		org_id: string;
		/** Project ID */
		project_id: string;
		/** Bot ID */
		bot_id: SnykUuidInput;
	};
	'slack.getChannel': {
		/** Org ID */
		org_id: string;
		/** Slack channel ID (C04QF2H7L8R). Snyk's spec marks it `format: uri`; it is a Slack id, not a URL. */
		channel_id: string;
		/** Tenant ID */
		tenant_id: string;
	};
	'slack.getDefaultSettings': {
		/** Org ID */
		org_id: string;
		/** Bot ID */
		bot_id: SnykUuidInput;
	};
	'slack.listChannels': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Org ID */
		org_id: string;
		/** Tenant ID */
		tenant_id: string;
	};
	'slack.listProjectSettings': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Org ID */
		org_id: string;
		/** Bot ID */
		bot_id: SnykUuidInput;
	};
	'slack.updateProjectSettings': {
		/** Org ID */
		org_id: string;
		/** Bot ID */
		bot_id: SnykUuidInput;
		/** Project ID */
		project_id: string;
		data?: {
			attributes: {
				is_active?: SnykIsActiveInput;
				severity_threshold?: SnykSeverityThresholdInput;
				target_channel_id?: SnykTargetChannelIdInput;
			};
			id: SnykUuidInput;
			type: 'slack';
		};
	};
	'targets.delete': {
		/** The id of the org to delete */
		org_id: string;
		/** The id of the target to delete */
		target_id: string;
	};
	'targets.get': {
		/** The id of the org to return the target from */
		org_id: string;
		/** The id of the target to return */
		target_id: string;
	};
	'targets.list': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Calculate total amount of filtered results */
		count?: boolean;
		/** Number of results to return per page */
		limit?: number;
		/** The id of the org to return a list of targets */
		org_id: string;
		/** Return targets that match the provided value of is_private */
		is_private?: boolean;
		/** Return only the targets that has projects */
		exclude_empty?: boolean;
		/** Return targets that match the provided remote_url. */
		url?: string;
		/** Return targets that match the provided source_types */
		source_types?: Array<
			| 'bitbucket-server'
			| 'gitlab'
			| 'github-enterprise'
			| 'bitbucket-cloud'
			| 'bitbucket-connect-app'
			| 'azure-repos'
			| 'github'
			| 'github-cloud-app'
			| 'github-server-app'
			| 'cli'
			| 'docker-hub'
			| 'in-memory-fs'
			| 'acr'
			| 'ecr'
			| 'gcr'
			| 'artifactory-cr'
			| 'harbor-cr'
			| 'quay-cr'
			| 'github-cr'
			| 'nexus-cr'
			| 'nexus-private-repo'
			| 'digitalocean-cr'
			| 'gitlab-cr'
			| 'google-artifact-cr'
			| 'heroku'
			| 'kubernetes'
			| 'api'
			| 'aws-lambda'
			| 'azure-functions'
			| 'cloud-foundry'
			| 'pivotal'
			| 'ibm-cloud'
			| 'terraform-cloud'
		>;
		/** Return targets with display names starting with the provided string */
		display_name?: string;
		/** Return only targets which have been created at or after the specified date. */
		created_gte?: string;
	};
	'tenants.appInstalls.create': {
		/** Tenant ID */
		tenant_id: string;
		data: {
			type?: 'app_install';
		};
		relationships: {
			app: {
				data: {
					id: SnykUuidInput;
					type: 'app';
				};
			};
		};
	};
	'tenants.appInstalls.delete': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
	};
	'tenants.appInstalls.list': {
		/** Expand relationships. */
		expand?: Array<'app'>;
		/** Tenant ID */
		tenant_id: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'tenants.appInstalls.manageSecret': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		data: {
			attributes: {
				/** Operation to perform: * `replace` - Replace existing secrets with a new generated secret * `create` - Add a new secret, preserving existing secrets * `delete` - Remove an existing secret by value */
				mode: 'replace' | 'create' | 'delete';
				/** Secret to delete when using `delete` mode */
				secret?: string;
			};
			type: 'app';
		};
	};
	'tenants.brokerConnections.create': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
		data: {
			attributes: SnykCommonConnectionAttributesInput;
			type: 'broker_connection';
		};
	};
	'tenants.brokerConnections.createIntegration': {
		/** Tenant ID */
		tenant_id: string;
		/** Connection ID */
		connection_id: string;
		/** Org ID */
		org_id: string;
		data: SnykIntegrationResourceInput;
	};
	'tenants.brokerConnections.delete': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
		/** Connection ID */
		connection_id: string;
	};
	'tenants.brokerConnections.deleteAll': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
	};
	'tenants.brokerConnections.deleteIntegration': {
		/** Tenant ID */
		tenant_id: string;
		/** Connection ID */
		connection_id: string;
		/** Org ID */
		org_id: string;
		/** Integration ID */
		integration_id: string;
	};
	'tenants.brokerConnections.get': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
		/** Connection ID */
		connection_id: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'tenants.brokerConnections.list': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'tenants.brokerConnections.listIntegrations': {
		/** Tenant ID */
		tenant_id: string;
		/** Connection ID */
		connection_id: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'tenants.brokerConnections.listMigrationOrgs': {
		/** Connection ID */
		connection_id: string;
		/** Deployment ID */
		deployment_id: string;
		/** Install ID */
		install_id: string;
		/** Tenant ID */
		tenant_id: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'tenants.brokerConnections.migrate': {
		/** Connection ID */
		connection_id: string;
		/** Deployment ID */
		deployment_id: string;
		/** Install ID */
		install_id: string;
		/** Tenant ID */
		tenant_id: string;
		data: {
			type: 'broker_migration';
		};
	};
	'tenants.brokerConnections.update': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
		/** Connection ID */
		connection_id: string;
		data: {
			attributes: SnykCommonConnectionAttributesInput;
			id: string;
			type: 'broker_connection';
		};
	};
	'tenants.brokerContexts.create': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
		data: {
			attributes: SnykBrokerContextCreateAttributesInput;
			type: 'broker_context';
		};
	};
	'tenants.brokerContexts.delete': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Context ID */
		context_id: string;
	};
	'tenants.brokerContexts.deleteIntegration': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Context ID */
		context_id: string;
		/** Integration ID */
		integration_id: string;
	};
	'tenants.brokerContexts.get': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Context ID */
		context_id: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'tenants.brokerContexts.list': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'tenants.brokerContexts.listForConnection': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Connection ID */
		connection_id: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'tenants.brokerContexts.update': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Context ID */
		context_id: string;
		data: {
			attributes: SnykBrokerContextAttributesInput;
			id: string;
			type: 'broker_context';
		};
	};
	'tenants.brokerContexts.updateIntegration': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Context ID */
		context_id: string;
		data: {
			attributes: {
				org_id: string;
			};
			id: string;
			type: 'broker_integration';
		};
	};
	'tenants.brokerCredentials.create': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
		data: {
			attributes: SnykDeploymentCredentialsAttributesInput;
			type: 'deployment_credential';
		};
	};
	'tenants.brokerCredentials.delete': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
		/** Credential ID */
		credential_id: string;
	};
	'tenants.brokerCredentials.get': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
		/** Credential ID */
		credential_id: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'tenants.brokerCredentials.list': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'tenants.brokerCredentials.update': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
		/** Credential ID */
		credential_id: string;
		data: SnykDeploymentCredentialResourceInput;
	};
	'tenants.brokerDeployments.create': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		data: SnykBrokerDeploymentCreateResourceInput;
	};
	'tenants.brokerDeployments.delete': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
	};
	'tenants.brokerDeployments.list': {
		/** Tenant ID */
		tenant_id: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'tenants.brokerDeployments.listForInstall': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'tenants.brokerDeployments.update': {
		/** Tenant ID */
		tenant_id: string;
		/** Install ID */
		install_id: string;
		/** Deployment ID */
		deployment_id: string;
		data: SnykBrokerDeploymentUpdateResourceInput;
	};
	'tenants.get': {
		/** Unique identifier for tenant */
		tenant_id: string;
	};
	'tenants.inventoryAssets.createSearch': {
		/** The unique identifier of the tenant */
		tenant_id: string;
		data?: {
			attributes?: {
				filter?: SnykRsqlFilterStringInput;
				/** Number of results to return per page */
				limit?: number;
				/** Whether to include the total count of results in the response meta object. When `with` is provided, the count will be included in the response meta object. When `only` is provided, the count will be included in the response meta object and no data will be returned. */
				meta_count?: 'with' | 'only';
				/** Comma-separated sort fields. Prefix with `-` for descending order. Supported fields: - `created_at` - Asset creation timestamp - `updated_at` - Asset last update timestamp - `type` - Asset type (container_images) - `class` - Asset class - `risk_score` - Asset risk score (max across project… */
				sort?: string;
			};
			type?: 'searches';
		};
	};
	'tenants.inventoryAssets.get': {
		/** The unique identifier of the tenant */
		tenant_id: string;
		/** The unique identifier of the asset */
		asset_id: string;
		/** Sparse fieldsets allow clients to request only specific fields for a given resource type. Use the format `fields[<type>]=field1,field2` where `<type>` is the JSON:API resource type. Container image fields (use with `fields[container_images]`): - `class` - Classification of the asset - `registry`… */
		fields?: Record<string, string>;
	};
	'tenants.inventoryAssets.getId': {
		/** The unique identifier of the tenant */
		tenant_id: string;
		/** JSON:API asset type to search within, such as repositories, container_images, or sboms */
		type: string;
		/** Required when type is incubating. */
		subtype?: string;
		/** Natural key or alias. A natural key match is preferred over an alias match. */
		key: string;
	};
	'tenants.inventoryAssets.list': {
		/** The unique identifier of the tenant */
		tenant_id: string;
		/** RSQL filter expression for filtering results. See schema for full documentation. */
		filter?: SnykRsqlFilterStringInput;
		/** Comma-separated sort fields. Prefix with `-` for descending order. Supported fields: - `created_at` - Asset creation timestamp - `updated_at` - Asset last update timestamp - `type` - Asset type (container_images) - `class` - Asset class - `risk_score` - Asset risk score (max across project… */
		sort?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
		/** Sparse fieldsets allow clients to request only specific fields for a given resource type. Use the format `fields[<type>]=field1,field2` where `<type>` is the JSON:API resource type. Container image fields (use with `fields[container_images]`): - `class` - Classification of the asset - `registry`… */
		fields?: Record<string, string>;
		/** Provide summary count in the response meta object when requested. When `with` is provided, the count will be included in the response meta object. When `only` is provided, the count will be included in the response meta object and no data will be returned. */
		meta_count?: 'with' | 'only';
	};
	'tenants.inventoryAssets.listFilterValues': {
		/** The unique identifier of the tenant */
		tenant_id: string;
		/** The UUID of the filter field to get values for (from the filter fields list endpoint) */
		filter_id: string;
		/** Full text search term to filter the list of values. If keys_only is true, this will filter the keys of the object filter values. If key is provided, this will filter the value for the specific key of the object filter values. */
		q?: string;
		/** Number of results to return */
		limit?: number;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
		/** Return only the keys of the object filter values */
		keys_only?: boolean;
		/** Return only the value for a specific key of the object filter values */
		key?: string;
	};
	'tenants.inventoryAssets.listFilters': {
		/** The unique identifier of the tenant */
		tenant_id: string;
		/** Comma-separated list of asset types to filter the available filter fields */
		asset_types?: string;
		/** Number of results to return */
		limit?: number;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
	};
	'tenants.inventoryAssets.listGroupingValues': {
		/** The unique identifier of the tenant */
		tenant_id: string;
		/** The UUID of the group field to get values for (from the group fields list endpoint) */
		group_field_id: string;
		/** Comma-separated list of asset types to filter the aggregation */
		asset_types?: string;
		/** RSQL filter expression for filtering which assets are included in aggregation. Supports the same syntax as the main search filter including full text search with the `q` field. See the RsqlFilterString schema for complete documentation. */
		filter?: SnykRsqlFilterStringInput;
		/** Comma-separated sort fields for group values. Prefix with `-` for descending order. Multiple sort fields are supported (e.g., `-issues,count`). Defaults to `created_at` (ascending) when not specified. Results are always tie-broken by `value` for deterministic ordering. Available sort fields: -… */
		sort?: string;
		/** Number of results to return */
		limit?: number;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
		/** Meta fields to include in the response. Multiple fields can be specified. Available fields: - `count` - Number of assets with this value - `created_at` - Aggregated asset creation timestamp (default aggregation: last) - `last_seen_at` - Aggregated last_seen_at timestamp (default aggregation:… */
		meta_fields?: Array<
			| 'count'
			| 'created_at'
			| 'last_seen_at'
			| 'updated_at'
			| 'risk_score'
			| 'issues'
			| 'labels'
			| 'tags'
			| 'built_at'
			| 'all'
		>;
		/** Per-field aggregate function override for meta fields. All fields default to `last` when not specified. `max`/`min` compute the SQL MAX/MIN across all assets in the group (scalar fields only). `first`/`last` returns the value from the single asset with the earliest/latest updated_at in the group… */
		aggregate?: {
			built_at?: 'max' | 'min' | 'first' | 'last';
			created_at?: 'max' | 'min' | 'first' | 'last';
			issues?: 'first' | 'last' | 'sum';
			labels?: 'first' | 'last' | 'sum';
			last_seen_at?: 'max' | 'min' | 'first' | 'last';
			risk_score?: 'max' | 'min' | 'first' | 'last' | 'sum';
			tags?: 'first' | 'last' | 'sum';
			updated_at?: 'max' | 'min' | 'first' | 'last';
		};
	};
	'tenants.inventoryAssets.listGroupings': {
		/** The unique identifier of the tenant */
		tenant_id: string;
		/** Comma-separated list of asset types to filter the available group fields */
		asset_types?: string;
		/** Number of results to return */
		limit?: number;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
	};
	'tenants.inventoryAssets.listProjects': {
		/** The unique identifier of the tenant */
		tenant_id: string;
		/** The unique identifier of the asset */
		asset_id: string;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
		/** Maximum number of results to return per page */
		limit?: number;
		/** Filter projects by canonical status. - `with`: Returns all projects (canonical attribute is populated). - `only`: Returns only canonical projects (those used for vulnerability counts). - `none`: Returns only non-canonical projects. When omitted, returns all projects without canonical filtering. */
		canonical?: 'with' | 'only' | 'none';
		/** Filter projects by target ID. When provided, returns only projects that belong to the specified target. When omitted, returns projects from all targets. */
		target_id?: string;
		/** Sort field with optional direction prefix. Prefix with `-` for descending order. Supported fields: - `snapshot_created_at` - Snapshot creation timestamp - `issues` - Issue counts by severity (critical, high, medium, low) When omitted, results are ordered by `snapshot_created_at` ascending. */
		sort?:
			| 'snapshot_created_at'
			| '-snapshot_created_at'
			| 'issues'
			| '-issues';
	};
	'tenants.inventoryAssets.listSearchResults': {
		/** The unique identifier of the tenant */
		tenant_id: string;
		/** The unique identifier of the search operation */
		search_id: string;
		/** Comma-separated sort fields. Prefix with `-` for descending order. Supported fields: - `created_at` - Asset creation timestamp - `updated_at` - Asset last update timestamp - `type` - Asset type (container_images) - `class` - Asset class - `risk_score` - Asset risk score (max across project… */
		sort?: string;
		/** Number of results to return */
		limit?: number;
		/** Cursor for next page */
		starting_after?: string;
		/** Cursor for previous page */
		ending_before?: string;
		/** Sparse fieldsets allow clients to request only specific fields for a given resource type. Use the format `fields[<type>]=field1,field2` where `<type>` is the JSON:API resource type. Container image fields (use with `fields[container_images]`): - `class` - Classification of the asset - `registry`… */
		fields?: Record<string, string>;
	};
	'tenants.inventoryAssets.listTargets': {
		/** The unique identifier of the tenant */
		tenant_id: string;
		/** The unique identifier of the asset */
		asset_id: string;
		/** Cursor for fetching the next page of results */
		starting_after?: string;
		/** Cursor for fetching the previous page of results */
		ending_before?: string;
		/** Maximum number of results to return per page */
		limit?: number;
	};
	'tenants.inventoryAssets.lookup': {
		/** The unique identifier of the tenant */
		tenant_id: string;
		/** JSON:API asset type to search within, such as repositories, container_images, or sboms */
		type: string;
		/** Required when type is incubating. */
		subtype?: string;
		/** Natural key or alias. A natural key match is preferred over an alias match. */
		key: string;
		/** Sparse fieldsets allow clients to request only specific fields for a given resource type. Use the format `fields[<type>]=field1,field2` where `<type>` is the JSON:API resource type. Container image fields (use with `fields[container_images]`): - `class` - Classification of the asset - `registry`… */
		fields?: Record<string, string>;
	};
	'tenants.inventoryAssets.update': {
		/** The unique identifier of the tenant */
		tenant_id: string;
		/** The unique identifier of the asset */
		asset_id: string;
		data: SnykAssetSinglePatchDataInput;
	};
	'tenants.inventoryAssets.updateMany': {
		/** The unique identifier of the tenant */
		tenant_id: string;
		data: Array<SnykAssetPatchDataInput>;
	};
	'tenants.list': {
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Only return tenants whose name contains this value. */
		name?: string;
	};
	'tenants.memberships.delete': {
		/** Unique identifier of the tenant membership. */
		membership_id: SnykTenantMembershipIdInput;
		/** Unique identifier of the tenant. */
		tenant_id: SnykTenantId0Input;
	};
	'tenants.memberships.list': {
		/** Unique identifier of the tenant. */
		tenant_id: SnykTenantId0Input;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Which column to sort by. */
		sort_by?:
			| 'username'
			| 'user_display_name'
			| 'email'
			| 'login_method'
			| 'role_name';
		/** Order in which results are returned. */
		sort_order?: 'ASC' | 'DESC';
		/** Filter the response by Users that match the provided email */
		email?: string;
		/** Filter the response by Users that match the provided user ID */
		user_id?: SnykUserIdInput;
		/** Filter the response by Users that match the provided name */
		name?: string;
		/** Filter the response by Users that match the provided username */
		username?: string;
		/** Filter the response by Users that match the provided connection type */
		connection_type?: string;
		/** Filter the response for results only with the specified role. */
		role_name?: string;
		/** Filter the response by the account type of the member. Defaults to "user" when omitted. */
		account_type?: 'user' | 'service';
	};
	'tenants.memberships.update': {
		/** Unique identifier of the tenant. */
		tenant_id: SnykTenantId0Input;
		/** Unique identifier of the tenant membership. */
		membership_id: SnykTenantMembershipIdInput;
		data: SnykUpdateTenantMembershipRequestDataInput;
	};
	'tenants.riskModels.get': {
		/** Tenant ID */
		tenant_id: string;
		/** The ID of the model in Snyk's Risk Database. */
		model_id: string;
	};
	'tenants.riskModels.list': {
		/** Tenant ID */
		tenant_id: string;
		/** Return only models whose provider slug matches one of the given values (case-insensitive). Comma-separated, e.g. provider=openai,anthropic. */
		provider?: Array<string>;
		/** When true, return only models that have risk scores; when false, only models without them. */
		has_risk_assessment?: boolean;
		/** When true, return only models whose risk assessment is complete; when false, only models whose assessment is missing or partial. */
		risk_assessment_complete?: boolean;
		/** Return only models whose `last_updated` is after this date and time. `last_updated` is when the model's data was last updated in Snyk's Risk Database. */
		last_updated_after?: string;
		/** Return only the model with this name: its source ID, an alias, or a provider-prefixed name, for example, `openai/gpt-4`. Matching is case-insensitive. */
		model_name?: string;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
		/** Include a count of the total matching items in the response meta */
		meta_count?: 'with';
	};
	'tenants.roles.create': {
		/** Unique identifier of the tenant. */
		tenant_id: string;
		data: {
			attributes: SnykCreateTenantRoleRequestAttributesInput;
			type: SnykTenantRoleType20241015Input;
		};
	};
	'tenants.roles.delete': {
		/** Unique identifier of the tenant. */
		tenant_id: string;
		/** Unique identifier of the role. */
		role_id: SnykRoleIdInput;
	};
	'tenants.roles.get': {
		/** Unique identifier of the tenant. */
		tenant_id: string;
		/** Unique identifier of the role. */
		role_id: SnykRoleIdInput;
		/** returns current memberships of the role in the meta relationships section */
		has_users_assigned?: boolean;
	};
	'tenants.roles.list': {
		/** Unique identifier of the tenant. */
		tenant_id: string;
		/** Role name filter. */
		name?: string;
		/** Whether role is custom or not. */
		custom?: SnykCustomInput;
		/** When true, only return roles that the current user can assign to others in the tenant. */
		assignable_by_me?: SnykAssignableByMeInput;
		/** option to show all permission types */
		expand_permissions?: boolean;
		/** Return the page of results immediately after this cursor */
		starting_after?: string;
		/** Return the page of results immediately before this cursor */
		ending_before?: string;
		/** Number of results to return per page */
		limit?: number;
	};
	'tenants.roles.update': {
		/** Unique identifier of the tenant. */
		tenant_id: string;
		/** Unique identifier of the role. */
		role_id: SnykRoleIdInput;
		/** flag to force the update of a role, required if users are assigned to the role */
		force?: SnykForceUpdateInput;
		data: {
			attributes: SnykUpdateTenantRoleRequestAttributesInput;
			id?: SnykRoleIdInput;
			type: SnykTenantRoleType20241015Input;
		};
	};
	'tenants.update': {
		/** Unique identifier for tenant */
		tenant_id: string;
		data: {
			attributes?: SnykTenantUpdateAttributesInput;
			id?: string;
			type?: SnykTypesInput;
		};
	};
	'tests.create': {
		/** Snyk Org ID under which to run or query information about a Job or Test. */
		org_id: string;
		data: SnykTestDataV2Input;
	};
	'tests.get': {
		/** Snyk Org ID under which to run or query information about a Job or Test. */
		org_id: string;
		/** Test ID returned from the Test API to query. */
		test_id: string;
	};
	'tests.getJob': {
		/** Snyk Org ID under which to run or query information about a Job or Test. */
		org_id: string;
		/** Job ID returned from the Test API to query. */
		job_id: string;
	};
	'tests.listComponentFindings': {
		/** Opaque pagination cursor for forward traversal. */
		starting_after?: string;
		/** Opaque pagination cursor for reverse traversal. */
		ending_before?: string;
		/** The number of items to return. */
		limit?: number;
		/** Snyk Org ID under which to run or query information about a Job or Test. */
		org_id: string;
		/** Test ID returned from the Test API to query. */
		test_id: string;
		/** Component ID whose Findings should be listed. */
		component_id: string;
	};
	'tests.listFindings': {
		/** Opaque pagination cursor for forward traversal. */
		starting_after?: string;
		/** Opaque pagination cursor for reverse traversal. */
		ending_before?: string;
		/** The number of items to return. */
		limit?: number;
		/** Snyk Org ID under which to run or query information about a Job or Test. */
		org_id: string;
		/** Test ID returned from the Test API to query. */
		test_id: string;
	};
	'uploadRevisions.create': {
		/** Org ID */
		org_id: string;
		data: {
			attributes: {
				revision_type: 'snapshot';
			};
			type: 'upload_revision';
		};
	};
	'uploadRevisions.seal': {
		/** Org ID */
		org_id: string;
		/** Upload Revision ID */
		upload_revision_id: string;
		data: {
			attributes: {
				sealed: boolean;
			};
			/** Upload Revision ID */
			id: string;
			type: 'upload_revision';
		};
	};
	'uploadRevisions.uploadFiles': {
		/** Org ID */
		org_id: string;
		/** Upload Revision ID */
		upload_revision_id: string;
		/** The files to upload, each sent as one form part named by its path. Up to 50 MB in all per call; uploading a path again replaces the earlier file. */
		files: Array<{
			/** The file path in the revision, with `/` between directories (`src/app.js`). Up to 256 bytes; no carriage return, newline, `"` or backslash. */
			path: string;
			/** The file content: text, or base64 when `encoding` is `base64`. */
			content: string;
			/** `utf8` (the default) for text, `base64` for binary content. */
			encoding?: 'utf8' | 'base64';
		}>;
	};
	'users.get': {
		/** The id of the org */
		org_id: string;
		/** The id of the user */
		id: string;
	};
	'users.getDetails': {
		/** The users ID. The `API_KEY` must have admin access to at least one group or organization where the requested user is a member and must have the `api` entitlement on their preferred organization. */
		userId: string;
	};
	'webhooks.create': {
		/** The organization ID the webhooks belong to. */
		orgId: string;
		/** Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed. */
		url?: string;
	};
	'webhooks.delete': {
		/** The organization ID the webhooks belong to. */
		orgId: string;
		/** The webhook ID. */
		webhookId: string;
	};
	'webhooks.get': {
		/** The organization ID the webhooks belong to. */
		orgId: string;
		/** The webhook ID. */
		webhookId: string;
	};
	'webhooks.list': {
		/** The organization ID the webhooks belong to. */
		orgId: string;
	};
	'webhooks.ping': {
		/** The organization ID the webhooks belong to. */
		orgId: string;
		/** The webhook ID. */
		webhookId: string;
	};
};

export type SnykOperationOutputs = {
	'aiBoms.create': SnykCreateAiBomResponseBody;
	'aiBoms.get': SnykGetAiBomResponseBody;
	'aiBoms.getJob': {
		data?: SnykJobData | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
		/** true when Snyk answered 303 See Other: the job is done and `location` points at the AI-BOM (aiBoms.get). false while the job runs (poll again) or after it failed (see the job status). */
		result_ready?: boolean | null;
		/** The result URL Snyk sent in `Location` (only when `result_ready` is true). */
		location?: string | null;
		/** The id from `location` (only when `result_ready` is true). */
		ai_bom_id?: string | null;
	};
	'aiBoms.upload': SnykCreateAiBomResponseBody;
	'appInstalls.create': {
		data?: SnykAppInstallWithClient | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'appInstalls.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'appInstalls.list': {
		data?: Array<SnykAppInstallData> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'appInstalls.manageSecret': {
		data?: SnykAppInstallDataWithSecret | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'apps.create': SnykAppPostResponse;
	'apps.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'apps.get': {
		data?: SnykAppData | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'apps.list': {
		data?: Array<SnykAppData> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'apps.manageSecret': {
		data?: SnykAppDataWithSecret | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'apps.update': {
		data?: SnykAppData | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'auditLogs.search': {
		data?: SnykAuditLogSearch | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'brokerConnections.list': SnykListBrokerConnectionsSummaryResponse;
	'cloud.environments.create': {
		/** Environment resource object */
		data?: {
			attributes?: SnykEnvironmentAttributes | null;
			/** Environment ID */
			id?: string | null;
			relationships?: SnykEnvironmentRelationships | null;
			type?: SnykEnvironmentType | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'cloud.environments.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'cloud.environments.list': {
		data?: Array<{
			attributes?: SnykEnvironmentAttributes | null;
			/** Environment ID */
			id?: string | null;
			relationships?: SnykEnvironmentRelationships | null;
			type?: SnykEnvironmentType | null;
		}> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'cloud.environments.update': {
		/** environment resource object */
		data?: {
			attributes?: SnykEnvironmentAttributes | null;
			id?: string | null;
			relationships?: SnykEnvironmentRelationships | null;
			type?: SnykEnvironmentType | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'cloud.permissions.generate': {
		/** permissions resource object */
		data?: {
			attributes?: SnykPermissionsAttributes | null;
			id?: string | null;
			type?: string | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'cloud.resources.list': {
		data?: Array<{
			attributes?: SnykResourceAttributes | null;
			id?: string | null;
			relationships?: SnykResourceRelationships | null;
			type?: string | null;
		}> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'cloud.scans.create': {
		/** Scan resource object */
		data?: {
			attributes?: SnykScanAttributes | null;
			/** Scan ID */
			id?: string | null;
			relationships?: SnykScanRelationships | null;
			type?: SnykScanType | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'cloud.scans.get': {
		data?: {
			attributes?: SnykScanAttributes | null;
			/** Scan ID */
			id?: string | null;
			relationships?: SnykScanRelationships | null;
			type?: SnykScanType | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'cloud.scans.list': {
		data?: Array<{
			attributes?: SnykScanAttributes | null;
			/** Scan ID */
			id?: string | null;
			relationships?: SnykScanRelationships | null;
			type?: SnykScanType | null;
		}> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'collections.addProjects': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'collections.create': {
		/** collection resource object */
		data?: {
			attributes?: SnykCollectionAttributes | null;
			id?: string | null;
			relationships?: SnykCollectionRelationships | null;
			type?: SnykTypes | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'collections.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'collections.get': {
		/** collection resource object */
		data?: {
			attributes?: SnykCollectionAttributes | null;
			id?: string | null;
			relationships?: SnykCollectionRelationships | null;
			type?: SnykTypes | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'collections.list': {
		data?: Array<SnykCollectionResponse> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'collections.listProjects': SnykGetProjectsOfCollectionResponse;
	'collections.removeProjects': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'collections.update': {
		/** collection resource object */
		data?: {
			attributes?: SnykCollectionAttributes | null;
			id?: string | null;
			relationships?: SnykCollectionRelationships | null;
			type?: SnykTypes | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'containerImages.get': {
		data?: SnykImage | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'containerImages.list': {
		data?: Array<SnykImage> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'containerImages.listTargetRefs': {
		data?: Array<SnykImageTargetRef> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'containerImportPolicies.create': {
		/** container registry import policy resource object */
		data?: {
			attributes?: SnykContainerRegistryImportPolicyAttributes | null;
			id?: SnykIntegrationId | null;
			type?: string | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'containerImportPolicies.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'containerImportPolicies.dryRun': {
		/** dry run job resource object */
		data?: {
			attributes?: SnykDryRunJobCreationResponseAttributes | null;
			/** The dry run job ID */
			id?: string | null;
			type?: string | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'containerImportPolicies.get': {
		data?: {
			attributes?: SnykContainerRegistryImportPolicyAttributes | null;
			id?: SnykIntegrationId | null;
			type?: string | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'containerImportPolicies.getDryRun': {
		/** dry run job resource object */
		data?: {
			attributes?: SnykDryRunJobResponseAttributes | null;
			/** The dry run job ID */
			id?: string | null;
			type?: string | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'containerImportPolicies.update': {
		data?: {
			attributes?: SnykContainerRegistryImportPolicyAttributes | null;
			id?: SnykIntegrationId | null;
			type?: string | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'customBaseImages.create': SnykCustomBaseImageResponse;
	'customBaseImages.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'customBaseImages.get': SnykCustomBaseImageResponse;
	'customBaseImages.list': SnykCustomBaseImageCollectionResponse;
	'customBaseImages.update': SnykCustomBaseImageResponse;
	'depGraphs.monitor': SnykV1MonitorDepGraphresponse & SnykJsonValue;
	'depGraphs.test': SnykV1TestDepGraphresponse & SnykJsonValue;
	'dependencies.list': SnykV1Dependencies;
	'ecosystemPackages.get': {
		/** package resource object */
		data?: {
			attributes?: SnykPackageAttributes | null;
			/** Package identifier in PURL format */
			id?: string | null;
			/** Resource type identifier */
			type?: string | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: {
			self?: string | null;
		} | null;
	};
	'ecosystemPackages.getVersion': {
		/** package version resource object */
		data?: {
			attributes?: SnykPackageVersionAttributes | null;
			/** Package version identifier in PURL format (e.g., pkg:npm/express@4.19.2) */
			id?: string | null;
			/** The specific version string of this package */
			package_version?: string | null;
			/** Resource type identifier */
			type?: string | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: {
			self?: string | null;
		} | null;
	};
	'entitlements.get': string;
	'entitlements.list': SnykV1Listallentitlementsresponse & SnykJsonValue;
	'exports.create': {
		/** export resource object */
		data?: {
			attributes?: {
				created?: string | null;
			} | null;
			id?: string | null;
			links?: {
				self?: string | null;
			} | null;
			type?: SnykTypes | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
	};
	'exports.getResult': {
		/** export resource object */
		data?: {
			attributes?: {
				created?: string | null;
				finished?: string | null;
				formats?: Array<string> | null;
				introduced_date_range?: {
					from?: string | null;
					to?: string | null;
				} | null;
				results?: Array<Record<string, SnykJsonValue>> | null;
				row_count?: number | null;
				status?: string | null;
				updated_date_range?: {
					from?: string | null;
					to?: string | null;
				} | null;
			} | null;
			id?: string | null;
			type?: SnykTypes | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: {
			self?: string | null;
		} | null;
	};
	'exports.getStatus': {
		/** export resource object */
		data?: {
			attributes?: {
				created?: string | null;
				formats?: Array<string> | null;
				status?: string | null;
			} | null;
			id?: string | null;
			type?: SnykTypes | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: {
			self?: string | null;
		} | null;
	};
	'findingsDocuments.create': {
		data?: {
			attributes?: SnykFindingsDocumentJobAttributes | null;
			id?: string | null;
			type?: string | null;
		} | null;
		jsonapi?: SnykIoSnykApiCommonJsonApi | null;
		links?: {
			related?: SnykIoSnykApiCommonLinkProperty | null;
			self?: SnykIoSnykApiCommonLinkProperty | null;
		} | null;
		meta?: SnykIoSnykApiCommonMeta | null;
	};
	'findingsDocuments.get': FileOutput;
	'findingsDocuments.getJob': {
		data?: SnykFindingsDocumentJobData | null;
		jsonapi?: SnykIoSnykApiCommonJsonApi | null;
		links?: {
			related?: SnykIoSnykApiCommonLinkProperty | null;
			self?: SnykIoSnykApiCommonLinkProperty | null;
		} | null;
		meta?: SnykIoSnykApiCommonMeta | null;
		/** true when Snyk answered 303 See Other: the job is done and `location` points at the findings document (findingsDocuments.get). false while the job runs (poll again) or after it failed (see the job status). */
		result_ready?: boolean | null;
		/** The result URL Snyk sent in `Location` (only when `result_ready` is true). */
		location?: string | null;
		/** The id from `location` (only when `result_ready` is true). */
		document_id?: string | null;
	};
	'groups.appInstalls.create': {
		data?: SnykAppInstallWithClient | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'groups.appInstalls.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.appInstalls.list': {
		data?: Array<SnykAppInstallData> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'groups.appInstalls.manageSecret': {
		data?: SnykAppInstallDataWithSecret | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'groups.assets.get': {
		data?: SnykAssetResponseData | null;
		jsonapi?: {
			version?: string | null;
		} | null;
		links?: SnykSelfLink | null;
	};
	'groups.assets.listProjects': {
		data?: Array<SnykAssetProjectResponseData> | null;
		jsonapi?: {
			version?: string | null;
		} | null;
		links?: SnykLinks | null;
	};
	'groups.assets.listRelatedAssets': {
		data?: Array<SnykAssetResponseData> | null;
		jsonapi?: {
			version?: string | null;
		} | null;
		links?: SnykLinks | null;
	};
	'groups.assets.search': {
		data?: Array<SnykAssetResponseData> | null;
		jsonapi?: {
			version?: string | null;
		} | null;
		links?: SnykLinks | null;
	};
	'groups.assets.update': {
		data?: SnykAssetResponseData | null;
		jsonapi?: {
			version?: string | null;
		} | null;
		links?: SnykSelfLink | null;
	};
	'groups.auditLogs.search': {
		data?: SnykAuditLogSearch | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'groups.brokerSettings.create': {
		/** enable result */
		data?: {
			status?: string | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: Record<string, SnykJsonValue> | null;
	};
	'groups.brokerSettings.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.brokerSettings.get': {
		/** opensource broker setting */
		data?: {
			/** Whether the opensource broker setting is enabled */
			enabled?: boolean | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'groups.exports.create': {
		/** export resource object */
		data?: {
			attributes?: {
				created?: string | null;
			} | null;
			id?: string | null;
			links?: {
				self?: string | null;
			} | null;
			type?: SnykTypes | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
	};
	'groups.exports.getResult': {
		/** export resource object */
		data?: {
			attributes?: {
				created?: string | null;
				finished?: string | null;
				formats?: Array<string> | null;
				introduced_date_range?: {
					from?: string | null;
					to?: string | null;
				} | null;
				results?: Array<Record<string, SnykJsonValue>> | null;
				row_count?: number | null;
				status?: string | null;
				updated_date_range?: {
					from?: string | null;
					to?: string | null;
				} | null;
			} | null;
			id?: string | null;
			type?: SnykTypes | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: {
			self?: string | null;
		} | null;
	};
	'groups.exports.getStatus': {
		/** export resource object */
		data?: {
			attributes?: {
				created?: string | null;
				formats?: Array<string> | null;
				status?: string | null;
			} | null;
			id?: string | null;
			type?: SnykTypes | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: {
			self?: string | null;
		} | null;
	};
	'groups.get': SnykGroupResponse;
	'groups.iacSettings.get': {
		data?: SnykGroupIacSettingsResponse | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'groups.iacSettings.update': {
		data?: SnykGroupIacSettingsResponse | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'groups.inventoryAssets.createSearch': {
		/** The search results URL Snyk sent in `Location`. */
		location?: string | null;
		/** The search id from that URL: pass it to listSearchResults in the same scope. */
		search_id?: string | null;
	};
	'groups.inventoryAssets.get': {
		data?: SnykPolymorphicAssetData | null;
		links?: {
			self?: string | null;
		} | null;
	};
	'groups.inventoryAssets.getId': SnykAssetIdentifierDocument;
	'groups.inventoryAssets.list': SnykAssetListResponse;
	'groups.inventoryAssets.listFilterValues': SnykFilterValuesResponse;
	'groups.inventoryAssets.listFilters': SnykFilterFieldsResponse;
	'groups.inventoryAssets.listGroupingValues': SnykGroupValuesResponse;
	'groups.inventoryAssets.listGroupings': SnykGroupFieldsResponse;
	'groups.inventoryAssets.listProjects': SnykProjectRelationshipListResponse;
	'groups.inventoryAssets.listSearchResults': SnykAssetListResponse;
	'groups.inventoryAssets.listTargets': SnykTargetRelationshipListResponse;
	'groups.inventoryAssets.lookup': {
		data?: SnykPolymorphicAssetData | null;
		links?: {
			/** Link to the current document */
			self?: string | null;
		} | null;
	};
	'groups.inventoryAssets.update': {
		data?: SnykPolymorphicAssetData | null;
		jsonapi?: SnykJsonApiVersion | null;
		/** Self-referencing link */
		links?: {
			/** Link to the current resource */
			self?: string | null;
		} | null;
	};
	'groups.inventoryAssets.updateMany': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.issues.get': {
		data?: SnykIssue | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'groups.issues.list': {
		data?: Array<SnykIssue> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'groups.list': {
		data?: Array<SnykGroup> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'groups.memberships.create': {
		data?: SnykGroupMembership | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'groups.memberships.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.memberships.list': {
		data?: SnykGroupMembershipResponseData | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'groups.memberships.update': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.orgMemberships.list': {
		data?: Array<SnykGroupMembershipOrgMembership> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
		meta?: {
			/** Org memberships for this user within this group. */
			org_membership_count?: number | null;
		} | null;
	};
	'groups.orgs.list': {
		data?: Array<SnykOrg> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
		meta?: SnykListOrgsInGroupMeta | null;
	};
	'groups.policies.create': {
		data?: SnykGroupPolicyResponse | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'groups.policies.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.policies.list': {
		data?: Array<SnykGroupPolicyResponse> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'groups.policies.update': {
		data?: SnykGroupPolicyResponse | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'groups.pullRequestTemplate.create': {
		/** Create or update Pull Request Template response */
		data?: {
			attributes?: SnykPullRequestTemplateAttributes | null;
			id?: SnykPullRequsetTemplateId | null;
			type?: SnykTypes | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'groups.pullRequestTemplate.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.pullRequestTemplate.get': {
		/** Fetch a pull request template response */
		data?: {
			attributes?: SnykPullRequestTemplateAttributes | null;
			id?: SnykPullRequsetTemplateId | null;
			type?: SnykTypes | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'groups.repositoryAliases.create': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.repositoryAliases.deleteMany': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.repositoryAliases.list': SnykListRepositoryAliasesResponse;
	'groups.roles.list': Array<SnykV1Listallrolesinagroupresponse>;
	'groups.ruleExtensionAssignments.create': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.ruleExtensionAssignments.deleteMany': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.ruleExtensionAssignments.list': SnykAssignmentsResponseBody;
	'groups.sastRuleExtensions.create': SnykSastRuleExtensionResponseBody;
	'groups.sastRuleExtensions.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.sastRuleExtensions.get': SnykSastRuleExtensionResponseBody;
	'groups.sastRuleExtensions.getTest': {
		data?: SnykTestResource | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
		/** true when Snyk answered 303 See Other: the job is done and `location` points at the test results (groups.sastRuleExtensions.listTestResults). false while the job runs (poll again) or after it failed (see the job status). */
		result_ready?: boolean | null;
		/** The result URL Snyk sent in `Location` (only when `result_ready` is true). */
		location?: string | null;
	};
	'groups.sastRuleExtensions.list': SnykSastRuleExtensionsResponseBody;
	'groups.sastRuleExtensions.listTestResults': SnykSastTestResultsResponseBody;
	'groups.sastRuleExtensions.runTest': SnykSastTestResponseBody;
	'groups.sastRuleExtensions.update': SnykSastRuleExtensionResponseBody;
	'groups.secretsRuleExtensions.create': SnykSecretsRuleExtensionResponseBody;
	'groups.secretsRuleExtensions.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.secretsRuleExtensions.get': SnykSecretsRuleExtensionResponseBody;
	'groups.secretsRuleExtensions.list': SnykSecretsRuleExtensionsResponseBody;
	'groups.secretsRuleExtensions.update': SnykSecretsRuleExtensionResponseBody;
	'groups.serviceAccounts.create': {
		data?: SnykServiceAccount | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'groups.serviceAccounts.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.serviceAccounts.get': {
		data?: {
			attributes?: {
				/** The expiry date of the access token. Only provided when auth_type is access_token. */
				access_token_expires_at?: string | null;
				/** The time, in seconds, that an oauth access token will be valid for. Defaults to 1hr if unset. Only provided when auth_type is oauth_client_secret or oauth_private_key_jwt. */
				access_token_ttl_seconds?: number | null;
				/** The authentication strategy for the service account: * api_key - Regular Snyk API Key. * oauth_client_secret - OAuth2 client_credentials grant, which returns a client secret that can be used to retrieve an oauth access token. * oauth_private_key_jwt - OAuth2 client_credentials grant, using… */
				auth_type?: string | null;
				/** The service account's attached client-id. Used to request an access-token. Only provided when auth_type is oauth_client_secret or oauth_private_key_jwt. */
				client_id?: string | null;
				/** The time at which the service account was created. */
				created_at?: string | null;
				/** A JWKs URL used to verify signed JWT requests against. Must be https. Only provided when auth_type is oauth_private_key_jwt. */
				jwks_url?: string | null;
				/** The level of access for the service account: * Group - the service account was created at the Group level. * Org - the service account was created at the Org level. */
				level?: string | null;
				/** A human-friendly name of the service account. */
				name?: string | null;
				/** The ID of the role which the Service Account is associated with. */
				role_id?: string | null;
			} | null;
			id?: string | null;
			links?: {
				first?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				last?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				next?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				prev?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				related?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				self?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
			} | null;
			type?: string | null;
		} | null;
		jsonapi?: {
			/** Version of the JSON API specification this server supports. */
			version?: string | null;
		} | null;
		links?: {
			first?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			last?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			next?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			prev?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			related?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			self?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
		} | null;
	};
	'groups.serviceAccounts.list': {
		data?: Array<{
			attributes?: {
				/** The expiry date of the access token. Only provided when auth_type is access_token. */
				access_token_expires_at?: string | null;
				/** The time, in seconds, that an oauth access token will be valid for. Defaults to 1hr if unset. Only provided when auth_type is oauth_client_secret or oauth_private_key_jwt. */
				access_token_ttl_seconds?: number | null;
				/** The authentication strategy for the service account: * api_key - Regular Snyk API Key. * oauth_client_secret - OAuth2 client_credentials grant, which returns a client secret that can be used to retrieve an oauth access token. * oauth_private_key_jwt - OAuth2 client_credentials grant, using… */
				auth_type?: string | null;
				/** The service account's attached client-id. Used to request an access-token. Only provided when auth_type is oauth_client_secret or oauth_private_key_jwt. */
				client_id?: string | null;
				/** The time at which the service account was created. */
				created_at?: string | null;
				/** A JWKs URL used to verify signed JWT requests against. Must be https. Only provided when auth_type is oauth_private_key_jwt. */
				jwks_url?: string | null;
				/** The level of access for the service account: * Group - the service account was created at the Group level. * Org - the service account was created at the Org level. */
				level?: string | null;
				/** A human-friendly name of the service account. */
				name?: string | null;
				/** The ID of the role which the Service Account is associated with. */
				role_id?: string | null;
			} | null;
			id?: string | null;
			links?: {
				first?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				last?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				next?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				prev?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				related?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				self?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
			} | null;
			type?: string | null;
		}> | null;
		jsonapi?: {
			/** Version of the JSON API specification this server supports. */
			version?: string | null;
		} | null;
		links?: {
			first?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			last?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			next?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			prev?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			related?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			self?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
		} | null;
		meta?: {
			access_tokens?: {
				max_active_tokens?: number | null;
				max_expiry_days?: number | null;
			} | null;
		} | null;
	};
	'groups.serviceAccounts.manageSecret': {
		data?: SnykServiceAccount | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'groups.serviceAccounts.update': {
		data?: {
			attributes?: {
				/** The expiry date of the access token. Only provided when auth_type is access_token. */
				access_token_expires_at?: string | null;
				/** The time, in seconds, that an oauth access token will be valid for. Defaults to 1hr if unset. Only provided when auth_type is oauth_client_secret or oauth_private_key_jwt. */
				access_token_ttl_seconds?: number | null;
				/** The authentication strategy for the service account: * api_key - Regular Snyk API Key. * oauth_client_secret - OAuth2 client_credentials grant, which returns a client secret that can be used to retrieve an oauth access token. * oauth_private_key_jwt - OAuth2 client_credentials grant, using… */
				auth_type?: string | null;
				/** The service account's attached client-id. Used to request an access-token. Only provided when auth_type is oauth_client_secret or oauth_private_key_jwt. */
				client_id?: string | null;
				/** The time at which the service account was created. */
				created_at?: string | null;
				/** A JWKs URL used to verify signed JWT requests against. Must be https. Only provided when auth_type is oauth_private_key_jwt. */
				jwks_url?: string | null;
				/** The level of access for the service account: * Group - the service account was created at the Group level. * Org - the service account was created at the Org level. */
				level?: string | null;
				/** A human-friendly name of the service account. */
				name?: string | null;
				/** The ID of the role which the Service Account is associated with. */
				role_id?: string | null;
			} | null;
			id?: string | null;
			links?: {
				first?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				last?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				next?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				prev?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				related?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				self?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
			} | null;
			type?: string | null;
		} | null;
		jsonapi?: {
			/** Version of the JSON API specification this server supports. */
			version?: string | null;
		} | null;
		links?: {
			first?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			last?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			next?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			prev?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			related?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			self?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
		} | null;
	};
	'groups.settings.get': SnykV1Groupsettings;
	'groups.settings.update': SnykV1Groupsettings & SnykJsonValue;
	'groups.ssoConnections.deleteUser': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'groups.ssoConnections.list': {
		data?: Array<SnykSSOConnection> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'groups.ssoConnections.listUsers': {
		data?: Array<SnykUser> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'groups.tags.delete': SnykV1Deletetagbody & SnykJsonValue;
	'groups.tags.list': SnykV1Listalltagsinagroupresponse &
		SnykJsonValue & {
			/** Page numbers from the Link header Snyk sends: `next` and `prev` around this page, `first` and `last`. No `next` means this is the last page. */
			paging?: {
				first?: number | null;
				prev?: number | null;
				next?: number | null;
				last?: number | null;
			} | null;
		};
	'groups.users.update': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'ignores.create': SnykV1Ignore;
	'ignores.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'ignores.get': SnykV1Ignore;
	'ignores.list': SnykV1Allignores;
	'ignores.replace': Array<SnykV1Ignore>;
	'integrations.clone': SnykV1Cloneanintegrationwithsettingsandcredentialsresponse;
	'integrations.create': SnykV1Addnewintegrationresponse;
	'integrations.deleteCredentials': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'integrations.getByType': SnykV1Getexistingintegrationbytyperesponse;
	'integrations.getImportJob': SnykV1Getimportjobdetailsresponse;
	'integrations.getSettings': SnykV1Integrationsettings;
	'integrations.importTargets': {
		/** The import job URL Snyk sent in `Location` (missing only if Snyk sent none). */
		location?: string | null;
		/** The import job id from that URL: pass it to integrations.getImportJob. */
		job_id?: string | null;
	};
	'integrations.list': {
		github?: string | null;
		gitlab?: string | null;
		'bitbucket-cloud'?: string | null;
	};
	'integrations.provisionBrokerToken': SnykV1Provisionnewbrokertokenresponse;
	'integrations.switchBrokerToken': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'integrations.update': SnykV1Updateexistingintegrationresponse &
		SnykJsonValue;
	'integrations.updateSettings': SnykV1Integrationsettings;
	'inventoryAssets.createSearch': {
		/** The search results URL Snyk sent in `Location`. */
		location?: string | null;
		/** The search id from that URL: pass it to listSearchResults in the same scope. */
		search_id?: string | null;
	};
	'inventoryAssets.get': {
		data?: SnykPolymorphicAssetData | null;
		links?: {
			self?: string | null;
		} | null;
	};
	'inventoryAssets.getId': SnykAssetIdentifierDocument;
	'inventoryAssets.list': SnykAssetListResponse;
	'inventoryAssets.listFilterValues': SnykFilterValuesResponse;
	'inventoryAssets.listFilters': SnykFilterFieldsResponse;
	'inventoryAssets.listGroupingValues': SnykGroupValuesResponse;
	'inventoryAssets.listGroupings': SnykGroupFieldsResponse;
	'inventoryAssets.listProjects': SnykProjectRelationshipListResponse;
	'inventoryAssets.listSearchResults': SnykAssetListResponse;
	'inventoryAssets.listTargets': SnykTargetRelationshipListResponse;
	'inventoryAssets.lookup': {
		data?: SnykPolymorphicAssetData | null;
		links?: {
			/** Link to the current document */
			self?: string | null;
		} | null;
	};
	'inventoryAssets.update': {
		data?: SnykPolymorphicAssetData | null;
		jsonapi?: SnykJsonApiVersion | null;
		/** Self-referencing link */
		links?: {
			/** Link to the current resource */
			self?: string | null;
		} | null;
	};
	'inventoryAssets.updateMany': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'invites.create': {
		data?: SnykOrgInvitation20240621 | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'invites.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'invites.list': {
		data?: Array<SnykOrgInvitation> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'issues.get': {
		data?: SnykIssue | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'issues.list': {
		data?: Array<SnykIssue> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'licenses.list': SnykV1Licenses & SnykJsonValue;
	'memberships.create': {
		data?: SnykOrgMembership | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'memberships.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'memberships.list': {
		data?: SnykOrgMembershipResponseData | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'memberships.update': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'openapi.get': Record<string, SnykJsonValue>;
	'openapi.listVersions': Array<string>;
	'orgs.create': SnykV1Createaneworganizationresponse & SnykJsonValue;
	'orgs.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'orgs.get': {
		data?: SnykOrg20230529 | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'orgs.getNotificationSettings': SnykV1Notificationsettingsresponse &
		SnykJsonValue;
	'orgs.getSettings': SnykV1Orgsettingsresponse & SnykJsonValue;
	'orgs.list': {
		data?: Array<SnykOrgWithRelationships> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'orgs.update':
		| {
				/** org resource object */
				data?: {
					attributes?: SnykOrgAttributes | null;
					id?: string | null;
					relationships?: SnykOrgRelationships | null;
					type?: string | null;
				} | null;
				jsonapi?: SnykJsonApi | null;
				links?: SnykSelfLink | null;
		  }
		| {
				/** Snyk accepted the call; it answered with no body. */ success: true;
		  };
	'orgs.updateNotificationSettings': SnykV1Notificationsettingsresponse &
		SnykJsonValue;
	'orgs.updateSettings': SnykV1Orgsettingsresponse & SnykJsonValue;
	'packageTests.runComposerFile': SnykV1Testcomposerjsoncomposerlockfileresponse &
		SnykJsonValue;
	'packageTests.runGolangdepFile': SnykV1TestGopkgtomlGopkglockFileresponse &
		SnykJsonValue;
	'packageTests.runGovendorFile': SnykV1TestvendorjsonFileresponse &
		SnykJsonValue;
	'packageTests.runGradle': SnykV1Testforissuesinapublicpackagebygroupnameandversionresponse &
		SnykJsonValue;
	'packageTests.runGradleFile': SnykV1Testgradlefileresponse & SnykJsonValue;
	'packageTests.runMaven': SnykV1Testforissuesinapublicpackagebygroupidartifactidandversionresponse &
		SnykJsonValue;
	'packageTests.runMavenFile': SnykV1Testmavenfileresponse;
	'packageTests.runNpm': SnykV1Testforissuesinapublicpackagebynameandversionresponse &
		SnykJsonValue;
	'packageTests.runNpmFile': SnykV1TestpackagejsonpackagelockjsonFileresponse;
	'packageTests.runPip': SnykV1PipTestforissuesinapublicpackagebynameandversionresponse &
		SnykJsonValue;
	'packageTests.runPipFile': SnykV1Testrequirementstxtfileresponse &
		SnykJsonValue;
	'packageTests.runRubygems': SnykV1Testforissuesinapublicgembynameandversionresponse &
		SnykJsonValue;
	'packageTests.runRubygemsFile': SnykV1Testgemfilelockfileresponse &
		SnykJsonValue;
	'packageTests.runSbt': SnykV1SbtTestforissuesinapublicpackagebygroupidartifactidandversionresponse &
		SnykJsonValue;
	'packageTests.runSbtFile': SnykV1Testsbtfileresponse;
	'packageTests.runYarnFile': SnykV1TestpackagejsonyarnlockFileresponse;
	'packages.listIssues': SnykIssuesResponse;
	'packages.listIssuesForMany': SnykIssuesWithPurlsResponse;
	'policies.create': {
		data?: SnykPolicyResponse | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'policies.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'policies.get': {
		data?: SnykPolicyResponse | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'policies.list': {
		data?: Array<SnykPolicyResponse> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'policies.listEvents': {
		data?: Array<SnykPolicyEventResponse> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'policies.update': {
		data?: SnykPolicyResponse | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'projects.activate': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'projects.addTag': SnykV1Addatagtoaprojectresponse;
	'projects.applyAttributes': SnykV1Applyingattributesresponse;
	'projects.createJiraIssue': SnykV1Jiraissue;
	'projects.deactivate': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'projects.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'projects.deleteMany': {
		jsonapi?: SnykJsonApi | null;
		meta?: {
			/** The projects that were deleted. */
			deleted?: Array<SnykBulkDeletedProject> | null;
			/** The projects that were not deleted, and why. */
			failed?: Array<SnykBulkFailedProject> | null;
		} | null;
	};
	'projects.deleteSettings': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': {
		data?: {
			attributes?: SnykProjectAttributes | null;
			/** The Resource ID. */
			id?: string | null;
			meta?: {
				/** The date that the project was last uploaded and monitored using cli. */
				cli_monitored_at?: string | null;
				latest_dependency_total?: SnykLatestDependencyTotal | null;
				latest_issue_counts?: SnykLatestIssueCounts | null;
			} | null;
			relationships?: SnykProjectRelationships | null;
			/** The Resource type. */
			type?: string | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'projects.getDepGraph': SnykV1Projectdependencygraph;
	'projects.getSbom': SnykSbomDocument;
	'projects.getSettings': SnykV1Projectsettings;
	'projects.list': {
		data?: Array<{
			attributes?: SnykProjectAttributes | null;
			/** Resource ID. */
			id?: string | null;
			meta?: {
				/** The date that the project was last uploaded and monitored using cli. */
				cli_monitored_at?: string | null;
				latest_dependency_total?: SnykLatestDependencyTotal | null;
				latest_issue_counts?: SnykLatestIssueCounts | null;
			} | null;
			relationships?: SnykProjectRelationships | null;
			/** The Resource type. */
			type?: string | null;
		}> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
		meta?: {
			count?: number | null;
		} | null;
	};
	'projects.listAggregatedIssues': SnykV1Aggregatedprojectissues;
	'projects.listIssuePaths': SnykV1Issuepaths;
	'projects.listJiraIssues': SnykV1Alljiraissues;
	'projects.listSnapshotAggregatedIssues': SnykV1Aggregatedprojectissues;
	'projects.listSnapshotIssuePaths': SnykV1Issuepaths;
	'projects.listSnapshots': SnykV1Projectsnapshots;
	'projects.move': SnykV1Moveprojecttoadifferentorganizationresponse;
	'projects.removeTag': SnykV1Removeatagfromaprojectresponse;
	'projects.update': {
		data?: {
			attributes?: SnykProjectAttributes | null;
			/** The Resource ID. */
			id?: string | null;
			links?: SnykLinks | null;
			meta?: {
				/** The date that the project was last uploaded and monitored using cli. */
				cli_monitored_at?: string | null;
			} | null;
			relationships?: SnykProjectRelationships | null;
			/** The Resource type. */
			type?: string | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'projects.updateSettings': SnykV1Projectsettings;
	'provisions.create': {
		/** The email of the user. */
		email?: string | null;
		/** Name of the role granted for this user. */
		role?: string | null;
		/** ID of the role to granted for this user. */
		rolePublicId?: string | null;
		/** Timestamp of when this provision record was created. */
		created?: string | null;
	};
	'provisions.delete': {
		/** Deletion succeeded. */
		ok?: boolean | null;
	};
	'provisions.list': Array<SnykV1Listpendinguserprovisionsresponse>;
	'reporting.countIssues': SnykV1IssueCounts & SnykJsonValue;
	'reporting.countLatestIssues': SnykV1IssueCounts & SnykJsonValue;
	'reporting.countLatestProjects': SnykV1ProjectCounts & SnykJsonValue;
	'reporting.countProjects': SnykV1ProjectCounts & SnykJsonValue;
	'reporting.countTests': SnykV1TestCounts & SnykJsonValue;
	'reporting.listIssues': SnykV1Issues;
	'reporting.listLatestIssues': SnykV1Issues;
	'repositoryAliases.create': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'repositoryAliases.deleteMany': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'repositoryAliases.list': SnykListRepositoryAliasesResponse;
	'sbomTests.create': {
		/** SBOM test resource object */
		data?: {
			id?: string | null;
			type?: SnykTypes | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'sbomTests.get': {
		/** SBOM test resource object */
		data?: {
			attributes?: {
				status?: string | null;
			} | null;
			id?: string | null;
			type?: SnykTypes | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'sbomTests.listResults': Record<string, SnykJsonValue>;
	'self.appInstalls.list': {
		data?: Array<SnykAppInstallData> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'self.appInstalls.revoke': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'self.appSessions.list': {
		data?: Array<SnykSessionData> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'self.appSessions.revoke': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'self.apps.list': {
		data?: Array<SnykPublicApp> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'self.apps.revoke': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'self.get': {
		data?: SnykPrincipal20240422 | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'self.getOrgNotificationSettings': SnykV1Notificationsettingsresponse &
		SnykJsonValue;
	'self.getProjectNotificationSettings': SnykV1Notificationsettingsresponse &
		SnykJsonValue;
	'self.listAccessRequests': {
		data?: Array<SnykAccessRequest> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'self.personalAccessTokens.list': {
		data?: Array<{
			attributes?: {
				created_at?: SnykPersonalAccessTokenCreatedAt | null;
				expires_at?: SnykPersonalAccessTokenExpiresAt | null;
				label?: SnykPersonalAccessTokenLabel | null;
				tenant_id?: SnykPatTenantId | null;
			} | null;
			id?: SnykPersonalAccessTokenId | null;
			type?: SnykPersonalAccessTokenType | null;
		}> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
		meta?: {
			max_active_tokens?: number | null;
			max_expiry_days?: number | null;
		} | null;
	};
	'self.personalAccessTokens.revoke': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'self.updateOrgNotificationSettings': SnykV1Notificationsettingsresponse &
		SnykJsonValue;
	'self.updateProjectNotificationSettings': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'serviceAccounts.create': {
		data?: SnykServiceAccount | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'serviceAccounts.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'serviceAccounts.get': {
		data?: {
			attributes?: {
				/** The expiry date of the access token. Only provided when auth_type is access_token. */
				access_token_expires_at?: string | null;
				/** The time, in seconds, that an oauth access token will be valid for. Defaults to 1hr if unset. Only provided when auth_type is oauth_client_secret or oauth_private_key_jwt. */
				access_token_ttl_seconds?: number | null;
				/** The authentication strategy for the service account: * api_key - Regular Snyk API Key. * oauth_client_secret - OAuth2 client_credentials grant, which returns a client secret that can be used to retrieve an oauth access token. * oauth_private_key_jwt - OAuth2 client_credentials grant, using… */
				auth_type?: string | null;
				/** The service account's attached client-id. Used to request an access-token. Only provided when auth_type is oauth_client_secret or oauth_private_key_jwt. */
				client_id?: string | null;
				/** The time at which the service account was created. */
				created_at?: string | null;
				/** A JWKs URL used to verify signed JWT requests against. Must be https. Only provided when auth_type is oauth_private_key_jwt. */
				jwks_url?: string | null;
				/** The level of access for the service account: * Group - the service account was created at the Group level. * Org - the service account was created at the Org level. */
				level?: string | null;
				/** A human-friendly name of the service account. */
				name?: string | null;
				/** The ID of the role which the Service Account is associated with. */
				role_id?: string | null;
			} | null;
			id?: string | null;
			links?: {
				first?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				last?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				next?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				prev?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				related?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				self?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
			} | null;
			type?: string | null;
		} | null;
		jsonapi?: {
			/** Version of the JSON API specification this server supports. */
			version?: string | null;
		} | null;
		links?: {
			first?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			last?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			next?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			prev?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			related?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			self?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
		} | null;
	};
	'serviceAccounts.list': {
		data?: Array<{
			attributes?: {
				/** The expiry date of the access token. Only provided when auth_type is access_token. */
				access_token_expires_at?: string | null;
				/** The time, in seconds, that an oauth access token will be valid for. Defaults to 1hr if unset. Only provided when auth_type is oauth_client_secret or oauth_private_key_jwt. */
				access_token_ttl_seconds?: number | null;
				/** The authentication strategy for the service account: * api_key - Regular Snyk API Key. * oauth_client_secret - OAuth2 client_credentials grant, which returns a client secret that can be used to retrieve an oauth access token. * oauth_private_key_jwt - OAuth2 client_credentials grant, using… */
				auth_type?: string | null;
				/** The service account's attached client-id. Used to request an access-token. Only provided when auth_type is oauth_client_secret or oauth_private_key_jwt. */
				client_id?: string | null;
				/** The time at which the service account was created. */
				created_at?: string | null;
				/** A JWKs URL used to verify signed JWT requests against. Must be https. Only provided when auth_type is oauth_private_key_jwt. */
				jwks_url?: string | null;
				/** The level of access for the service account: * Group - the service account was created at the Group level. * Org - the service account was created at the Org level. */
				level?: string | null;
				/** A human-friendly name of the service account. */
				name?: string | null;
				/** The ID of the role which the Service Account is associated with. */
				role_id?: string | null;
			} | null;
			id?: string | null;
			links?: {
				first?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				last?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				next?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				prev?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				related?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				self?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
			} | null;
			type?: string | null;
		}> | null;
		jsonapi?: {
			/** Version of the JSON API specification this server supports. */
			version?: string | null;
		} | null;
		links?: {
			first?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			last?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			next?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			prev?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			related?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			self?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
		} | null;
	};
	'serviceAccounts.manageSecret': {
		data?: SnykServiceAccount | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'serviceAccounts.update': {
		data?: {
			attributes?: {
				/** The expiry date of the access token. Only provided when auth_type is access_token. */
				access_token_expires_at?: string | null;
				/** The time, in seconds, that an oauth access token will be valid for. Defaults to 1hr if unset. Only provided when auth_type is oauth_client_secret or oauth_private_key_jwt. */
				access_token_ttl_seconds?: number | null;
				/** The authentication strategy for the service account: * api_key - Regular Snyk API Key. * oauth_client_secret - OAuth2 client_credentials grant, which returns a client secret that can be used to retrieve an oauth access token. * oauth_private_key_jwt - OAuth2 client_credentials grant, using… */
				auth_type?: string | null;
				/** The service account's attached client-id. Used to request an access-token. Only provided when auth_type is oauth_client_secret or oauth_private_key_jwt. */
				client_id?: string | null;
				/** The time at which the service account was created. */
				created_at?: string | null;
				/** A JWKs URL used to verify signed JWT requests against. Must be https. Only provided when auth_type is oauth_private_key_jwt. */
				jwks_url?: string | null;
				/** The level of access for the service account: * Group - the service account was created at the Group level. * Org - the service account was created at the Org level. */
				level?: string | null;
				/** A human-friendly name of the service account. */
				name?: string | null;
				/** The ID of the role which the Service Account is associated with. */
				role_id?: string | null;
			} | null;
			id?: string | null;
			links?: {
				first?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				last?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				next?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				prev?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				related?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
				self?:
					| (
							| string
							| {
									/** A string containing the link’s URL. */
									href?: string | null;
									/** Free-form object that may contain non-standard information. */
									meta?: Record<string, SnykJsonValue> | null;
							  }
					  )
					| null;
			} | null;
			type?: string | null;
		} | null;
		jsonapi?: {
			/** Version of the JSON API specification this server supports. */
			version?: string | null;
		} | null;
		links?: {
			first?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			last?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			next?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			prev?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			related?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			self?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
		} | null;
	};
	'settings.broker.create': {
		/** enable result */
		data?: {
			status?: string | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: Record<string, SnykJsonValue> | null;
	};
	'settings.broker.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'settings.broker.get': {
		/** opensource broker setting */
		data?: {
			/** Whether the opensource broker setting is enabled */
			enabled?: boolean | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'settings.ecosystemBroker.get': {
		data?: SnykBrokerSettings | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'settings.ecosystemBroker.update': {
		data?: SnykBrokerSettings | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'settings.iac.get': {
		data?: SnykOrgIacSettingsResponse | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'settings.iac.update': {
		data?: SnykOrgIacSettingsResponse | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'settings.openSource.get': {
		/** The Open Source settings for an Org. */
		data?: {
			attributes?: {
				/** The reachability setting for Org. */
				reachability?: {
					/** When enabled projects in this Org will be scanned for reachable vulnerabilities. */
					enabled?: boolean | null;
				} | null;
			} | null;
			/** ID */
			id?: string | null;
			/** Content type */
			type?: string | null;
		} | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'settings.openSourceLanguages.list': {
		data?: SnykLanguagesSettingsResponse | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'settings.openSourceLanguages.update': {
		data?: SnykLanguagesSettingsResponse | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'settings.privateRegistries.get': {
		data?: SnykPrivateRegistrySettings | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'settings.privateRegistries.update': {
		data?: SnykPrivateRegistrySettings | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'settings.sast.get': {
		data?: SnykSastEnablement | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'settings.sast.update': {
		data?: SnykSastEnablement | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'settings.secrets.get': {
		data?: SnykSecretsEnablement | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'settings.secrets.update': {
		data?: SnykSecretsEnablement | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'slack.createDefaultSettings': {
		data?: SnykSlackDefaultSettingsData | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'slack.createProjectSettings': {
		data?: SnykProjectSettingsData | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'slack.deleteDefaultSettings': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'slack.deleteProjectSettings': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'slack.getChannel': {
		data?: SnykSlackChannel | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'slack.getDefaultSettings': {
		data?: SnykSlackDefaultSettingsData | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'slack.listChannels': {
		data?: Array<SnykSlackChannel> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'slack.listProjectSettings': SnykGetProjectSettingsCollection;
	'slack.updateProjectSettings': {
		data?: SnykProjectSettingsData | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'targets.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'targets.get': {
		data?: SnykPublicTarget | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'targets.list': {
		data?: Array<SnykPublicTarget> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
		meta?: {
			count?: number | null;
		} | null;
	};
	'tenants.appInstalls.create': {
		data?: SnykAppInstallWithClient | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'tenants.appInstalls.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'tenants.appInstalls.list': {
		data?: Array<SnykAppInstallData> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'tenants.appInstalls.manageSecret': {
		data?: SnykAppInstallDataWithSecret | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'tenants.brokerConnections.create': {
		data?: {
			attributes?:
				| ({
						/** Associated Deployment ID */
						deployment_id?: string | null;
						/** Broker identifier */
						identifier?: string | null;
						/** Associated name */
						name?: string | null;
						secrets?: {
							primary?: {
								expires_at?: string | null;
							} | null;
							secondary?: {
								expires_at?: string | null;
							} | null;
						} | null;
				  } & {
						configuration?: {
							required?: Record<string, string> | null;
							type?: string | null;
							validations?: Array<Record<string, SnykJsonValue>> | null;
						} | null;
				  })
				| null;
			id?: string | null;
			relationships?: Array<{
				attributes?: {
					context?: Record<string, string> | null;
				} | null;
				id?: string | null;
				relationships?:
					| ({
							broker_connections?: Array<{
								data?: {
									/** Associated item id */
									id?: string | null;
									/** Associated item type */
									type?: string | null;
								} | null;
							}> | null;
							jsonapi?: {
								/** Version of the JSON API specification this server supports. */
								version?: string | null;
							} | null;
							links?: {
								first?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								last?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								next?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								prev?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								self?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
							} | null;
					  } & {
							applied_integrations?: Array<{
								data?: {
									/** Associated item id */
									id?: string | null;
									/** Associated org id */
									org_id?: string | null;
									/** Associated item type */
									type?: string | null;
								} | null;
							}> | null;
							jsonapi?: {
								/** Version of the JSON API specification this server supports. */
								version?: string | null;
							} | null;
							links?: {
								first?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								last?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								next?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								prev?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								self?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
							} | null;
					  })
					| null;
				type?: string | null;
			}> | null;
			type?: string | null;
		} | null;
		jsonapi?: {
			/** Version of the JSON API specification this server supports. */
			version?: string | null;
		} | null;
		links?: {
			first?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			last?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			next?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			prev?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			self?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
		} | null;
	};
	'tenants.brokerConnections.createIntegration': SnykGetBrokerConnectionIntegrationResponse;
	'tenants.brokerConnections.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'tenants.brokerConnections.deleteAll': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'tenants.brokerConnections.deleteIntegration': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'tenants.brokerConnections.get': {
		data?: {
			attributes?:
				| ({
						/** Associated Deployment ID */
						deployment_id?: string | null;
						/** Broker identifier */
						identifier?: string | null;
						/** Associated name */
						name?: string | null;
						secrets?: {
							primary?: {
								expires_at?: string | null;
							} | null;
							secondary?: {
								expires_at?: string | null;
							} | null;
						} | null;
				  } & {
						configuration?: {
							required?: Record<string, string> | null;
							type?: string | null;
							validations?: Array<Record<string, SnykJsonValue>> | null;
						} | null;
				  })
				| null;
			id?: string | null;
			relationships?: Array<{
				attributes?: {
					context?: Record<string, string> | null;
				} | null;
				id?: string | null;
				relationships?:
					| ({
							broker_connections?: Array<{
								data?: {
									/** Associated item id */
									id?: string | null;
									/** Associated item type */
									type?: string | null;
								} | null;
							}> | null;
							jsonapi?: {
								/** Version of the JSON API specification this server supports. */
								version?: string | null;
							} | null;
							links?: {
								first?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								last?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								next?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								prev?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								self?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
							} | null;
					  } & {
							applied_integrations?: Array<{
								data?: {
									/** Associated item id */
									id?: string | null;
									/** Associated org id */
									org_id?: string | null;
									/** Associated item type */
									type?: string | null;
								} | null;
							}> | null;
							jsonapi?: {
								/** Version of the JSON API specification this server supports. */
								version?: string | null;
							} | null;
							links?: {
								first?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								last?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								next?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								prev?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								self?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
							} | null;
					  })
					| null;
				type?: string | null;
			}> | null;
			type?: string | null;
		} | null;
		jsonapi?: {
			/** Version of the JSON API specification this server supports. */
			version?: string | null;
		} | null;
		links?: {
			first?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			last?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			next?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			prev?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			self?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
		} | null;
	};
	'tenants.brokerConnections.list': {
		data?: Array<{
			attributes?:
				| ({
						/** Associated Deployment ID */
						deployment_id?: string | null;
						/** Broker identifier */
						identifier?: string | null;
						/** Associated name */
						name?: string | null;
						secrets?: {
							primary?: {
								expires_at?: string | null;
							} | null;
							secondary?: {
								expires_at?: string | null;
							} | null;
						} | null;
				  } & {
						configuration?: {
							required?: Record<string, string> | null;
							type?: string | null;
							validations?: Array<Record<string, SnykJsonValue>> | null;
						} | null;
				  })
				| null;
			id?: string | null;
			relationships?: Array<{
				attributes?: {
					context?: Record<string, string> | null;
				} | null;
				id?: string | null;
				relationships?:
					| ({
							broker_connections?: Array<{
								data?: {
									/** Associated item id */
									id?: string | null;
									/** Associated item type */
									type?: string | null;
								} | null;
							}> | null;
							jsonapi?: {
								/** Version of the JSON API specification this server supports. */
								version?: string | null;
							} | null;
							links?: {
								first?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								last?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								next?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								prev?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								self?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
							} | null;
					  } & {
							applied_integrations?: Array<{
								data?: {
									/** Associated item id */
									id?: string | null;
									/** Associated org id */
									org_id?: string | null;
									/** Associated item type */
									type?: string | null;
								} | null;
							}> | null;
							jsonapi?: {
								/** Version of the JSON API specification this server supports. */
								version?: string | null;
							} | null;
							links?: {
								first?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								last?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								next?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								prev?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								self?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
							} | null;
					  })
					| null;
				type?: string | null;
			}> | null;
			type?: string | null;
		}> | null;
		jsonapi?: {
			/** Version of the JSON API specification this server supports. */
			version?: string | null;
		} | null;
		links?: {
			first?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			last?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			next?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			prev?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			self?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
		} | null;
	};
	'tenants.brokerConnections.listIntegrations': SnykGetBrokerConnectionIntegrationsResponse;
	'tenants.brokerConnections.listMigrationOrgs': SnykGetBrokerOrganizationsForBulkMigrationResponse;
	'tenants.brokerConnections.migrate': SnykBulkMigrationCreateResponse;
	'tenants.brokerConnections.update': {
		data?: {
			attributes?:
				| ({
						/** Associated Deployment ID */
						deployment_id?: string | null;
						/** Broker identifier */
						identifier?: string | null;
						/** Associated name */
						name?: string | null;
						secrets?: {
							primary?: {
								expires_at?: string | null;
							} | null;
							secondary?: {
								expires_at?: string | null;
							} | null;
						} | null;
				  } & {
						configuration?: {
							required?: Record<string, string> | null;
							type?: string | null;
							validations?: Array<Record<string, SnykJsonValue>> | null;
						} | null;
				  })
				| null;
			id?: string | null;
			relationships?: Array<{
				attributes?: {
					context?: Record<string, string> | null;
				} | null;
				id?: string | null;
				relationships?:
					| ({
							broker_connections?: Array<{
								data?: {
									/** Associated item id */
									id?: string | null;
									/** Associated item type */
									type?: string | null;
								} | null;
							}> | null;
							jsonapi?: {
								/** Version of the JSON API specification this server supports. */
								version?: string | null;
							} | null;
							links?: {
								first?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								last?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								next?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								prev?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								self?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
							} | null;
					  } & {
							applied_integrations?: Array<{
								data?: {
									/** Associated item id */
									id?: string | null;
									/** Associated org id */
									org_id?: string | null;
									/** Associated item type */
									type?: string | null;
								} | null;
							}> | null;
							jsonapi?: {
								/** Version of the JSON API specification this server supports. */
								version?: string | null;
							} | null;
							links?: {
								first?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								last?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								next?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								prev?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
								self?:
									| (
											| string
											| {
													/** A string containing the link’s URL. */
													href?: string | null;
													/** Free-form object that may contain non-standard information. */
													meta?: Record<string, SnykJsonValue> | null;
											  }
									  )
									| null;
							} | null;
					  })
					| null;
				type?: string | null;
			}> | null;
			type?: string | null;
		} | null;
		jsonapi?: {
			/** Version of the JSON API specification this server supports. */
			version?: string | null;
		} | null;
		links?: {
			first?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			last?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			next?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			prev?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
			self?:
				| (
						| string
						| {
								/** A string containing the link’s URL. */
								href?: string | null;
								/** Free-form object that may contain non-standard information. */
								meta?: Record<string, SnykJsonValue> | null;
						  }
				  )
				| null;
		} | null;
	};
	'tenants.brokerContexts.create': SnykGetBrokerContextResponse;
	'tenants.brokerContexts.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'tenants.brokerContexts.deleteIntegration': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'tenants.brokerContexts.get': SnykGetBrokerContextResponse;
	'tenants.brokerContexts.list': SnykListBrokerContextsResponse;
	'tenants.brokerContexts.listForConnection': SnykListBrokerContextsResponse;
	'tenants.brokerContexts.update': SnykGetBrokerContextResponse;
	'tenants.brokerContexts.updateIntegration': SnykUpdateBrokerConnectionIntegrationWithContextResponse;
	'tenants.brokerCredentials.create': SnykListDeploymentCredentialsResponse;
	'tenants.brokerCredentials.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'tenants.brokerCredentials.get': SnykGetDeploymentCredentialResponse;
	'tenants.brokerCredentials.list': SnykListDeploymentCredentialsResponse;
	'tenants.brokerCredentials.update': SnykGetDeploymentCredentialResponse;
	'tenants.brokerDeployments.create': SnykGetBrokerDeploymentResponse;
	'tenants.brokerDeployments.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'tenants.brokerDeployments.list': SnykListBrokerDeploymentsResponse;
	'tenants.brokerDeployments.listForInstall': SnykListBrokerDeploymentsResponse;
	'tenants.brokerDeployments.update': SnykGetBrokerDeploymentResponse;
	'tenants.get': {
		data?: SnykTenantResponseData | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'tenants.inventoryAssets.createSearch': {
		/** The search results URL Snyk sent in `Location`. */
		location?: string | null;
		/** The search id from that URL: pass it to listSearchResults in the same scope. */
		search_id?: string | null;
	};
	'tenants.inventoryAssets.get': {
		data?: SnykPolymorphicAssetData | null;
		links?: {
			/** Link to the current document */
			self?: string | null;
		} | null;
	};
	'tenants.inventoryAssets.getId': SnykAssetIdentifierDocument;
	'tenants.inventoryAssets.list': SnykAssetListResponse;
	'tenants.inventoryAssets.listFilterValues': SnykFilterValuesResponse;
	'tenants.inventoryAssets.listFilters': SnykFilterFieldsResponse;
	'tenants.inventoryAssets.listGroupingValues': SnykGroupValuesResponse;
	'tenants.inventoryAssets.listGroupings': SnykGroupFieldsResponse;
	'tenants.inventoryAssets.listProjects': SnykProjectRelationshipListResponse;
	'tenants.inventoryAssets.listSearchResults': SnykAssetListResponse;
	'tenants.inventoryAssets.listTargets': SnykTargetRelationshipListResponse;
	'tenants.inventoryAssets.lookup': {
		data?: SnykPolymorphicAssetData | null;
		links?: {
			/** Link to the current document */
			self?: string | null;
		} | null;
	};
	'tenants.inventoryAssets.update': {
		data?: SnykPolymorphicAssetData | null;
		jsonapi?: SnykJsonApiVersion | null;
		/** Self-referencing link */
		links?: {
			/** Link to the current resource */
			self?: string | null;
		} | null;
	};
	'tenants.inventoryAssets.updateMany': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'tenants.list': {
		data?: Array<SnykTenantResponseData> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
	};
	'tenants.memberships.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'tenants.memberships.list': {
		data?: SnykListTenantMembershipResponseData | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykLinks | null;
	};
	'tenants.memberships.update': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'tenants.riskModels.get': SnykGetModelResponseBody;
	'tenants.riskModels.list': SnykListModelsResponseBody;
	'tenants.roles.create': {
		data?: SnykTenantRoleResponseData | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'tenants.roles.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'tenants.roles.get': {
		data?: SnykTenantRoleResponseData | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'tenants.roles.list': {
		data?: Array<SnykTenantRoleResponseData> | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykPaginatedLinks | null;
		meta?: SnykTenantRolesExternalMeta | null;
	};
	'tenants.roles.update': {
		data?: SnykTenantRoleResponseData | null;
		jsonapi?: SnykJsonApi | null;
		links?: SnykSelfLink | null;
	};
	'tenants.update':
		| {
				/** tenant resource object */
				data?: {
					attributes?: SnykTenantAttributes | null;
					id?: string | null;
					type?: SnykTypes | null;
				} | null;
				jsonapi?: SnykJsonApi | null;
				links?: SnykSelfLink | null;
		  }
		| {
				/** Snyk accepted the call; it answered with no body. */ success: true;
		  };
	'tests.create': {
		data?: {
			/** JobAttributes represents the attributes of a Job resource, tracking the status of a Test in-flight. */
			attributes?: {
				/** Creation time of the job resource */
				created_at?: string | null;
				/** State of the test, whether it is pending, started, finished or errored. */
				status?: string | null;
			} | null;
			id?: string | null;
			type?: string | null;
		} | null;
		jsonapi?: SnykIoSnykApiCommonJsonApi | null;
		links?: {
			related?: SnykIoSnykApiCommonLinkProperty | null;
			self?: SnykIoSnykApiCommonLinkProperty | null;
		} | null;
		meta?: SnykIoSnykApiCommonMeta | null;
	};
	'tests.get': {
		data?: SnykTestDataV2 | null;
		jsonapi?: SnykIoSnykApiCommonJsonApi | null;
		links?: {
			related?: SnykIoSnykApiCommonLinkProperty | null;
			self?: SnykIoSnykApiCommonLinkProperty | null;
		} | null;
		meta?: SnykIoSnykApiCommonMeta | null;
	};
	'tests.getJob': {
		/** JobData encapsulates a Job resource object. */
		data?: {
			/** JobAttributes represents the attributes of a Job resource, tracking the status of a Test in-flight. */
			attributes?: {
				/** Creation time of the job resource */
				created_at?: string | null;
				/** State of the test, whether it is pending, started, finished or errored. */
				status?: string | null;
			} | null;
			id?: string | null;
			relationships?: {
				/** Test resource associated with the finished Job. */
				test?: {
					data?: {
						id?: string | null;
						type?: string | null;
					} | null;
				} | null;
			} | null;
			type?: string | null;
		} | null;
		jsonapi?: SnykIoSnykApiCommonJsonApi | null;
		links?: {
			related?: SnykIoSnykApiCommonLinkProperty | null;
			self?: SnykIoSnykApiCommonLinkProperty | null;
		} | null;
		meta?: SnykIoSnykApiCommonMeta | null;
		/** true when Snyk answered 303 See Other: the job is done and `location` points at the test (tests.get). false while the job runs (poll again) or after it failed (see the job status). */
		result_ready?: boolean | null;
		/** The result URL Snyk sent in `Location` (only when `result_ready` is true). */
		location?: string | null;
		/** The id from `location` (only when `result_ready` is true). */
		test_id?: string | null;
	};
	'tests.listComponentFindings': {
		data?: Array<SnykFindingData> | null;
		jsonapi?: SnykIoSnykApiCommonJsonApi | null;
		links?: SnykIoSnykApiCommonPaginatedLinks | null;
		meta?: SnykIoSnykApiCommonMeta | null;
	};
	'tests.listFindings': {
		data?: Array<SnykFindingData> | null;
		jsonapi?: SnykIoSnykApiCommonJsonApi | null;
		links?: SnykIoSnykApiCommonPaginatedLinks | null;
		meta?: SnykIoSnykApiCommonMeta | null;
	};
	'uploadRevisions.create': SnykUploadRevisionPostResponse20241015;
	'uploadRevisions.seal': SnykUploadRevisionPostResponse20241015;
	'uploadRevisions.uploadFiles': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': {
		data?: SnykUser | null;
		jsonapi?: SnykJsonApi | null;
	};
	'users.getDetails': SnykV1GetUserDetailsresponse & SnykJsonValue;
	'webhooks.create': SnykV1Createawebhookresponse & SnykJsonValue;
	'webhooks.delete': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': SnykV1Retrieveawebhookresponse & SnykJsonValue;
	'webhooks.list': SnykV1Listwebhooksresponse & SnykJsonValue;
	'webhooks.ping': {
		/** Snyk accepted the call; it answered with no body. */
		success: true;
	};
};
