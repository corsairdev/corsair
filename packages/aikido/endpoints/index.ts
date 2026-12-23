import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { accountRegion, send } from '../client';
import type { AikidoContext } from '../index';
import { routes } from './routes';
import {
	aikidoEndpointInputSchemas as inputs,
	aikidoEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

export function operation<K extends Id>(
	id: K,
): CorsairEndpoint<AikidoContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Aikido ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') ||
						(input.error.issues[0]?.code === 'unrecognized_keys'
							? input.error.issues[0].keys[0]
							: 'request')),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const refresh = (
			ctx as AikidoContext & { _refreshAuth?: () => Promise<string> }
		)._refreshAuth;
		const raw = await send(
			ctx.key,
			id,
			input.data as Record<string, unknown>,
			refresh,
			await accountRegion(ctx),
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Aikido ' +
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
	issues: {
		getCveExploitabilityBulk: operation('issues.getCveExploitabilityBulk'),
		getCveExploitability: operation('issues.getCveExploitability'),
		getReachability: operation('issues.getReachability'),
		export: operation('issues.export'),
		listOpenGroups: operation('issues.listOpenGroups'),
		getIssueGroupDetails: operation('issues.getIssueGroupDetails'),
		get: operation('issues.get'),
		getMany: operation('issues.getMany'),
		adjustSeverity: operation('issues.adjustSeverity'),
		adjustGroupSeverity: operation('issues.adjustGroupSeverity'),
		snoozeIssue: operation('issues.snoozeIssue'),
		ignoreIssue: operation('issues.ignoreIssue'),
		solveIssue: operation('issues.solveIssue'),
		counts: operation('issues.counts'),
		ignoreIssueGroup: operation('issues.ignoreIssueGroup'),
		snoozeIssueGroup: operation('issues.snoozeIssueGroup'),
		unsnoozeIssue: operation('issues.unsnoozeIssue'),
		unignoreIssue: operation('issues.unignoreIssue'),
		unignoreIssueGroup: operation('issues.unignoreIssueGroup'),
		unsnoozeIssueGroup: operation('issues.unsnoozeIssueGroup'),
		addNoteToIssueGroup: operation('issues.addNoteToIssueGroup'),
		listNotesForIssueGroup: operation('issues.listNotesForIssueGroup'),
	},
	clouds: {
		list: operation('clouds.list'),
		listAssets: operation('clouds.listAssets'),
		removeCloud: operation('clouds.removeCloud'),
		updateAzureCloudCredentials: operation(
			'clouds.updateAzureCloudCredentials',
		),
		updateScalewayCloudCredentials: operation(
			'clouds.updateScalewayCloudCredentials',
		),
	},
	repositories: {
		list: operation('repositories.list'),
		exportCodeRepoLicenses: operation('repositories.exportCodeRepoLicenses'),
		exportCodeRepoLicensesForTeam: operation(
			'repositories.exportCodeRepoLicensesForTeam',
		),
		get: operation('repositories.get'),
		importNewCodeRepositories: operation(
			'repositories.importNewCodeRepositories',
		),
		activateCodeRepo: operation('repositories.activateCodeRepo'),
		deactivateCodeRepo: operation('repositories.deactivateCodeRepo'),
		addPrivateRegistry: operation('repositories.addPrivateRegistry'),
		setEnvironmentVariables: operation('repositories.setEnvironmentVariables'),
		updateCodeRepoDevDepScan: operation(
			'repositories.updateCodeRepoDevDepScan',
		),
		updateCodeRepoSensitivity: operation(
			'repositories.updateCodeRepoSensitivity',
		),
		updateCodeRepoConnectivity: operation(
			'repositories.updateCodeRepoConnectivity',
		),
		addCodeRepoExcludePath: operation('repositories.addCodeRepoExcludePath'),
		removeCodeRepoExcludePath: operation(
			'repositories.removeCodeRepoExcludePath',
		),
		addCodeRepoLabel: operation('repositories.addCodeRepoLabel'),
		updateCodeRepoLabel: operation('repositories.updateCodeRepoLabel'),
		addCodeRepoDeepReviewMemory: operation(
			'repositories.addCodeRepoDeepReviewMemory',
		),
		removeCodeRepoLabel: operation('repositories.removeCodeRepoLabel'),
		deleteCodeRepo: operation('repositories.deleteCodeRepo'),
	},
	checks: {
		listCiScans: operation('checks.listCiScans'),
		getCiScanDetail: operation('checks.getCiScanDetail'),
		listCiScanIssueActions: operation('checks.listCiScanIssueActions'),
		listPRChecksConfigurations: operation('checks.listPRChecksConfigurations'),
		saveDefaultPRChecksConfiguration: operation(
			'checks.saveDefaultPRChecksConfiguration',
		),
		getDefaultPRChecksConfiguration: operation(
			'checks.getDefaultPRChecksConfiguration',
		),
		savePRChecksConfigurationForAllRepos: operation(
			'checks.savePRChecksConfigurationForAllRepos',
		),
		savePRChecksConfiguration: operation('checks.savePRChecksConfiguration'),
	},
	teams: {
		replaceResponsibilities: operation('teams.replaceResponsibilities'),
		list: operation('teams.list'),
		update: operation('teams.update'),
		linkResourceToTeam: operation('teams.linkResourceToTeam'),
		unlinkResourceFromTeam: operation('teams.unlinkResourceFromTeam'),
		addUserToTeam: operation('teams.addUserToTeam'),
		removeUserFromTeam: operation('teams.removeUserFromTeam'),
		create: operation('teams.create'),
		delete: operation('teams.delete'),
		updateTeamRepoPathLimitation: operation(
			'teams.updateTeamRepoPathLimitation',
		),
		createParentTeam: operation('teams.createParentTeam'),
		updateChildTeamsForParentTeam: operation(
			'teams.updateChildTeamsForParentTeam',
		),
	},
	containers: {
		list: operation('containers.list'),
		get: operation('containers.get'),
		exportContainerRepoLicenses: operation(
			'containers.exportContainerRepoLicenses',
		),
		generateContainerSBOM: operation('containers.generateContainerSBOM'),
		uploadContainerSBOM: operation('containers.uploadContainerSBOM'),
		deleteContainer: operation('containers.deleteContainer'),
		activateContainer: operation('containers.activateContainer'),
		deactivateContainer: operation('containers.deactivateContainer'),
		updateTagFilter: operation('containers.updateTagFilter'),
		getContainerRegistry: operation('containers.getContainerRegistry'),
		cloneContainer: operation('containers.cloneContainer'),
		updateContainerSensitivity: operation(
			'containers.updateContainerSensitivity',
		),
		updateContainerInternetConnection: operation(
			'containers.updateContainerInternetConnection',
		),
		linkCodeRepoToContainer: operation('containers.linkCodeRepoToContainer'),
		unlinkCodeRepoToContainer: operation(
			'containers.unlinkCodeRepoToContainer',
		),
		updateContainerRegistryAccessToken: operation(
			'containers.updateContainerRegistryAccessToken',
		),
		listContainerRepoRunners: operation('containers.listContainerRepoRunners'),
		exportRawContainerSbom: operation('containers.exportRawContainerSbom'),
		addContainerLabel: operation('containers.addContainerLabel'),
		updateContainerLabel: operation('containers.updateContainerLabel'),
		removeContainerLabel: operation('containers.removeContainerLabel'),
		updateContainerBuildArgs: operation('containers.updateContainerBuildArgs'),
	},
	autofix: {
		createDependencyAutofix: operation('autofix.createDependencyAutofix'),
		listAutofixHistory: operation('autofix.listAutofixHistory'),
		getAutofixHistoryTask: operation('autofix.getAutofixHistoryTask'),
		listAutofixTaskIssues: operation('autofix.listAutofixTaskIssues'),
		getDependencyAutofixSettings: operation(
			'autofix.getDependencyAutofixSettings',
		),
		updateDependencyAutofixSettings: operation(
			'autofix.updateDependencyAutofixSettings',
		),
		getSastAutofixSettings: operation('autofix.getSastAutofixSettings'),
		updateSastAutofixSettings: operation('autofix.updateSastAutofixSettings'),
		getContainerAutofixSettings: operation(
			'autofix.getContainerAutofixSettings',
		),
		updateContainerAutofixSettings: operation(
			'autofix.updateContainerAutofixSettings',
		),
		listAikidoImages: operation('autofix.listAikidoImages'),
		requestContainerImage: operation('autofix.requestContainerImage'),
		listImageRequests: operation('autofix.listImageRequests'),
	},
	domains: {
		removeDomain: operation('domains.removeDomain'),
		listDomains: operation('domains.listDomains'),
		listSubdomains: operation('domains.listSubdomains'),
		removeSubdomain: operation('domains.removeSubdomain'),
	},
	reports: {
		exportPdf: operation('reports.exportPdf'),
		listActivityLog: operation('reports.listActivityLog'),
		listSastRules: operation('reports.listSastRules'),
		listIacRules: operation('reports.listIacRules'),
		listMobileRules: operation('reports.listMobileRules'),
		listCloudRules: operation('reports.listCloudRules'),
	},
	zen: {
		getEvent: operation('zen.getEvent'),
		createApp: operation('zen.createApp'),
		updateApp: operation('zen.updateApp'),
		listApps: operation('zen.listApps'),
		getApp: operation('zen.getApp'),
		listZenUsers: operation('zen.listZenUsers'),
		updateUser: operation('zen.updateUser'),
		rotateAppToken: operation('zen.rotateAppToken'),
		getCountries: operation('zen.getCountries'),
		updateCountries: operation('zen.updateCountries'),
		getIpLists: operation('zen.getIpLists'),
		updateIpLists: operation('zen.updateIpLists'),
		getBotLists: operation('zen.getBotLists'),
		updateBotLists: operation('zen.updateBotLists'),
		updateIpBlocklist: operation('zen.updateIpBlocklist'),
		updateBlocking: operation('zen.updateBlocking'),
		deleteApp: operation('zen.deleteApp'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		updateUserRights: operation('users.updateUserRights'),
		disableUser: operation('users.disableUser'),
		listIdeAdoption: operation('users.listIdeAdoption'),
		listUserLoginHistory: operation('users.listUserLoginHistory'),
		listPendingInvites: operation('users.listPendingInvites'),
	},
	compliance: {
		getSoc2ComplianceOverview: operation(
			'compliance.getSoc2ComplianceOverview',
		),
		getNis2ComplianceOverview: operation(
			'compliance.getNis2ComplianceOverview',
		),
		getIsoComplianceOverview: operation('compliance.getIsoComplianceOverview'),
		getGdprComplianceOverview: operation(
			'compliance.getGdprComplianceOverview',
		),
		getCisComplianceOverview: operation('compliance.getCisComplianceOverview'),
		getCisAwsComplianceOverview: operation(
			'compliance.getCisAwsComplianceOverview',
		),
		getDoraComplianceOverview: operation(
			'compliance.getDoraComplianceOverview',
		),
		getPciComplianceOverview: operation('compliance.getPciComplianceOverview'),
		getFedrampDastReport: operation('compliance.getFedrampDastReport'),
	},
	virtualMachines: {
		listVirtualMachines: operation('virtualMachines.listVirtualMachines'),
		exportVirtualMachineSBOM: operation(
			'virtualMachines.exportVirtualMachineSBOM',
		),
	},
	rules: {
		listCustomRules: operation('rules.listCustomRules'),
		getCustomRule: operation('rules.getCustomRule'),
		createCustomRule: operation('rules.createCustomRule'),
		editCustomRule: operation('rules.editCustomRule'),
		removeCustomRule: operation('rules.removeCustomRule'),
	},
	reviews: { listCodeAudits: operation('reviews.listCodeAudits') },
	tasks: {
		listTaskTrackingIntegrations: operation(
			'tasks.listTaskTrackingIntegrations',
		),
		getProjects: operation('tasks.getProjects'),
		getTasks: operation('tasks.getTasks'),
		linkTaskToIssueGroup: operation('tasks.linkTaskToIssueGroup'),
		unlinkTaskFromIssueGroup: operation('tasks.unlinkTaskFromIssueGroup'),
		getIssueGroupTasks: operation('tasks.getIssueGroupTasks'),
		getProjectMapping: operation('tasks.getProjectMapping'),
		mapReposToProject: operation('tasks.mapReposToProject'),
		mapTeamsToProject: operation('tasks.mapTeamsToProject'),
	},
	licenses: {
		listLicenses: operation('licenses.listLicenses'),
		overwriteLicenseForPackage: operation(
			'licenses.overwriteLicenseForPackage',
		),
		markLicenseAsInternalForPackage: operation(
			'licenses.markLicenseAsInternalForPackage',
		),
	},
	research: {
		listMalwarePackages: operation('research.listMalwarePackages'),
		listCweDescriptions: operation('research.listCweDescriptions'),
		getCveDetails: operation('research.getCveDetails'),
		getPackageDetails: operation('research.getPackageDetails'),
		getPackageHealthBulk: operation('research.getPackageHealthBulk'),
		getChangelogSummary: operation('research.getChangelogSummary'),
		listEolRuntimes: operation('research.listEolRuntimes'),
	},
	protection: {
		listEndpointProtectionDevices: operation(
			'protection.listEndpointProtectionDevices',
		),
		listEndpointProtectionInstalledPackages: operation(
			'protection.listEndpointProtectionInstalledPackages',
		),
		listEndpointProtectionActivityLogs: operation(
			'protection.listEndpointProtectionActivityLogs',
		),
		listEndpointProtectionExceptions: operation(
			'protection.listEndpointProtectionExceptions',
		),
		listEndpointProtectionPermissionGroups: operation(
			'protection.listEndpointProtectionPermissionGroups',
		),
		listEndpointProtectionFirewallHosts: operation(
			'protection.listEndpointProtectionFirewallHosts',
		),
		removeEndpointProtectionDevice: operation(
			'protection.removeEndpointProtectionDevice',
		),
	},
	quality: {
		listCodeQualityFindingsForPullRequest: operation(
			'quality.listCodeQualityFindingsForPullRequest',
		),
		listCodeQualityFullRepoFindings: operation(
			'quality.listCodeQualityFullRepoFindings',
		),
		ignoreCodeQualityRepoFinding: operation(
			'quality.ignoreCodeQualityRepoFinding',
		),
	},
	coverage: {
		listAllCodeCoverageRepositories: operation(
			'coverage.listAllCodeCoverageRepositories',
		),
		getCodeCoverageForRepository: operation(
			'coverage.getCodeCoverageForRepository',
		),
	},
	requests: {
		listUserRequests: operation('requests.listUserRequests'),
		reviewUserRequest: operation('requests.reviewUserRequest'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		create: operation('subscriptions.create'),
		delete: operation('subscriptions.delete'),
	},
	workspace: {
		getLatestLocalScanInfo: operation('workspace.getLatestLocalScanInfo'),
		get: operation('workspace.get'),
		getWorkspaceConfigurationErrors: operation(
			'workspace.getWorkspaceConfigurationErrors',
		),
		getSlaSettings: operation('workspace.getSlaSettings'),
		getWalletBalance: operation('workspace.getWalletBalance'),
	},
	brokers: { listBrokerApps: operation('brokers.listBrokerApps') },
};
