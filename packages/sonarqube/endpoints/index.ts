import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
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

// Record keys can contain caller data. Only expose names declared by
// the schema, treating the remaining path as unknown.
function inputPath(schema: z.ZodType, path: PropertyKey[]) {
	let current: unknown = schema;
	return (
		path
			.map((part) => {
				while (
					current instanceof z.ZodOptional ||
					current instanceof z.ZodNullable
				)
					current = current.unwrap();
				if (current instanceof z.ZodArray && typeof part === 'number') {
					current = current.element;
					return String(part);
				}
				if (
					current instanceof z.ZodObject &&
					typeof part === 'string' &&
					Object.hasOwn(current.shape, part)
				) {
					current = current.shape[part];
					return part;
				}
				current = undefined;
				return 'field';
			})
			.join('.') || 'request'
	);
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SonarQubeContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			if (issue?.code === 'custom' && issue.message.startsWith('Use '))
				throw new Error(issue.message);
			const path = inputPath(inputs[id], issue?.path ?? []);
			throw new Error('Invalid ' + id + ' input at ' + path);
		}
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success && id === 'favorites.search')
			throw new Error(
				'Unexpected connection check response. Paste only the server address.',
			);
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
		createWithVisibility: operation('projects.createWithVisibility'),
	},
	qualityProfiles: {
		changelog: operation('qualityProfiles.changelog'),
		inheritance: operation('qualityProfiles.inheritance'),
		projects: operation('qualityProfiles.projects'),
		search: operation('qualityProfiles.search'),
		activateRule: operation('qualityProfiles.activateRule'),
		activateRules: operation('qualityProfiles.activateRules'),
		addProject: operation('qualityProfiles.addProject'),
		changeParent: operation('qualityProfiles.changeParent'),
		copy: operation('qualityProfiles.copy'),
		create: operation('qualityProfiles.create'),
		deactivateRule: operation('qualityProfiles.deactivateRule'),
		deactivateRules: operation('qualityProfiles.deactivateRules'),
		delete: operation('qualityProfiles.delete'),
		removeProject: operation('qualityProfiles.removeProject'),
		rename: operation('qualityProfiles.rename'),
		setDefault: operation('qualityProfiles.setDefault'),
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
		list: operation('dashboards.list'),
		create: operation('dashboards.create'),
		get: operation('dashboards.get'),
		delete: operation('dashboards.delete'),
		update: operation('dashboards.update'),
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
		getSdks: operation('architecture.getSdks'),
		createSdks: operation('architecture.createSdks'),
		getProjectRelationships: operation('architecture.getProjectRelationships'),
		createProjectRelationships: operation(
			'architecture.createProjectRelationships',
		),
		getProjectIntendedArchitectures: operation(
			'architecture.getProjectIntendedArchitectures',
		),
		createProjectIntendedArchitecture: operation(
			'architecture.createProjectIntendedArchitecture',
		),
		getProjectDirectives: operation('architecture.getProjectDirectives'),
		createProjectDirective: operation('architecture.createProjectDirective'),
		getPatterns: operation('architecture.getPatterns'),
		createPatterns: operation('architecture.createPatterns'),
		getOrganizationPlaceholders: operation(
			'architecture.getOrganizationPlaceholders',
		),
		createOrganizationPlaceholders: operation(
			'architecture.createOrganizationPlaceholders',
		),
		getOrganizationModels: operation('architecture.getOrganizationModels'),
		createOrganizationModels: operation(
			'architecture.createOrganizationModels',
		),
		getDirectives: operation('architecture.getDirectives'),
		createDirectives: operation('architecture.createDirectives'),
		getBoundaryDescriptors: operation('architecture.getBoundaryDescriptors'),
		createBoundaryDescriptors: operation(
			'architecture.createBoundaryDescriptors',
		),
		getAssertions: operation('architecture.getAssertions'),
		createAssertions: operation('architecture.createAssertions'),
		createAnalysis: operation('architecture.createAnalysis'),
		getSdksById: operation('architecture.getSdksById'),
		deleteSdks: operation('architecture.deleteSdks'),
		updateSdks: operation('architecture.updateSdks'),
		getProjectRelationshipsById: operation(
			'architecture.getProjectRelationshipsById',
		),
		deleteProjectRelationships: operation(
			'architecture.deleteProjectRelationships',
		),
		updateProjectRelationships: operation(
			'architecture.updateProjectRelationships',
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
		getPatternsById: operation('architecture.getPatternsById'),
		deletePatterns: operation('architecture.deletePatterns'),
		updatePatterns: operation('architecture.updatePatterns'),
		getOrganizationPlaceholdersById: operation(
			'architecture.getOrganizationPlaceholdersById',
		),
		deleteOrganizationPlaceholders: operation(
			'architecture.deleteOrganizationPlaceholders',
		),
		updateOrganizationPlaceholders: operation(
			'architecture.updateOrganizationPlaceholders',
		),
		getOrganizationModelsById: operation(
			'architecture.getOrganizationModelsById',
		),
		deleteOrganizationModels: operation(
			'architecture.deleteOrganizationModels',
		),
		updateOrganizationModels: operation(
			'architecture.updateOrganizationModels',
		),
		getBoundaryDescriptorsById: operation(
			'architecture.getBoundaryDescriptorsById',
		),
		deleteBoundaryDescriptors: operation(
			'architecture.deleteBoundaryDescriptors',
		),
		updateBoundaryDescriptors: operation(
			'architecture.updateBoundaryDescriptors',
		),
		getAssertionsById: operation('architecture.getAssertionsById'),
		deleteAssertions: operation('architecture.deleteAssertions'),
		updateAssertions: operation('architecture.updateAssertions'),
		getUdgBundles: operation('architecture.getUdgBundles'),
		getSnapshots: operation('architecture.getSnapshots'),
		getProjectSummaries: operation('architecture.getProjectSummaries'),
		getProjectFindings: operation('architecture.getProjectFindings'),
		getProjectConfigurations: operation(
			'architecture.getProjectConfigurations',
		),
		getOrganizationFindings: operation('architecture.getOrganizationFindings'),
		getOrganizationComponents: operation(
			'architecture.getOrganizationComponents',
		),
		getOrganizationComponentsById: operation(
			'architecture.getOrganizationComponentsById',
		),
		getOrganizationArchitectures: operation(
			'architecture.getOrganizationArchitectures',
		),
		getExternalInterfaces: operation('architecture.getExternalInterfaces'),
		getDirectivesById: operation('architecture.getDirectivesById'),
		deleteDirectives: operation('architecture.deleteDirectives'),
		getCurrentArchitectures: operation('architecture.getCurrentArchitectures'),
	},
	sca: {
		getSbomReport: operation('sca.getSbomReport'),
		getRiskReport: operation('sca.getRiskReport'),
	},
	onboarding: {
		getStatistics: operation('onboarding.getStatistics'),
		getProjects: operation('onboarding.getProjects'),
		getOverview: operation('onboarding.getOverview'),
		getOrganizations: operation('onboarding.getOrganizations'),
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
		searchJobs: operation('agentic.searchJobs'),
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
		createWithVisibility: operation('applications.createWithVisibility'),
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
	qualityGates: {
		addGroup: operation('qualityGates.addGroup'),
		addUser: operation('qualityGates.addUser'),
		copy: operation('qualityGates.copy'),
		create: operation('qualityGates.create'),
		createCondition: operation('qualityGates.createCondition'),
		deleteCondition: operation('qualityGates.deleteCondition'),
		deselect: operation('qualityGates.deselect'),
		destroy: operation('qualityGates.destroy'),
		getByProject: operation('qualityGates.getByProject'),
		list: operation('qualityGates.list'),
		projectStatus: operation('qualityGates.projectStatus'),
		removeGroup: operation('qualityGates.removeGroup'),
		removeUser: operation('qualityGates.removeUser'),
		rename: operation('qualityGates.rename'),
		search: operation('qualityGates.search'),
		searchGroups: operation('qualityGates.searchGroups'),
		searchUsers: operation('qualityGates.searchUsers'),
		select: operation('qualityGates.select'),
		setAsDefault: operation('qualityGates.setAsDefault'),
		show: operation('qualityGates.show'),
		updateCondition: operation('qualityGates.updateCondition'),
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
