import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { MimecastContext } from '../index';
import { routes } from './routes';
import {
	mimecastEndpointInputSchemas as inputs,
	mimecastEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<MimecastContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Mimecast ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Mimecast ' +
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
	account: {
		get: operation('account.get'),
		getDashboardNotifications: operation('account.getDashboardNotifications'),
		getEmergencyContact: operation('account.getEmergencyContact'),
		updateEmergencyContact: operation('account.updateEmergencyContact'),
	},
	audit: {
		getEvents: operation('audit.getEvents'),
		getCategories: operation('audit.getCategories'),
	},
	gateway: {
		getHeldReleaseLogs: operation('gateway.getHeldReleaseLogs'),
		getRejections: operation('gateway.getRejections'),
		getHoldSummaryList: operation('gateway.getHoldSummaryList'),
		findProcessingMessages: operation('gateway.findProcessingMessages'),
		findHeldMessages: operation('gateway.findHeldMessages'),
		reject: operation('gateway.reject'),
		release: operation('gateway.release'),
		downloadFile: operation('gateway.downloadFile'),
		getStatistics: operation('gateway.getStatistics'),
	},
	domain: {
		getProvisionStatus: operation('domain.getProvisionStatus'),
		verify: operation('domain.verify'),
		listExternalDomains: operation('domain.listExternalDomains'),
		getExternalDomains: operation('domain.getExternalDomains'),
		listPendingDomains: operation('domain.listPendingDomains'),
		createPendingDomains: operation('domain.createPendingDomains'),
		getPendingDomains: operation('domain.getPendingDomains'),
		deletePendingDomains: operation('domain.deletePendingDomains'),
		verifyPending: operation('domain.verifyPending'),
		listInternalDomains: operation('domain.listInternalDomains'),
		getInternalDomains: operation('domain.getInternalDomains'),
		updateInternalDomains: operation('domain.updateInternalDomains'),
		getInternalDomainsM365Lookup: operation(
			'domain.getInternalDomainsM365Lookup',
		),
		verifyInternal: operation('domain.verifyInternal'),
	},
	directory: {
		findGroups: operation('directory.findGroups'),
		getAttributeTypes: operation('directory.getAttributeTypes'),
		listGroups: operation('directory.listGroups'),
		createGroups: operation('directory.createGroups'),
		getGroup: operation('directory.getGroup'),
		updateGroups: operation('directory.updateGroups'),
		deleteGroups: operation('directory.deleteGroups'),
		getGroupsChildren: operation('directory.getGroupsChildren'),
		listGroupMembers: operation('directory.listGroupMembers'),
		addGroupMembers: operation('directory.addGroupMembers'),
		deleteGroupMembers: operation('directory.deleteGroupMembers'),
	},
	user: {
		findDelegateUsers: operation('user.findDelegateUsers'),
		getAliases: operation('user.getAliases'),
		getImportStatus: operation('user.getImportStatus'),
		getInternalUsers: operation('user.getInternalUsers'),
		getTrainingDetails: operation('user.getTrainingDetails'),
		addDelegateUser: operation('user.addDelegateUser'),
		addToPurgeList: operation('user.addToPurgeList'),
		getAttributes: operation('user.getAttributes'),
		getMostUsedContacts: operation('user.getMostUsedContacts'),
		importUsers: operation('user.importUsers'),
		removeAlias: operation('user.removeAlias'),
		removeDelegateUser: operation('user.removeDelegateUser'),
		removeFromPurgeList: operation('user.removeFromPurgeList'),
		updateAlias: operation('user.updateAlias'),
		updateAttributes: operation('user.updateAttributes'),
		update: operation('user.update'),
		getUsers: operation('user.getUsers'),
		createUsers: operation('user.createUsers'),
	},
	company: {
		getPerformanceDetails: operation('company.getPerformanceDetails'),
		getPerformanceSummary: operation('company.getPerformanceSummary'),
		getSafeScoreDetails: operation('company.getSafeScoreDetails'),
		getSafeScoreSummary: operation('company.getSafeScoreSummary'),
	},
	campaign: { get: operation('campaign.get') },
	queue: { get: operation('queue.get') },
	email: {
		getQueues: operation('email.getQueues'),
		send: operation('email.send'),
		getGatewayDetails: operation('email.getGatewayDetails'),
		updateGatewayDetails: operation('email.updateGatewayDetails'),
		updateProtectionMode: operation('email.updateProtectionMode'),
		getOutboundIpAddresses: operation('email.getOutboundIpAddresses'),
		updateOutboundIpAddresses: operation('email.updateOutboundIpAddresses'),
		deleteOutboundIpAddresses: operation('email.deleteOutboundIpAddresses'),
		getPolicy: operation('email.getPolicy'),
		updatePolicy: operation('email.updatePolicy'),
		deletePolicy: operation('email.deletePolicy'),
		createPolicy: operation('email.createPolicy'),
		getDefaultPolicy: operation('email.getDefaultPolicy'),
		updateDefaultPolicy: operation('email.updateDefaultPolicy'),
		deleteManagedSendersForInternalAddresses: operation(
			'email.deleteManagedSendersForInternalAddresses',
		),
		deleteManagedSendersForRecipients: operation(
			'email.deleteManagedSendersForRecipients',
		),
		deleteManagedSendersForSenders: operation(
			'email.deleteManagedSendersForSenders',
		),
	},
	byoThreatIntelligence: {
		getBatches: operation('byoThreatIntelligence.getBatches'),
		getQuota: operation('byoThreatIntelligence.getQuota'),
		createBatch: operation('byoThreatIntelligence.createBatch'),
		deleteBatch: operation('byoThreatIntelligence.deleteBatch'),
	},
	remediation: {
		findIncidents: operation('remediation.findIncidents'),
		getIncident: operation('remediation.getIncident'),
	},
	managedsender: {
		permitOrBlockSender: operation('managedsender.permitOrBlockSender'),
	},
	messageFinder: {
		getMessageInfo: operation('messageFinder.getMessageInfo'),
		search: operation('messageFinder.search'),
	},
	ttp: {
		decodeUrl: operation('ttp.decodeUrl'),
		createManagedUrl: operation('ttp.createManagedUrl'),
		deleteManagedUrl: operation('ttp.deleteManagedUrl'),
		listManagedUrls: operation('ttp.listManagedUrls'),
		createRemediation: operation('ttp.createRemediation'),
		searchHash: operation('ttp.searchHash'),
		getFeed: operation('ttp.getFeed'),
		getAttachmentLogs: operation('ttp.getAttachmentLogs'),
		getImpersonationLogs: operation('ttp.getImpersonationLogs'),
		getUrlLogs: operation('ttp.getUrlLogs'),
	},
	file: { upload: operation('file.upload') },
	journaling: {
		listServices: operation('journaling.listServices'),
		createServices: operation('journaling.createServices'),
		getService: operation('journaling.getService'),
		updateServices: operation('journaling.updateServices'),
		deleteServices: operation('journaling.deleteServices'),
	},
	policy: {
		createAddressAlterationSet: operation('policy.createAddressAlterationSet'),
		createAddressAlterationDefinition: operation(
			'policy.createAddressAlterationDefinition',
		),
		createAddressAlterationPolicy: operation(
			'policy.createAddressAlterationPolicy',
		),
		deleteAddressAlterationDefinition: operation(
			'policy.deleteAddressAlterationDefinition',
		),
		deleteAddressAlterationPolicy: operation(
			'policy.deleteAddressAlterationPolicy',
		),
		getAddressAlterationSet: operation('policy.getAddressAlterationSet'),
		getAddressAlterationDefinition: operation(
			'policy.getAddressAlterationDefinition',
		),
		getAddressAlterationPolicy: operation('policy.getAddressAlterationPolicy'),
		updateAddressAlterationPolicy: operation(
			'policy.updateAddressAlterationPolicy',
		),
		createUrlAllowlistPolicyWithTargets: operation(
			'policy.createUrlAllowlistPolicyWithTargets',
		),
		deleteUrlAllowlistPolicyWithTargets: operation(
			'policy.deleteUrlAllowlistPolicyWithTargets',
		),
		getUrlAllowlistPolicyWithTargets: operation(
			'policy.getUrlAllowlistPolicyWithTargets',
		),
		updateUrlAllowlistPolicyWithTargets: operation(
			'policy.updateUrlAllowlistPolicyWithTargets',
		),
	},
	policyManagement: {
		listGreylistingPolicies: operation(
			'policyManagement.listGreylistingPolicies',
		),
		createGreylistingPolicies: operation(
			'policyManagement.createGreylistingPolicies',
		),
		getGreylistingPolicies: operation(
			'policyManagement.getGreylistingPolicies',
		),
		updateGreylistingPolicies: operation(
			'policyManagement.updateGreylistingPolicies',
		),
		deleteGreylistingPolicies: operation(
			'policyManagement.deleteGreylistingPolicies',
		),
		listDeliveryRoutePolicies: operation(
			'policyManagement.listDeliveryRoutePolicies',
		),
		createDeliveryRoutePolicies: operation(
			'policyManagement.createDeliveryRoutePolicies',
		),
		getDeliveryRoutePolicies: operation(
			'policyManagement.getDeliveryRoutePolicies',
		),
		updateDeliveryRoutePolicies: operation(
			'policyManagement.updateDeliveryRoutePolicies',
		),
		deleteDeliveryRoutePolicies: operation(
			'policyManagement.deleteDeliveryRoutePolicies',
		),
		verifyDeliveryRoute: operation('policyManagement.verifyDeliveryRoute'),
		listDeliveryRouteDefinitions: operation(
			'policyManagement.listDeliveryRouteDefinitions',
		),
		createDeliveryRouteDefinitions: operation(
			'policyManagement.createDeliveryRouteDefinitions',
		),
		getDeliveryRouteDefinitions: operation(
			'policyManagement.getDeliveryRouteDefinitions',
		),
		updateDeliveryRouteDefinitions: operation(
			'policyManagement.updateDeliveryRouteDefinitions',
		),
		deleteDeliveryRouteDefinitions: operation(
			'policyManagement.deleteDeliveryRouteDefinitions',
		),
		listAntiSpoofingPolicies: operation(
			'policyManagement.listAntiSpoofingPolicies',
		),
		createAntiSpoofingPolicies: operation(
			'policyManagement.createAntiSpoofingPolicies',
		),
		getAntiSpoofingPolicies: operation(
			'policyManagement.getAntiSpoofingPolicies',
		),
		updateAntiSpoofingPolicies: operation(
			'policyManagement.updateAntiSpoofingPolicies',
		),
		deleteAntiSpoofingPolicies: operation(
			'policyManagement.deleteAntiSpoofingPolicies',
		),
		listAntiSpoofingBypassPolicies: operation(
			'policyManagement.listAntiSpoofingBypassPolicies',
		),
		createAntiSpoofingBypassPolicies: operation(
			'policyManagement.createAntiSpoofingBypassPolicies',
		),
		getAntiSpoofingBypassPolicies: operation(
			'policyManagement.getAntiSpoofingBypassPolicies',
		),
		updateAntiSpoofingBypassPolicies: operation(
			'policyManagement.updateAntiSpoofingBypassPolicies',
		),
		deleteAntiSpoofingBypassPolicies: operation(
			'policyManagement.deleteAntiSpoofingBypassPolicies',
		),
		listDnsAuthenticationOutboundDefinitions: operation(
			'policyManagement.listDnsAuthenticationOutboundDefinitions',
		),
		createDnsAuthenticationOutboundDefinitions: operation(
			'policyManagement.createDnsAuthenticationOutboundDefinitions',
		),
		getDnsAuthenticationOutboundDefinitions: operation(
			'policyManagement.getDnsAuthenticationOutboundDefinitions',
		),
		updateDnsAuthenticationOutboundDefinitions: operation(
			'policyManagement.updateDnsAuthenticationOutboundDefinitions',
		),
		deleteDnsAuthenticationOutboundDefinitions: operation(
			'policyManagement.deleteDnsAuthenticationOutboundDefinitions',
		),
		verifyOutboundDnsAuthentication: operation(
			'policyManagement.verifyOutboundDnsAuthentication',
		),
		listDnsAuthenticationOutboundPolicies: operation(
			'policyManagement.listDnsAuthenticationOutboundPolicies',
		),
		createDnsAuthenticationOutboundPolicies: operation(
			'policyManagement.createDnsAuthenticationOutboundPolicies',
		),
		getDnsAuthenticationOutboundPolicies: operation(
			'policyManagement.getDnsAuthenticationOutboundPolicies',
		),
		updateDnsAuthenticationOutboundPolicies: operation(
			'policyManagement.updateDnsAuthenticationOutboundPolicies',
		),
		deleteDnsAuthenticationOutboundPolicies: operation(
			'policyManagement.deleteDnsAuthenticationOutboundPolicies',
		),
		listBlockedSendersPolicies: operation(
			'policyManagement.listBlockedSendersPolicies',
		),
		createBlockedSendersPolicies: operation(
			'policyManagement.createBlockedSendersPolicies',
		),
		getBlockedSendersPolicies: operation(
			'policyManagement.getBlockedSendersPolicies',
		),
		updateBlockedSendersPolicies: operation(
			'policyManagement.updateBlockedSendersPolicies',
		),
		deleteBlockedSendersPolicies: operation(
			'policyManagement.deleteBlockedSendersPolicies',
		),
	},
	archive: {
		getMessageDetail: operation('archive.getMessageDetail'),
		getMessageList: operation('archive.getMessageList'),
		search: operation('archive.search'),
		getMessagePart: operation('archive.getMessagePart'),
		getFile: operation('archive.getFile'),
		getArchivedMessageSearchLogs: operation(
			'archive.getArchivedMessageSearchLogs',
		),
		getSearchLogs: operation('archive.getSearchLogs'),
		getViewLogs: operation('archive.getViewLogs'),
	},
	dataretention: {
		addMessagesToSmartTag: operation('dataretention.addMessagesToSmartTag'),
		updateMessageVisibility: operation('dataretention.updateMessageVisibility'),
		searchMessagesInSmartTag: operation(
			'dataretention.searchMessagesInSmartTag',
		),
		getSmartTags: operation('dataretention.getSmartTags'),
		updateRetentionAdjustment: operation(
			'dataretention.updateRetentionAdjustment',
		),
	},
	attribute: { findAttributeTypes: operation('attribute.findAttributeTypes') },
	authz: {
		listRoles: operation('authz.listRoles'),
		createRoles: operation('authz.createRoles'),
		getRolesExport: operation('authz.getRolesExport'),
		getRolesTemplate: operation('authz.getRolesTemplate'),
		getRole: operation('authz.getRole'),
		updateRoles: operation('authz.updateRoles'),
		deleteRoles: operation('authz.deleteRoles'),
		createRolesCopy: operation('authz.createRolesCopy'),
		listRolesPrincipals: operation('authz.listRolesPrincipals'),
		createRolesPrincipals: operation('authz.createRolesPrincipals'),
		deleteRolesPrincipals: operation('authz.deleteRolesPrincipals'),
		getRolesPrincipalsExport: operation('authz.getRolesPrincipalsExport'),
		getPrincipals: operation('authz.getPrincipals'),
		getPrincipalsExport: operation('authz.getPrincipalsExport'),
		getRolesForPrincipals: operation('authz.getRolesForPrincipals'),
	},
	identity: { get: operation('identity.get') },
	dlp: { getLogs: operation('dlp.getLogs') },
	awarenessTraining: {
		getCompanyWatchlistDetails: operation(
			'awarenessTraining.getCompanyWatchlistDetails',
		),
		getCompanyWatchlistSummary: operation(
			'awarenessTraining.getCompanyWatchlistSummary',
		),
		getCampaignUserData: operation('awarenessTraining.getCampaignUserData'),
	},
	security: {
		remediateEvent: operation('security.remediateEvent'),
		getRemediationStatus: operation('security.getRemediationStatus'),
		bulkRemediation: operation('security.bulkRemediation'),
		getBulkRemediationStatusByBatchId: operation(
			'security.getBulkRemediationStatusByBatchId',
		),
	},
	siem: {
		getEventsCg: operation('siem.getEventsCg'),
		getBatchEventsCg: operation('siem.getBatchEventsCg'),
		getEventsCi: operation('siem.getEventsCi'),
		getBatchEventsCi: operation('siem.getBatchEventsCi'),
	},
	threats: {
		getGatewayDetectionStats: operation('threats.getGatewayDetectionStats'),
		getUrlClickStats: operation('threats.getUrlClickStats'),
		getAttachmentScanStats: operation('threats.getAttachmentScanStats'),
		getImpersonationStats: operation('threats.getImpersonationStats'),
		getPhishingStats: operation('threats.getPhishingStats'),
		getSuspiciousStats: operation('threats.getSuspiciousStats'),
		getUnwantedStats: operation('threats.getUnwantedStats'),
		getStatsBySender: operation('threats.getStatsBySender'),
		getStatsByRecipient: operation('threats.getStatsByRecipient'),
		listEvents: operation('threats.listEvents'),
		getDetails: operation('threats.getDetails'),
	},
	threatReporting: {
		retrieveThreatAnalysis: operation('threatReporting.retrieveThreatAnalysis'),
		listThreatReports: operation('threatReporting.listThreatReports'),
		listReportedEmails: operation('threatReporting.listReportedEmails'),
		retrieveReportedEmail: operation('threatReporting.retrieveReportedEmail'),
		listSubscriptions: operation('threatReporting.listSubscriptions'),
		createSubscriptions: operation('threatReporting.createSubscriptions'),
		deleteSubscriptions: operation('threatReporting.deleteSubscriptions'),
		renewSubscriptions: operation('threatReporting.renewSubscriptions'),
	},
	humanRisk: {
		getOrganizationData: operation('humanRisk.getOrganizationData'),
		getOrganizationBehaviors: operation('humanRisk.getOrganizationBehaviors'),
		getOrganizationAttacks: operation('humanRisk.getOrganizationAttacks'),
		searchIndividuals: operation('humanRisk.searchIndividuals'),
		getIndividualsRiskProfiles: operation(
			'humanRisk.getIndividualsRiskProfiles',
		),
		getDepartments: operation('humanRisk.getDepartments'),
		getLocations: operation('humanRisk.getLocations'),
	},
	connector: {
		listConnectors: operation('connector.listConnectors'),
		createConnectors: operation('connector.createConnectors'),
		getConnector: operation('connector.getConnector'),
		updateConnectors: operation('connector.updateConnectors'),
		deleteConnectors: operation('connector.deleteConnectors'),
	},
	role: { listRoles: operation('role.listRoles') },
	dmarcTasks: {
		createTask: operation('dmarcTasks.createTask'),
		getAllTasks: operation('dmarcTasks.getAllTasks'),
		deleteTasks: operation('dmarcTasks.deleteTasks'),
		getTask: operation('dmarcTasks.getTask'),
		updateTask: operation('dmarcTasks.updateTask'),
		getTaskSummary: operation('dmarcTasks.getTaskSummary'),
	},
	dmarcDomains: {
		createDomains: operation('dmarcDomains.createDomains'),
		getDomains: operation('dmarcDomains.getDomains'),
		deleteDomain: operation('dmarcDomains.deleteDomain'),
		getDomain: operation('dmarcDomains.getDomain'),
		getDomainStatistics: operation('dmarcDomains.getDomainStatistics'),
		getDomainsVendorConfig: operation('dmarcDomains.getDomainsVendorConfig'),
	},
	dmarcDomainGroups: {
		createDomainGroups: operation('dmarcDomainGroups.createDomainGroups'),
		listDomainGroups: operation('dmarcDomainGroups.listDomainGroups'),
		deleteDomainGroups: operation('dmarcDomainGroups.deleteDomainGroups'),
		updateDomainGroups: operation('dmarcDomainGroups.updateDomainGroups'),
		getDomainGroup: operation('dmarcDomainGroups.getDomainGroup'),
		addToDomainGroups: operation('dmarcDomainGroups.addToDomainGroups'),
		removeFromDomainGroups: operation(
			'dmarcDomainGroups.removeFromDomainGroups',
		),
	},
	dmarcDetectedDomains: {
		listAutoDetectedDomains: operation(
			'dmarcDetectedDomains.listAutoDetectedDomains',
		),
		updateAutoDetectedDomains: operation(
			'dmarcDetectedDomains.updateAutoDetectedDomains',
		),
	},
	dmarcEvents: { getEvents: operation('dmarcEvents.getEvents') },
	dmarcIssues: {
		getIssues: operation('dmarcIssues.getIssues'),
		deleteIssues: operation('dmarcIssues.deleteIssues'),
	},
	dmarcDns: {
		getDkimCheck: operation('dmarcDns.getDkimCheck'),
		getDmarcCheck: operation('dmarcDns.getDmarcCheck'),
		getSpfCheck: operation('dmarcDns.getSpfCheck'),
		getBimiCheck: operation('dmarcDns.getBimiCheck'),
	},
	dmarcNotifications: {
		createNotifications: operation('dmarcNotifications.createNotifications'),
		listNotifications: operation('dmarcNotifications.listNotifications'),
		deleteNotifications: operation('dmarcNotifications.deleteNotifications'),
		getNotifications: operation('dmarcNotifications.getNotifications'),
		updateNotifications: operation('dmarcNotifications.updateNotifications'),
	},
	dmarcCompliance: {
		getDnsSuggestions: operation('dmarcCompliance.getDnsSuggestions'),
		getStatistics: operation('dmarcCompliance.getStatistics'),
		getDmarcPolicyChanges: operation('dmarcCompliance.getDmarcPolicyChanges'),
		getDomainsForEnforcement: operation(
			'dmarcCompliance.getDomainsForEnforcement',
		),
	},
	dmarcReportMetadata: {
		getReportMetadata: operation('dmarcReportMetadata.getReportMetadata'),
	},
	dmarcReports: {
		queryReports: operation('dmarcReports.queryReports'),
		getResult: operation('dmarcReports.getResult'),
		downloadForensicReport: operation('dmarcReports.downloadForensicReport'),
	},
	dmarcSources: {
		getSources: operation('dmarcSources.getSources'),
		getVendors: operation('dmarcSources.getVendors'),
		getVendor: operation('dmarcSources.getVendor'),
		createVendors: operation('dmarcSources.createVendors'),
		deleteVendor: operation('dmarcSources.deleteVendor'),
		getComplianceActions: operation('dmarcSources.getComplianceActions'),
		getComplianceStatistics: operation('dmarcSources.getComplianceStatistics'),
	},
	dmarcUsers: {
		getAllUserDetails: operation('dmarcUsers.getAllUserDetails'),
		createUser: operation('dmarcUsers.createUser'),
		getUserDetails: operation('dmarcUsers.getUserDetails'),
		getCurrentUser: operation('dmarcUsers.getCurrentUser'),
		updateUser: operation('dmarcUsers.updateUser'),
		deleteUser: operation('dmarcUsers.deleteUser'),
	},
	dmarcDelegatedDomains: {
		getStatistics: operation('dmarcDelegatedDomains.getStatistics'),
		createDomain: operation('dmarcDelegatedDomains.createDomain'),
		getDomains: operation('dmarcDelegatedDomains.getDomains'),
		deleteDomain: operation('dmarcDelegatedDomains.deleteDomain'),
		createDmarcDefinition: operation(
			'dmarcDelegatedDomains.createDmarcDefinition',
		),
		getDmarcDefinition: operation('dmarcDelegatedDomains.getDmarcDefinition'),
		deleteDmarcDefinition: operation(
			'dmarcDelegatedDomains.deleteDmarcDefinition',
		),
		updateSpfDefinition: operation('dmarcDelegatedDomains.updateSpfDefinition'),
		getSpfDefinition: operation('dmarcDelegatedDomains.getSpfDefinition'),
		deleteSpfDefinition: operation('dmarcDelegatedDomains.deleteSpfDefinition'),
		getSpfDefinitionDetails: operation(
			'dmarcDelegatedDomains.getSpfDefinitionDetails',
		),
	},
	dmarcPresets: {
		createDmarcPolicyPreset: operation('dmarcPresets.createDmarcPolicyPreset'),
		getDmarcPolicyPreset: operation('dmarcPresets.getDmarcPolicyPreset'),
		delete: operation('dmarcPresets.delete'),
		updateDmarcPolicyPreset: operation('dmarcPresets.updateDmarcPolicyPreset'),
	},
};
