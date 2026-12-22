import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SonarQubeContext } from '../index';
import { routes } from './routes';
import {
	sonarqubeEndpointInputSchemas as inputs,
	sonarqubeEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SonarQubeContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid SonarQube ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty SonarQube ' +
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
	favorites: {
		search: operation('favorites.search'),
		add: operation('favorites.add'),
		remove: operation('favorites.remove'),
	},
	ce: {
		activity: operation('ce.activity'),
		activityStatus: operation('ce.activityStatus'),
		component: operation('ce.component'),
		task: operation('ce.task'),
	},
	components: {
		search: operation('components.search'),
		show: operation('components.show'),
		tree: operation('components.tree'),
		getProjects: operation('components.getProjects'),
	},
	duplications: { show: operation('duplications.show') },
	issues: {
		addComment: operation('issues.addComment'),
		assign: operation('issues.assign'),
		authors: operation('issues.authors'),
		changelog: operation('issues.changelog'),
		deleteComment: operation('issues.deleteComment'),
		doTransition: operation('issues.doTransition'),
		editComment: operation('issues.editComment'),
		search: operation('issues.search'),
		setTags: operation('issues.setTags'),
		tags: operation('issues.tags'),
		bulkChange: operation('issues.bulkChange'),
		gitlabSastExport: operation('issues.gitlabSastExport'),
		reindex: operation('issues.reindex'),
		setSeverity: operation('issues.setSeverity'),
	},
	languages: { list: operation('languages.list') },
	measures: {
		component: operation('measures.component'),
		componentTree: operation('measures.componentTree'),
		searchHistory: operation('measures.searchHistory'),
	},
	metrics: {
		search: operation('metrics.search'),
		types: operation('metrics.types'),
	},
	projectAnalyses: {
		search: operation('projectAnalyses.search'),
		createEvent: operation('projectAnalyses.createEvent'),
		delete: operation('projectAnalyses.delete'),
		deleteEvent: operation('projectAnalyses.deleteEvent'),
		updateEvent: operation('projectAnalyses.updateEvent'),
	},
	projectBranches: {
		list: operation('projectBranches.list'),
		delete: operation('projectBranches.delete'),
		rename: operation('projectBranches.rename'),
		setAutomaticDeletionProtection: operation(
			'projectBranches.setAutomaticDeletionProtection',
		),
		setMain: operation('projectBranches.setMain'),
	},
	projectPullRequests: {
		list: operation('projectPullRequests.list'),
		delete: operation('projectPullRequests.delete'),
	},
	projectTags: {
		search: operation('projectTags.search'),
		set: operation('projectTags.set'),
	},
	projects: {
		search: operation('projects.search'),
		bulkDelete: operation('projects.bulkDelete'),
		create: operation('projects.create'),
		delete: operation('projects.delete'),
		exportFindings: operation('projects.exportFindings'),
		getContainsAiCode: operation('projects.getContainsAiCode'),
		licenseUsage: operation('projects.licenseUsage'),
		setContainsAiCode: operation('projects.setContainsAiCode'),
		updateKey: operation('projects.updateKey'),
		updateVisibility: operation('projects.updateVisibility'),
	},
	qualityprofiles: {
		changelog: operation('qualityprofiles.changelog'),
		inheritance: operation('qualityprofiles.inheritance'),
		projects: operation('qualityprofiles.projects'),
		search: operation('qualityprofiles.search'),
		activateRule: operation('qualityprofiles.activateRule'),
		activateRules: operation('qualityprofiles.activateRules'),
		addProject: operation('qualityprofiles.addProject'),
		changeParent: operation('qualityprofiles.changeParent'),
		copy: operation('qualityprofiles.copy'),
		create: operation('qualityprofiles.create'),
		deactivateRule: operation('qualityprofiles.deactivateRule'),
		deactivateRules: operation('qualityprofiles.deactivateRules'),
		delete: operation('qualityprofiles.delete'),
		removeProject: operation('qualityprofiles.removeProject'),
		rename: operation('qualityprofiles.rename'),
		setDefault: operation('qualityprofiles.setDefault'),
	},
	rules: {
		repositories: operation('rules.repositories'),
		search: operation('rules.search'),
		show: operation('rules.show'),
		tags: operation('rules.tags'),
		create: operation('rules.create'),
		delete: operation('rules.delete'),
		update: operation('rules.update'),
	},
	dopTranslation: {
		createOrUpdateBoundProject: operation(
			'dopTranslation.createOrUpdateBoundProject',
		),
		createBoundProject: operation('dopTranslation.createBoundProject'),
		getJFrogEvidence: operation('dopTranslation.getJFrogEvidence'),
		fetchAllDopSettings: operation('dopTranslation.fetchAllDopSettings'),
	},
	usersManagement: {
		searchUsers: operation('usersManagement.searchUsers'),
		createUser: operation('usersManagement.createUser'),
		fetchUser: operation('usersManagement.fetchUser'),
		deactivateUser: operation('usersManagement.deactivateUser'),
		updateUser: operation('usersManagement.updateUser'),
	},
	remediationAgent: {
		createPullRequestJob: operation('remediationAgent.createPullRequestJob'),
		createBacklogJob: operation('remediationAgent.createBacklogJob'),
		getPullRequestJob: operation('remediationAgent.getPullRequestJob'),
		getBlockedRules: operation('remediationAgent.getBlockedRules'),
		getBacklogJob: operation('remediationAgent.getBacklogJob'),
	},
	fixSuggestions: {
		createAiFixSuggestion: operation('fixSuggestions.createAiFixSuggestion'),
		getIssueAiFixSuggestionAvailability: operation(
			'fixSuggestions.getIssueAiFixSuggestionAvailability',
		),
	},
	dashboards: {
		listDashboards: operation('dashboards.listDashboards'),
		createDashboard: operation('dashboards.createDashboard'),
		getDashboard: operation('dashboards.getDashboard'),
		deleteDashboard: operation('dashboards.deleteDashboard'),
		updateDashboard: operation('dashboards.updateDashboard'),
		listBuiltInDashboards: operation('dashboards.listBuiltInDashboards'),
		getBuiltInDashboard: operation('dashboards.getBuiltInDashboard'),
	},
	authorizations: {
		searchGroups: operation('authorizations.searchGroups'),
		createGroup: operation('authorizations.createGroup'),
		searchGroupMemberships: operation('authorizations.searchGroupMemberships'),
		addGroupMembership: operation('authorizations.addGroupMembership'),
		fetchGroup: operation('authorizations.fetchGroup'),
		deleteGroup: operation('authorizations.deleteGroup'),
		updateGroup: operation('authorizations.updateGroup'),
		removeGroupMembership: operation('authorizations.removeGroupMembership'),
	},
	architecture: {
		sdksGet: operation('architecture.sdksGet'),
		sdksPost: operation('architecture.sdksPost'),
		projectRelationshipsGet: operation('architecture.projectRelationshipsGet'),
		projectRelationshipsPost: operation(
			'architecture.projectRelationshipsPost',
		),
		getProjectIntendedArchitectures: operation(
			'architecture.getProjectIntendedArchitectures',
		),
		createProjectIntendedArchitecture: operation(
			'architecture.createProjectIntendedArchitecture',
		),
		getProjectDirectives: operation('architecture.getProjectDirectives'),
		createProjectDirective: operation('architecture.createProjectDirective'),
		patternsGet: operation('architecture.patternsGet'),
		patternsPost: operation('architecture.patternsPost'),
		organizationPlaceholdersGet: operation(
			'architecture.organizationPlaceholdersGet',
		),
		organizationPlaceholdersPost: operation(
			'architecture.organizationPlaceholdersPost',
		),
		organizationModelsGet: operation('architecture.organizationModelsGet'),
		organizationModelsPost: operation('architecture.organizationModelsPost'),
		directivesGet: operation('architecture.directivesGet'),
		directivesPost: operation('architecture.directivesPost'),
		boundaryDescriptorsGet: operation('architecture.boundaryDescriptorsGet'),
		boundaryDescriptorsPost: operation('architecture.boundaryDescriptorsPost'),
		assertionsGet: operation('architecture.assertionsGet'),
		assertionsPost: operation('architecture.assertionsPost'),
		analysisPost: operation('architecture.analysisPost'),
		sdksIdGet: operation('architecture.sdksIdGet'),
		sdksIdDelete: operation('architecture.sdksIdDelete'),
		sdksIdPatch: operation('architecture.sdksIdPatch'),
		projectRelationshipsIdGet: operation(
			'architecture.projectRelationshipsIdGet',
		),
		projectRelationshipsIdDelete: operation(
			'architecture.projectRelationshipsIdDelete',
		),
		projectRelationshipsIdPatch: operation(
			'architecture.projectRelationshipsIdPatch',
		),
		deleteProjectIntendedArchitecture: operation(
			'architecture.deleteProjectIntendedArchitecture',
		),
		updateProjectIntendedArchitecture: operation(
			'architecture.updateProjectIntendedArchitecture',
		),
		getProjectDirective: operation('architecture.getProjectDirective'),
		deleteProjectDirective: operation('architecture.deleteProjectDirective'),
		updateProjectDirective: operation('architecture.updateProjectDirective'),
		patternsIdGet: operation('architecture.patternsIdGet'),
		patternsIdDelete: operation('architecture.patternsIdDelete'),
		patternsIdPatch: operation('architecture.patternsIdPatch'),
		organizationPlaceholdersIdGet: operation(
			'architecture.organizationPlaceholdersIdGet',
		),
		organizationPlaceholdersIdDelete: operation(
			'architecture.organizationPlaceholdersIdDelete',
		),
		organizationPlaceholdersIdPatch: operation(
			'architecture.organizationPlaceholdersIdPatch',
		),
		organizationModelsIdGet: operation('architecture.organizationModelsIdGet'),
		organizationModelsIdDelete: operation(
			'architecture.organizationModelsIdDelete',
		),
		organizationModelsIdPatch: operation(
			'architecture.organizationModelsIdPatch',
		),
		boundaryDescriptorsIdGet: operation(
			'architecture.boundaryDescriptorsIdGet',
		),
		boundaryDescriptorsIdDelete: operation(
			'architecture.boundaryDescriptorsIdDelete',
		),
		boundaryDescriptorsIdPatch: operation(
			'architecture.boundaryDescriptorsIdPatch',
		),
		assertionsIdGet: operation('architecture.assertionsIdGet'),
		assertionsIdDelete: operation('architecture.assertionsIdDelete'),
		assertionsIdPatch: operation('architecture.assertionsIdPatch'),
		udgBundlesGet: operation('architecture.udgBundlesGet'),
		snapshotsGet: operation('architecture.snapshotsGet'),
		getProjectSummaries: operation('architecture.getProjectSummaries'),
		getProjectFindings: operation('architecture.getProjectFindings'),
		projectConfigurationsGet: operation(
			'architecture.projectConfigurationsGet',
		),
		organizationFindingsGet: operation('architecture.organizationFindingsGet'),
		organizationComponentsGet: operation(
			'architecture.organizationComponentsGet',
		),
		organizationComponentsIdGet: operation(
			'architecture.organizationComponentsIdGet',
		),
		organizationArchitecturesGet: operation(
			'architecture.organizationArchitecturesGet',
		),
		externalInterfacesGet: operation('architecture.externalInterfacesGet'),
		directivesIdGet: operation('architecture.directivesIdGet'),
		directivesIdDelete: operation('architecture.directivesIdDelete'),
		getCurrentArchitectures: operation('architecture.getCurrentArchitectures'),
	},
	a3s: {
		createPrivateAnalysis: operation('a3s.createPrivateAnalysis'),
		getPrivateOrgEntitlement: operation('a3s.getPrivateOrgEntitlement'),
	},
	sca: {
		getSbomReport: operation('sca.getSbomReport'),
		getScaRiskReport: operation('sca.getScaRiskReport'),
	},
	onboarding: {
		getOnboardingStatistics: operation('onboarding.getOnboardingStatistics'),
		getOnboardingProjects: operation('onboarding.getOnboardingProjects'),
		getOnboardingOverview: operation('onboarding.getOnboardingOverview'),
		getOnboardingOrganizations: operation(
			'onboarding.getOnboardingOrganizations',
		),
	},
	history: {
		getScaResolutionHistory: operation('history.getScaResolutionHistory'),
		getProjectScaResolution: operation('history.getProjectScaResolution'),
		getProjectMeasures: operation('history.getProjectMeasures'),
		getProjectIssueResolution: operation('history.getProjectIssueResolution'),
		getProjectIssueCounts: operation('history.getProjectIssueCounts'),
		getMeasuresHistory: operation('history.getMeasuresHistory'),
		getIssueResolutionHistory: operation('history.getIssueResolutionHistory'),
		getIssueDensityHistory: operation('history.getIssueDensityHistory'),
		getIssueCountHistory: operation('history.getIssueCountHistory'),
	},
	analysis: {
		getVersion: operation('analysis.getVersion'),
		getJresMetadata: operation('analysis.getJresMetadata'),
		downloadJre: operation('analysis.downloadJre'),
		downloadScannerEngine: operation('analysis.downloadScannerEngine'),
		getActiveRules: operation('analysis.getActiveRules'),
	},
	agentic: {
		searchAgenticJobs: operation('agentic.searchAgenticJobs'),
		downloadJobLogs: operation('agentic.downloadJobLogs'),
	},
	mcpOauth: {
		revokeMcpOAuthAuthorizations: operation(
			'mcpOauth.revokeMcpOAuthAuthorizations',
		),
	},
	almIntegrations: {
		listAzureProjects: operation('almIntegrations.listAzureProjects'),
		listBitbucketserverProjects: operation(
			'almIntegrations.listBitbucketserverProjects',
		),
		searchAzureRepos: operation('almIntegrations.searchAzureRepos'),
		searchBitbucketcloudRepos: operation(
			'almIntegrations.searchBitbucketcloudRepos',
		),
		searchBitbucketserverRepos: operation(
			'almIntegrations.searchBitbucketserverRepos',
		),
		searchGitlabRepos: operation('almIntegrations.searchGitlabRepos'),
		setPat: operation('almIntegrations.setPat'),
	},
	almSettings: {
		countBinding: operation('almSettings.countBinding'),
		createAzure: operation('almSettings.createAzure'),
		createBitbucket: operation('almSettings.createBitbucket'),
		createBitbucketcloud: operation('almSettings.createBitbucketcloud'),
		createGithub: operation('almSettings.createGithub'),
		createGitlab: operation('almSettings.createGitlab'),
		delete: operation('almSettings.delete'),
		deleteBinding: operation('almSettings.deleteBinding'),
		getBinding: operation('almSettings.getBinding'),
		list: operation('almSettings.list'),
		listDefinitions: operation('almSettings.listDefinitions'),
		updateAzure: operation('almSettings.updateAzure'),
		updateBitbucket: operation('almSettings.updateBitbucket'),
		updateBitbucketcloud: operation('almSettings.updateBitbucketcloud'),
		updateGithub: operation('almSettings.updateGithub'),
		updateGitlab: operation('almSettings.updateGitlab'),
		validate: operation('almSettings.validate'),
	},
	analysisCache: { get: operation('analysisCache.get') },
	applications: {
		addProject: operation('applications.addProject'),
		create: operation('applications.create'),
		createBranch: operation('applications.createBranch'),
		delete: operation('applications.delete'),
		deleteBranch: operation('applications.deleteBranch'),
		removeProject: operation('applications.removeProject'),
		setTags: operation('applications.setTags'),
		show: operation('applications.show'),
		update: operation('applications.update'),
		updateBranch: operation('applications.updateBranch'),
	},
	auditLogs: { download: operation('auditLogs.download') },
	editions: { activateGracePeriod: operation('editions.activateGracePeriod') },
	newCodePeriods: {
		list: operation('newCodePeriods.list'),
		set: operation('newCodePeriods.set'),
		show: operation('newCodePeriods.show'),
		unset: operation('newCodePeriods.unset'),
	},
	notifications: {
		add: operation('notifications.add'),
		list: operation('notifications.list'),
		remove: operation('notifications.remove'),
	},
	permissions: {
		addGroup: operation('permissions.addGroup'),
		addGroupToTemplate: operation('permissions.addGroupToTemplate'),
		addProjectCreatorToTemplate: operation(
			'permissions.addProjectCreatorToTemplate',
		),
		addUser: operation('permissions.addUser'),
		addUserToTemplate: operation('permissions.addUserToTemplate'),
		applyTemplate: operation('permissions.applyTemplate'),
		bulkApplyTemplate: operation('permissions.bulkApplyTemplate'),
		createTemplate: operation('permissions.createTemplate'),
		deleteTemplate: operation('permissions.deleteTemplate'),
		removeGroup: operation('permissions.removeGroup'),
		removeGroupFromTemplate: operation('permissions.removeGroupFromTemplate'),
		removeProjectCreatorFromTemplate: operation(
			'permissions.removeProjectCreatorFromTemplate',
		),
		removeUser: operation('permissions.removeUser'),
		removeUserFromTemplate: operation('permissions.removeUserFromTemplate'),
		searchTemplates: operation('permissions.searchTemplates'),
		setDefaultTemplate: operation('permissions.setDefaultTemplate'),
		updateTemplate: operation('permissions.updateTemplate'),
	},
	projectLinks: {
		create: operation('projectLinks.create'),
		delete: operation('projectLinks.delete'),
		search: operation('projectLinks.search'),
	},
	qualitygates: {
		addGroup: operation('qualitygates.addGroup'),
		addUser: operation('qualitygates.addUser'),
		copy: operation('qualitygates.copy'),
		create: operation('qualitygates.create'),
		createCondition: operation('qualitygates.createCondition'),
		deleteCondition: operation('qualitygates.deleteCondition'),
		deselect: operation('qualitygates.deselect'),
		destroy: operation('qualitygates.destroy'),
		getByProject: operation('qualitygates.getByProject'),
		list: operation('qualitygates.list'),
		projectStatus: operation('qualitygates.projectStatus'),
		removeGroup: operation('qualitygates.removeGroup'),
		removeUser: operation('qualitygates.removeUser'),
		rename: operation('qualitygates.rename'),
		search: operation('qualitygates.search'),
		searchGroups: operation('qualitygates.searchGroups'),
		searchUsers: operation('qualitygates.searchUsers'),
		select: operation('qualitygates.select'),
		setAsDefault: operation('qualitygates.setAsDefault'),
		show: operation('qualitygates.show'),
		updateCondition: operation('qualitygates.updateCondition'),
	},
	views: {
		addApplication: operation('views.addApplication'),
		addApplicationBranch: operation('views.addApplicationBranch'),
		addPortfolio: operation('views.addPortfolio'),
		addProject: operation('views.addProject'),
		addProjectBranch: operation('views.addProjectBranch'),
		applications: operation('views.applications'),
		create: operation('views.create'),
		delete: operation('views.delete'),
		list: operation('views.list'),
		move: operation('views.move'),
		moveOptions: operation('views.moveOptions'),
		portfolios: operation('views.portfolios'),
		removeApplication: operation('views.removeApplication'),
		removeApplicationBranch: operation('views.removeApplicationBranch'),
		removePortfolio: operation('views.removePortfolio'),
		removeProject: operation('views.removeProject'),
		removeProjectBranch: operation('views.removeProjectBranch'),
		setManualMode: operation('views.setManualMode'),
		setNoneMode: operation('views.setNoneMode'),
		setRegexpMode: operation('views.setRegexpMode'),
		setRemainingProjectsMode: operation('views.setRemainingProjectsMode'),
		setTagsMode: operation('views.setTagsMode'),
		show: operation('views.show'),
		update: operation('views.update'),
	},
	webhooks: {
		create: operation('webhooks.create'),
		delete: operation('webhooks.delete'),
		list: operation('webhooks.list'),
		update: operation('webhooks.update'),
	},
};
