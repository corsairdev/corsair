import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { AivenContext } from '../index';
import { routes } from './routes';
import {
	aivenEndpointInputSchemas as inputs,
	aivenEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<AivenContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Aiven ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		// The validated input varies by route. The serializer enumerates its fields.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Aiven ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	accounts: {
		createAuthenticationMethod: operation(
			'accounts.createAuthenticationMethod',
		),
		listAuthenticationMethods: operation('accounts.listAuthenticationMethods'),
		create: operation('accounts.create'),
		list: operation('accounts.list'),
		delete: operation('accounts.delete'),
		get: operation('accounts.get'),
		update: operation('accounts.update'),
		move: operation('accounts.move'),
		listUserProjects: operation('accounts.listUserProjects'),
		rename: operation('accounts.rename'),
	},
	organizations: {
		listDiscoveredOrganization: operation(
			'organizations.listDiscoveredOrganization',
		),
		getAuthenticationConfig: operation('organizations.getAuthenticationConfig'),
		updateAuthenticationConfig: operation(
			'organizations.updateAuthenticationConfig',
		),
		getBillingReport: operation('organizations.getBillingReport'),
		delete: operation('organizations.delete'),
		get: operation('organizations.get'),
		update: operation('organizations.update'),
		getEventLogs: operation('organizations.getEventLogs'),
		createGovernanceAccess: operation('organizations.createGovernanceAccess'),
		listGovernanceAccess: operation('organizations.listGovernanceAccess'),
		deleteGovernanceAccess: operation('organizations.deleteGovernanceAccess'),
		getGovernanceAccess: operation('organizations.getGovernanceAccess'),
		getIpAllowList: operation('organizations.getIpAllowList'),
		setIpAllowList: operation('organizations.setIpAllowList'),
		createProjects: operation('organizations.createProjects'),
		listProjects: operation('organizations.listProjects'),
		deleteProjects: operation('organizations.deleteProjects'),
		getProjects: operation('organizations.getProjects'),
		updateProjects: operation('organizations.updateProjects'),
		getServiceLogCounts: operation('organizations.getServiceLogCounts'),
		getServiceLogs: operation('organizations.getServiceLogs'),
		acceptInvitation: operation('organizations.acceptInvitation'),
		deleteUserInvitation: operation('organizations.deleteUserInvitation'),
		listUserInvitations: operation('organizations.listUserInvitations'),
		inviteUser: operation('organizations.inviteUser'),
		getProjectEventLogs: operation('organizations.getProjectEventLogs'),
		createUserOrganization: operation('organizations.createUserOrganization'),
		list: operation('organizations.list'),
		listVcsIntegration: operation('organizations.listVcsIntegration'),
		listVcsIntegrationRepositoryBranch: operation(
			'organizations.listVcsIntegrationRepositoryBranch',
		),
		listVcsIntegrationRepositoryContainerManifestFiles: operation(
			'organizations.listVcsIntegrationRepositoryContainerManifestFiles',
		),
		listVcsIntegrationRepository: operation(
			'organizations.listVcsIntegrationRepository',
		),
		rename: operation('organizations.rename'),
	},
	projects: {
		getListProjectVpcPeeringConnectionTypes: operation(
			'projects.getListProjectVpcPeeringConnectionTypes',
		),
		listAlerts: operation('projects.listAlerts'),
		getGenerateSbomDownloadUrl: operation(
			'projects.getGenerateSbomDownloadUrl',
		),
		listPrivatelinkAvailability: operation(
			'projects.listPrivatelinkAvailability',
		),
		listServicePlan: operation('projects.listServicePlan'),
		getServicePlanPrice: operation('projects.getServicePlanPrice'),
		getServicePlanSpecs: operation('projects.getServicePlanSpecs'),
		getServiceTypes: operation('projects.getServiceTypes'),
		listServiceTypes: operation('projects.listServiceTypes'),
		listTags: operation('projects.listTags'),
		updateTags: operation('projects.updateTags'),
		createVpc: operation('projects.createVpc'),
		listVpc: operation('projects.listVpc'),
		deleteVpc: operation('projects.deleteVpc'),
		getVpc: operation('projects.getVpc'),
		createVpcPeeringConnection: operation(
			'projects.createVpcPeeringConnection',
		),
		deleteVpcPeeringConnection: operation(
			'projects.deleteVpcPeeringConnection',
		),
		updateVpcPeeringConnection: operation(
			'projects.updateVpcPeeringConnection',
		),
		deleteVpcPeeringConnectionWithRegion: operation(
			'projects.deleteVpcPeeringConnectionWithRegion',
		),
		deleteVpcPeeringConnectionWithResourceGroup: operation(
			'projects.deleteVpcPeeringConnectionWithResourceGroup',
		),
		refreshVpcPeeringConnections: operation(
			'projects.refreshVpcPeeringConnections',
		),
		setTags: operation('projects.setTags'),
	},
	kafka: {
		addAcl: operation('kafka.addAcl'),
		listAcl: operation('kafka.listAcl'),
		deleteAcl: operation('kafka.deleteAcl'),
		addNativeAcl: operation('kafka.addNativeAcl'),
		listNativeAcl: operation('kafka.listNativeAcl'),
		deleteNativeAcl: operation('kafka.deleteNativeAcl'),
		getNativeAcl: operation('kafka.getNativeAcl'),
		createQuota: operation('kafka.createQuota'),
		deleteQuota: operation('kafka.deleteQuota'),
		listQuota: operation('kafka.listQuota'),
		getQuotaDescribe: operation('kafka.getQuotaDescribe'),
		getTieredStorageStorageUsageByTopic: operation(
			'kafka.getTieredStorageStorageUsageByTopic',
		),
		getTieredStorageStorageUsageTotal: operation(
			'kafka.getTieredStorageStorageUsageTotal',
		),
		getTieredStorageSummary: operation('kafka.getTieredStorageSummary'),
		createTopic: operation('kafka.createTopic'),
		listTopic: operation('kafka.listTopic'),
		deleteTopic: operation('kafka.deleteTopic'),
		getTopic: operation('kafka.getTopic'),
		updateTopic: operation('kafka.updateTopic'),
		listTopicMessage: operation('kafka.listTopicMessage'),
		produceMessage: operation('kafka.produceMessage'),
		addSchemaRegistryAcl: operation('kafka.addSchemaRegistryAcl'),
		listSchemaRegistryAcl: operation('kafka.listSchemaRegistryAcl'),
		deleteSchemaRegistryAcl: operation('kafka.deleteSchemaRegistryAcl'),
		checkSchemaCompatibility: operation('kafka.checkSchemaCompatibility'),
		getSchemaRegistrySchema: operation('kafka.getSchemaRegistrySchema'),
		deleteSchemaRegistrySubject: operation('kafka.deleteSchemaRegistrySubject'),
		deleteSchemaRegistrySubjectVersion: operation(
			'kafka.deleteSchemaRegistrySubjectVersion',
		),
		getSchemaRegistrySubjectVersion: operation(
			'kafka.getSchemaRegistrySubjectVersion',
		),
		registerSchemaVersion: operation('kafka.registerSchemaVersion'),
		getSchemaRegistrySubjectVersions: operation(
			'kafka.getSchemaRegistrySubjectVersions',
		),
		getSchemaRegistrySubjects: operation('kafka.getSchemaRegistrySubjects'),
	},
	services: {
		getListProjectServiceTypes: operation(
			'services.getListProjectServiceTypes',
		),
		getLogs: operation('services.getLogs'),
		listProjectServiceTags: operation('services.listProjectServiceTags'),
		updateProjectServiceTags: operation('services.updateProjectServiceTags'),
		listAlerts: operation('services.listAlerts'),
		getBackupReport: operation('services.getBackupReport'),
		getBackups: operation('services.getBackups'),
		create: operation('services.create'),
		list: operation('services.list'),
		createDatabase: operation('services.createDatabase'),
		listDatabase: operation('services.listDatabase'),
		deleteDatabase: operation('services.deleteDatabase'),
		delete: operation('services.delete'),
		get: operation('services.get'),
		update: operation('services.update'),
		enableWrites: operation('services.enableWrites'),
		getGetMigrationStatus: operation('services.getGetMigrationStatus'),
		startMaintenance: operation('services.startMaintenance'),
		listPrivatelinkAwsConnection: operation(
			'services.listPrivatelinkAwsConnection',
		),
		createPrivatelinkAws: operation('services.createPrivatelinkAws'),
		deletePrivatelinkAws: operation('services.deletePrivatelinkAws'),
		getPrivatelinkAws: operation('services.getPrivatelinkAws'),
		updatePrivatelinkAws: operation('services.updatePrivatelinkAws'),
		approveAzureConnection: operation('services.approveAzureConnection'),
		listPrivatelinkAzureConnection: operation(
			'services.listPrivatelinkAzureConnection',
		),
		updatePrivatelinkAzureConnection: operation(
			'services.updatePrivatelinkAzureConnection',
		),
		createPrivatelinkAzure: operation('services.createPrivatelinkAzure'),
		deletePrivatelinkAzure: operation('services.deletePrivatelinkAzure'),
		getPrivatelinkAzure: operation('services.getPrivatelinkAzure'),
		updatePrivatelinkAzure: operation('services.updatePrivatelinkAzure'),
		refreshPrivatelinkAzure: operation('services.refreshPrivatelinkAzure'),
		createPrivatelinkGoogleConnection: operation(
			'services.createPrivatelinkGoogleConnection',
		),
		listPrivatelinkGoogleConnection: operation(
			'services.listPrivatelinkGoogleConnection',
		),
		createPrivatelinkGoogle: operation('services.createPrivatelinkGoogle'),
		deletePrivatelinkGoogle: operation('services.deletePrivatelinkGoogle'),
		getPrivatelinkGoogle: operation('services.getPrivatelinkGoogle'),
		refreshPrivatelinkGoogle: operation('services.refreshPrivatelinkGoogle'),
		createTask: operation('services.createTask'),
		getTask: operation('services.getTask'),
		createUser: operation('services.createUser'),
		deleteUser: operation('services.deleteUser'),
		getUser: operation('services.getUser'),
		setProjectServiceTags: operation('services.setProjectServiceTags'),
	},
	authenticationMethods: {
		linkDomain: operation('authenticationMethods.linkDomain'),
		listOrganizationAuthDomain: operation(
			'authenticationMethods.listOrganizationAuthDomain',
		),
		deleteOrganizationAuthDomainUnlink: operation(
			'authenticationMethods.deleteOrganizationAuthDomainUnlink',
		),
	},
	billingGroup: {
		claimCredits: operation('billingGroup.claimCredits'),
		listCredits: operation('billingGroup.listCredits'),
		getFeeBreakdownAggregate: operation(
			'billingGroup.getFeeBreakdownAggregate',
		),
	},
	billing: {
		createOrganizationAddress: operation('billing.createOrganizationAddress'),
		listOrganizationAddress: operation('billing.listOrganizationAddress'),
		deleteOrganizationAddress: operation('billing.deleteOrganizationAddress'),
		getOrganizationAddress: operation('billing.getOrganizationAddress'),
		updateOrganizationAddress: operation('billing.updateOrganizationAddress'),
	},
	cloudPlatforms: {
		getListProjectClouds: operation('cloudPlatforms.getListProjectClouds'),
	},
	customCloud: {
		createEnvironment: operation('customCloud.createEnvironment'),
		deleteEnvironment: operation('customCloud.deleteEnvironment'),
		getEnvironment: operation('customCloud.getEnvironment'),
		updateEnvironment: operation('customCloud.updateEnvironment'),
		getEnvironmentPermissions: operation(
			'customCloud.getEnvironmentPermissions',
		),
		setEnvironmentPermissions: operation(
			'customCloud.setEnvironmentPermissions',
		),
		provisionEnvironment: operation('customCloud.provisionEnvironment'),
	},
	domains: {
		addOrganizationDomain: operation('domains.addOrganizationDomain'),
		listOrganizationDomains: operation('domains.listOrganizationDomains'),
		updateOrganizationDomain: operation('domains.updateOrganizationDomain'),
		removeOrganizationDomains: operation('domains.removeOrganizationDomains'),
		verifyOrganizationDomain: operation('domains.verifyOrganizationDomain'),
	},
	groups: {
		createUserGroup: operation('groups.createUserGroup'),
		listUserGroups: operation('groups.listUserGroups'),
		deleteUserGroup: operation('groups.deleteUserGroup'),
		getUserGroup: operation('groups.getUserGroup'),
		updateUserGroup: operation('groups.updateUserGroup'),
		listUserGroupMember: operation('groups.listUserGroupMember'),
		updateUserGroupMembers: operation('groups.updateUserGroupMembers'),
	},
	oAuth2: { getUserInfo: operation('oAuth2.getUserInfo') },
	organizationBillingGroup: {
		create: operation('organizationBillingGroup.create'),
		list: operation('organizationBillingGroup.list'),
		delete: operation('organizationBillingGroup.delete'),
		get: operation('organizationBillingGroup.get'),
		update: operation('organizationBillingGroup.update'),
		getOrganizationBillingInvoice: operation(
			'organizationBillingGroup.getOrganizationBillingInvoice',
		),
		listOrganizationBillingInvoiceLines: operation(
			'organizationBillingGroup.listOrganizationBillingInvoiceLines',
		),
		listOrganizationBillingInvoice: operation(
			'organizationBillingGroup.listOrganizationBillingInvoice',
		),
	},
	organizationEmissions: { gets: operation('organizationEmissions.gets') },
	organizationVpc: {
		listClouds: operation('organizationVpc.listClouds'),
		create: operation('organizationVpc.create'),
		list: operation('organizationVpc.list'),
		delete: operation('organizationVpc.delete'),
		get: operation('organizationVpc.get'),
		update: operation('organizationVpc.update'),
		createPeeringConnection: operation(
			'organizationVpc.createPeeringConnection',
		),
		deletePeeringConnectionDeleteById: operation(
			'organizationVpc.deletePeeringConnectionDeleteById',
		),
		updatePeerNetworkCidrs: operation('organizationVpc.updatePeerNetworkCidrs'),
		listPeeringConnectionTypes: operation(
			'organizationVpc.listPeeringConnectionTypes',
		),
		refreshPeeringConnections: operation(
			'organizationVpc.refreshPeeringConnections',
		),
	},
	permissions: {
		gets: operation('permissions.gets'),
		sets: operation('permissions.sets'),
		updates: operation('permissions.updates'),
	},
	projectKeyManagement: {
		getProjectKmsGetCa: operation('projectKeyManagement.getProjectKmsGetCa'),
	},
	application: { redeploy: operation('application.redeploy') },
	clickHouse: {
		createDatabase: operation('clickHouse.createDatabase'),
		listDatabase: operation('clickHouse.listDatabase'),
		deleteDatabase: operation('clickHouse.deleteDatabase'),
		deleteRole: operation('clickHouse.deleteRole'),
		listRole: operation('clickHouse.listRole'),
		getTieredStorageSummary: operation('clickHouse.getTieredStorageSummary'),
		createUser: operation('clickHouse.createUser'),
		listUser: operation('clickHouse.listUser'),
		deleteUser: operation('clickHouse.deleteUser'),
	},
	kafkaMirrorMaker: {
		createReplicationFlow: operation('kafkaMirrorMaker.createReplicationFlow'),
		getGetReplicationFlows: operation(
			'kafkaMirrorMaker.getGetReplicationFlows',
		),
		deleteDeleteReplicationFlow: operation(
			'kafkaMirrorMaker.deleteDeleteReplicationFlow',
		),
		getGetReplicationFlow: operation('kafkaMirrorMaker.getGetReplicationFlow'),
		patchReplicationFlow: operation('kafkaMirrorMaker.patchReplicationFlow'),
	},
	openSearch: {
		getAcl: operation('openSearch.getAcl'),
		setAcl: operation('openSearch.setAcl'),
		updateAcl: operation('openSearch.updateAcl'),
		closeIndex: operation('openSearch.closeIndex'),
		closeIndices: operation('openSearch.closeIndices'),
		deleteIndex: operation('openSearch.deleteIndex'),
		listIndex: operation('openSearch.listIndex'),
		openIndex: operation('openSearch.openIndex'),
		openIndices: operation('openSearch.openIndices'),
		getListRestorationsInProgress: operation(
			'openSearch.getListRestorationsInProgress',
		),
		getTieredStorageSummary: operation('openSearch.getTieredStorageSummary'),
	},
	postgreSql: {
		getPgServiceAvailableExtensions: operation(
			'postgreSql.getPgServiceAvailableExtensions',
		),
		createPgBouncer: operation('postgreSql.createPgBouncer'),
		deletePgBouncer: operation('postgreSql.deletePgBouncer'),
		updatePgBouncer: operation('postgreSql.updatePgBouncer'),
	},
	thanos: { getSStorageSummary: operation('thanos.getSStorageSummary') },
	integrations: {
		create: operation('integrations.create'),
		delete: operation('integrations.delete'),
		get: operation('integrations.get'),
		update: operation('integrations.update'),
		createEndpoint: operation('integrations.createEndpoint'),
		listEndpoint: operation('integrations.listEndpoint'),
		deleteEndpoint: operation('integrations.deleteEndpoint'),
		getEndpoint: operation('integrations.getEndpoint'),
		updateEndpoint: operation('integrations.updateEndpoint'),
		getEndpointTypes: operation('integrations.getEndpointTypes'),
		list: operation('integrations.list'),
		getTypes: operation('integrations.getTypes'),
	},
	staticIp: {
		associate: operation('staticIp.associate'),
		deleteProjectStaticIpDissociate: operation(
			'staticIp.deleteProjectStaticIpDissociate',
		),
		listProjectStaticIpAvailability: operation(
			'staticIp.listProjectStaticIpAvailability',
		),
		patchProjectStaticIp: operation('staticIp.patchProjectStaticIp'),
		delete: operation('staticIp.delete'),
		create: operation('staticIp.create'),
		list: operation('staticIp.list'),
	},
};
