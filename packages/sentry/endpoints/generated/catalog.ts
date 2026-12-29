// Generated from getsentry/sentry-api-schema@d8e95f7f3c95. Run the Sentry generator to update.
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { schemaEntry } from '../openapi-schema';
import { createSentryOperation as op } from '../operations';
export const sentryGeneratedEndpointsNested = {
	aiConversations: {
		get: op('aiConversations.get'),
		list: op('aiConversations.list'),
	},
	alertWorkflows: {
		bulkDelete: op('alertWorkflows.bulkDelete'),
		bulkUpdate: op('alertWorkflows.bulkUpdate'),
		create: op('alertWorkflows.create'),
		delete: op('alertWorkflows.delete'),
		listAvailableActions: op('alertWorkflows.listAvailableActions'),
		update: op('alertWorkflows.update'),
	},
	apiIndex: {
		get: op('apiIndex.get'),
	},
	authTokens: {
		create: op('authTokens.create'),
		delete: op('authTokens.delete'),
		list: op('authTokens.list'),
	},
	chunkUpload: {
		getOptions: op('chunkUpload.getOptions'),
		upload: op('chunkUpload.upload'),
	},
	clientKeys: {
		create: op('clientKeys.create'),
		delete: op('clientKeys.delete'),
		get: op('clientKeys.get'),
		list: op('clientKeys.list'),
		listForOrganization: op('clientKeys.listForOrganization'),
		lookupDsn: op('clientKeys.lookupDsn'),
		update: op('clientKeys.update'),
	},
	codeMappings: {
		bulkUpsert: op('codeMappings.bulkUpsert'),
		create: op('codeMappings.create'),
		delete: op('codeMappings.delete'),
		getStacktraceLink: op('codeMappings.getStacktraceLink'),
		list: op('codeMappings.list'),
		listStackPrefixes: op('codeMappings.listStackPrefixes'),
		update: op('codeMappings.update'),
	},
	codeowners: {
		create: op('codeowners.create'),
		delete: op('codeowners.delete'),
		get: op('codeowners.get'),
		list: op('codeowners.list'),
		listAssociations: op('codeowners.listAssociations'),
		update: op('codeowners.update'),
	},
	customInboundFilters: {
		create: op('customInboundFilters.create'),
		delete: op('customInboundFilters.delete'),
		get: op('customInboundFilters.get'),
		list: op('customInboundFilters.list'),
		update: op('customInboundFilters.update'),
	},
	dashboards: {
		create: op('dashboards.create'),
		delete: op('dashboards.delete'),
		get: op('dashboards.get'),
		list: op('dashboards.list'),
		listRevisions: op('dashboards.listRevisions'),
		restoreRevision: op('dashboards.restoreRevision'),
		update: op('dashboards.update'),
	},
	dataForwarders: {
		create: op('dataForwarders.create'),
		delete: op('dataForwarders.delete'),
		list: op('dataForwarders.list'),
		update: op('dataForwarders.update'),
	},
	debugFiles: {
		assemble: op('debugFiles.assemble'),
		list: op('debugFiles.list'),
	},
	deploys: {
		create: op('deploys.create'),
	},
	detectors: {
		bulkDelete: op('detectors.bulkDelete'),
		bulkUpdate: op('detectors.bulkUpdate'),
		create: op('detectors.create'),
		delete: op('detectors.delete'),
		get: op('detectors.get'),
		list: op('detectors.list'),
		update: op('detectors.update'),
	},
	discoverQueries: {
		create: op('discoverQueries.create'),
		delete: op('discoverQueries.delete'),
		get: op('discoverQueries.get'),
		list: op('discoverQueries.list'),
		update: op('discoverQueries.update'),
	},
	environments: {
		bulkUpdate: op('environments.bulkUpdate'),
		get: op('environments.get'),
		list: op('environments.list'),
		listForProject: op('environments.listForProject'),
		update: op('environments.update'),
	},
	events: {
		getAttachment: op('events.getAttachment'),
		getSourceMapDebug: op('events.getSourceMapDebug'),
		listAttachments: op('events.listAttachments'),
		query: op('events.query'),
		queryTimeseries: op('events.queryTimeseries'),
		resolveId: op('events.resolveId'),
	},
	explore: {
		starServiceSpan: op('explore.starServiceSpan'),
		unstarServiceSpan: op('explore.unstarServiceSpan'),
	},
	externalTeams: {
		create: op('externalTeams.create'),
		delete: op('externalTeams.delete'),
		update: op('externalTeams.update'),
	},
	externalUsers: {
		create: op('externalUsers.create'),
		delete: op('externalUsers.delete'),
		update: op('externalUsers.update'),
	},
	flags: {
		getLog: op('flags.getLog'),
		listLogs: op('flags.listLogs'),
	},
	inboundFilters: {
		list: op('inboundFilters.list'),
		update: op('inboundFilters.update'),
	},
	integrations: {
		delete: op('integrations.delete'),
		get: op('integrations.get'),
		list: op('integrations.list'),
		listChannels: op('integrations.listChannels'),
		listProviders: op('integrations.listProviders'),
		listRepositories: op('integrations.listRepositories'),
		validateChannel: op('integrations.validateChannel'),
	},
	issueViews: {
		create: op('issueViews.create'),
		list: op('issueViews.list'),
	},
	issues: {
		bulkDelete: op('issues.bulkDelete'),
		bulkDeleteForProject: op('issues.bulkDeleteForProject'),
		bulkUpdate: op('issues.bulkUpdate'),
		bulkUpdateForProject: op('issues.bulkUpdateForProject'),
		createExternalIssue: op('issues.createExternalIssue'),
		deleteExternalIssue: op('issues.deleteExternalIssue'),
		getAutofix: op('issues.getAutofix'),
		getEvent: op('issues.getEvent'),
		getIntegrationConfig: op('issues.getIntegrationConfig'),
		getShared: op('issues.getShared'),
		getTag: op('issues.getTag'),
		linkExternalIssue: op('issues.linkExternalIssue'),
		listEvents: op('issues.listEvents'),
		listExternalIssues: op('issues.listExternalIssues'),
		listForOrganization: op('issues.listForOrganization'),
		listHashes: op('issues.listHashes'),
		listIntegrations: op('issues.listIntegrations'),
		listTagValues: op('issues.listTagValues'),
		resolveShortId: op('issues.resolveShortId'),
		startAutofix: op('issues.startAutofix'),
		unlinkExternalIssue: op('issues.unlinkExternalIssue'),
	},
	members: {
		add: op('members.add'),
		addToTeam: op('members.addToTeam'),
		delete: op('members.delete'),
		get: op('members.get'),
		list: op('members.list'),
		removeFromTeam: op('members.removeFromTeam'),
		update: op('members.update'),
		updateTeamRole: op('members.updateTeamRole'),
	},
	monitors: {
		create: op('monitors.create'),
		delete: op('monitors.delete'),
		deleteForProject: op('monitors.deleteForProject'),
		get: op('monitors.get'),
		getForProject: op('monitors.getForProject'),
		list: op('monitors.list'),
		listCheckins: op('monitors.listCheckins'),
		listCheckinsForProject: op('monitors.listCheckinsForProject'),
		update: op('monitors.update'),
		updateForProject: op('monitors.updateForProject'),
	},
	notebooks: {
		create: op('notebooks.create'),
		createBlock: op('notebooks.createBlock'),
		deleteBlock: op('notebooks.deleteBlock'),
		get: op('notebooks.get'),
		reorderBlocks: op('notebooks.reorderBlocks'),
		updateBlock: op('notebooks.updateBlock'),
	},
	notificationActions: {
		create: op('notificationActions.create'),
		delete: op('notificationActions.delete'),
		get: op('notificationActions.get'),
		list: op('notificationActions.list'),
		update: op('notificationActions.update'),
	},
	ownership: {
		update: op('ownership.update'),
	},
	preprod: {
		assembleArtifact: op('preprod.assembleArtifact'),
		deleteSnapshot: op('preprod.deleteSnapshot'),
		getInstallDetails: op('preprod.getInstallDetails'),
		getLatestBaseSnapshot: op('preprod.getLatestBaseSnapshot'),
		getLatestInstallableBuild: op('preprod.getLatestInstallableBuild'),
		getSizeAnalysis: op('preprod.getSizeAnalysis'),
		getSizeAnalysisStatusCheckRules: op(
			'preprod.getSizeAnalysisStatusCheckRules',
		),
		getSnapshot: op('preprod.getSnapshot'),
		getSnapshotArchiveStatus: op('preprod.getSnapshotArchiveStatus'),
		getSnapshotImage: op('preprod.getSnapshotImage'),
		getSnapshotStatusCheckRules: op('preprod.getSnapshotStatusCheckRules'),
		skipSizeAnalysisStatusCheck: op('preprod.skipSizeAnalysisStatusCheck'),
		skipSnapshotStatusCheck: op('preprod.skipSnapshotStatusCheck'),
		startSnapshotArchive: op('preprod.startSnapshotArchive'),
		uploadSnapshot: op('preprod.uploadSnapshot'),
	},
	profiling: {
		getFlamegraph: op('profiling.getFlamegraph'),
		getProfile: op('profiling.getProfile'),
		listChunks: op('profiling.listChunks'),
	},
	projects: {
		addTeam: op('projects.addTeam'),
		createInOrganization: op('projects.createInOrganization'),
		listMembers: op('projects.listMembers'),
		listTeams: op('projects.listTeams'),
		listUsers: op('projects.listUsers'),
		removeTeam: op('projects.removeTeam'),
	},
	releases: {
		assembleArtifactBundle: op('releases.assembleArtifactBundle'),
		deleteFile: op('releases.deleteFile'),
		deleteFileForProject: op('releases.deleteFileForProject'),
		getFile: op('releases.getFile'),
		getFileForProject: op('releases.getFileForProject'),
		getPreviousWithCommits: op('releases.getPreviousWithCommits'),
		getSetupCompletion: op('releases.getSetupCompletion'),
		listCommitFiles: op('releases.listCommitFiles'),
		listCommits: op('releases.listCommits'),
		listCommitsForProject: op('releases.listCommitsForProject'),
		listFiles: op('releases.listFiles'),
		listFilesForProject: op('releases.listFilesForProject'),
		listForProject: op('releases.listForProject'),
		listThresholdStatuses: op('releases.listThresholdStatuses'),
		updateFile: op('releases.updateFile'),
		updateFileForProject: op('releases.updateFileForProject'),
		uploadFile: op('releases.uploadFile'),
		uploadFileForProject: op('releases.uploadFileForProject'),
	},
	replays: {
		count: op('replays.count'),
		createDeletionJob: op('replays.createDeletionJob'),
		delete: op('replays.delete'),
		get: op('replays.get'),
		getDeletionJob: op('replays.getDeletionJob'),
		getRecordingSegment: op('replays.getRecordingSegment'),
		list: op('replays.list'),
		listClicks: op('replays.listClicks'),
		listDeletionJobs: op('replays.listDeletionJobs'),
		listRecordingSegments: op('replays.listRecordingSegments'),
		listSelectors: op('replays.listSelectors'),
		listViewedBy: op('replays.listViewedBy'),
	},
	repositories: {
		linkToProject: op('repositories.linkToProject'),
		list: op('repositories.list'),
		listCommits: op('repositories.listCommits'),
		listForProject: op('repositories.listForProject'),
		updateSettings: op('repositories.updateSettings'),
	},
	scim: {
		deleteGroup: op('scim.deleteGroup'),
		deleteUser: op('scim.deleteUser'),
		getGroup: op('scim.getGroup'),
		getResourceType: op('scim.getResourceType'),
		getSchema: op('scim.getSchema'),
		getServiceProviderConfig: op('scim.getServiceProviderConfig'),
		getUser: op('scim.getUser'),
		listGroups: op('scim.listGroups'),
		listResourceTypes: op('scim.listResourceTypes'),
		listUsers: op('scim.listUsers'),
		provisionGroup: op('scim.provisionGroup'),
		provisionUser: op('scim.provisionUser'),
		updateGroup: op('scim.updateGroup'),
		updateUser: op('scim.updateUser'),
	},
	seer: {
		addRepositories: op('seer.addRepositories'),
		listModels: op('seer.listModels'),
		listRepositories: op('seer.listRepositories'),
		replaceRepositories: op('seer.replaceRepositories'),
	},
	sentryAppInstallations: {
		deleteExternalIssue: op('sentryAppInstallations.deleteExternalIssue'),
		executeExternalIssueAction: op(
			'sentryAppInstallations.executeExternalIssueAction',
		),
		getExternalRequestOptions: op(
			'sentryAppInstallations.getExternalRequestOptions',
		),
		upsertExternalIssue: op('sentryAppInstallations.upsertExternalIssue'),
	},
	sentryApps: {
		delete: op('sentryApps.delete'),
		get: op('sentryApps.get'),
		list: op('sentryApps.list'),
		listComponents: op('sentryApps.listComponents'),
		listInstallations: op('sentryApps.listInstallations'),
		update: op('sentryApps.update'),
	},
	serviceHooks: {
		create: op('serviceHooks.create'),
		delete: op('serviceHooks.delete'),
		get: op('serviceHooks.get'),
		list: op('serviceHooks.list'),
		update: op('serviceHooks.update'),
	},
	spikeProtection: {
		disable: op('spikeProtection.disable'),
		enable: op('spikeProtection.enable'),
	},
	stats: {
		getSessions: op('stats.getSessions'),
		getSummary: op('stats.getSummary'),
		listDroppedEvents: op('stats.listDroppedEvents'),
		listForProject: op('stats.listForProject'),
		listRelayUsage: op('stats.listRelayUsage'),
		query: op('stats.query'),
	},
	symbolSources: {
		add: op('symbolSources.add'),
		delete: op('symbolSources.delete'),
		list: op('symbolSources.list'),
		update: op('symbolSources.update'),
	},
	tags: {
		list: op('tags.list'),
		listValues: op('tags.listValues'),
	},
	teams: {
		listMembers: op('teams.listMembers'),
		listMine: op('teams.listMine'),
		listProjects: op('teams.listProjects'),
	},
	traces: {
		get: op('traces.get'),
		getItem: op('traces.getItem'),
		getItemStats: op('traces.getItemStats'),
		getMeta: op('traces.getMeta'),
		listItemAttributes: op('traces.listItemAttributes'),
		listLogs: op('traces.listLogs'),
		listMetrics: op('traces.listMetrics'),
	},
	userFeedback: {
		list: op('userFeedback.list'),
	},
	users: {
		get: op('users.get'),
	},
} as const;
export const sentryGeneratedEndpointSchemas = {
	'aiConversations.get': schemaEntry('aiConversations.get'),
	'aiConversations.list': schemaEntry('aiConversations.list'),
	'alertWorkflows.bulkDelete': schemaEntry('alertWorkflows.bulkDelete'),
	'alertWorkflows.bulkUpdate': schemaEntry('alertWorkflows.bulkUpdate'),
	'alertWorkflows.create': schemaEntry('alertWorkflows.create'),
	'alertWorkflows.delete': schemaEntry('alertWorkflows.delete'),
	'alertWorkflows.listAvailableActions': schemaEntry(
		'alertWorkflows.listAvailableActions',
	),
	'alertWorkflows.update': schemaEntry('alertWorkflows.update'),
	'apiIndex.get': schemaEntry('apiIndex.get'),
	'authTokens.create': schemaEntry('authTokens.create'),
	'authTokens.delete': schemaEntry('authTokens.delete'),
	'authTokens.list': schemaEntry('authTokens.list'),
	'chunkUpload.getOptions': schemaEntry('chunkUpload.getOptions'),
	'chunkUpload.upload': schemaEntry('chunkUpload.upload'),
	'clientKeys.create': schemaEntry('clientKeys.create'),
	'clientKeys.delete': schemaEntry('clientKeys.delete'),
	'clientKeys.get': schemaEntry('clientKeys.get'),
	'clientKeys.list': schemaEntry('clientKeys.list'),
	'clientKeys.listForOrganization': schemaEntry(
		'clientKeys.listForOrganization',
	),
	'clientKeys.lookupDsn': schemaEntry('clientKeys.lookupDsn'),
	'clientKeys.update': schemaEntry('clientKeys.update'),
	'codeMappings.bulkUpsert': schemaEntry('codeMappings.bulkUpsert'),
	'codeMappings.create': schemaEntry('codeMappings.create'),
	'codeMappings.delete': schemaEntry('codeMappings.delete'),
	'codeMappings.getStacktraceLink': schemaEntry(
		'codeMappings.getStacktraceLink',
	),
	'codeMappings.list': schemaEntry('codeMappings.list'),
	'codeMappings.listStackPrefixes': schemaEntry(
		'codeMappings.listStackPrefixes',
	),
	'codeMappings.update': schemaEntry('codeMappings.update'),
	'codeowners.create': schemaEntry('codeowners.create'),
	'codeowners.delete': schemaEntry('codeowners.delete'),
	'codeowners.get': schemaEntry('codeowners.get'),
	'codeowners.list': schemaEntry('codeowners.list'),
	'codeowners.listAssociations': schemaEntry('codeowners.listAssociations'),
	'codeowners.update': schemaEntry('codeowners.update'),
	'customInboundFilters.create': schemaEntry('customInboundFilters.create'),
	'customInboundFilters.delete': schemaEntry('customInboundFilters.delete'),
	'customInboundFilters.get': schemaEntry('customInboundFilters.get'),
	'customInboundFilters.list': schemaEntry('customInboundFilters.list'),
	'customInboundFilters.update': schemaEntry('customInboundFilters.update'),
	'dashboards.create': schemaEntry('dashboards.create'),
	'dashboards.delete': schemaEntry('dashboards.delete'),
	'dashboards.get': schemaEntry('dashboards.get'),
	'dashboards.list': schemaEntry('dashboards.list'),
	'dashboards.listRevisions': schemaEntry('dashboards.listRevisions'),
	'dashboards.restoreRevision': schemaEntry('dashboards.restoreRevision'),
	'dashboards.update': schemaEntry('dashboards.update'),
	'dataForwarders.create': schemaEntry('dataForwarders.create'),
	'dataForwarders.delete': schemaEntry('dataForwarders.delete'),
	'dataForwarders.list': schemaEntry('dataForwarders.list'),
	'dataForwarders.update': schemaEntry('dataForwarders.update'),
	'debugFiles.assemble': schemaEntry('debugFiles.assemble'),
	'debugFiles.list': schemaEntry('debugFiles.list'),
	'deploys.create': schemaEntry('deploys.create'),
	'detectors.bulkDelete': schemaEntry('detectors.bulkDelete'),
	'detectors.bulkUpdate': schemaEntry('detectors.bulkUpdate'),
	'detectors.create': schemaEntry('detectors.create'),
	'detectors.delete': schemaEntry('detectors.delete'),
	'detectors.get': schemaEntry('detectors.get'),
	'detectors.list': schemaEntry('detectors.list'),
	'detectors.update': schemaEntry('detectors.update'),
	'discoverQueries.create': schemaEntry('discoverQueries.create'),
	'discoverQueries.delete': schemaEntry('discoverQueries.delete'),
	'discoverQueries.get': schemaEntry('discoverQueries.get'),
	'discoverQueries.list': schemaEntry('discoverQueries.list'),
	'discoverQueries.update': schemaEntry('discoverQueries.update'),
	'environments.bulkUpdate': schemaEntry('environments.bulkUpdate'),
	'environments.get': schemaEntry('environments.get'),
	'environments.list': schemaEntry('environments.list'),
	'environments.listForProject': schemaEntry('environments.listForProject'),
	'environments.update': schemaEntry('environments.update'),
	'events.getAttachment': schemaEntry('events.getAttachment'),
	'events.getSourceMapDebug': schemaEntry('events.getSourceMapDebug'),
	'events.listAttachments': schemaEntry('events.listAttachments'),
	'events.query': schemaEntry('events.query'),
	'events.queryTimeseries': schemaEntry('events.queryTimeseries'),
	'events.resolveId': schemaEntry('events.resolveId'),
	'explore.starServiceSpan': schemaEntry('explore.starServiceSpan'),
	'explore.unstarServiceSpan': schemaEntry('explore.unstarServiceSpan'),
	'externalTeams.create': schemaEntry('externalTeams.create'),
	'externalTeams.delete': schemaEntry('externalTeams.delete'),
	'externalTeams.update': schemaEntry('externalTeams.update'),
	'externalUsers.create': schemaEntry('externalUsers.create'),
	'externalUsers.delete': schemaEntry('externalUsers.delete'),
	'externalUsers.update': schemaEntry('externalUsers.update'),
	'flags.getLog': schemaEntry('flags.getLog'),
	'flags.listLogs': schemaEntry('flags.listLogs'),
	'inboundFilters.list': schemaEntry('inboundFilters.list'),
	'inboundFilters.update': schemaEntry('inboundFilters.update'),
	'integrations.delete': schemaEntry('integrations.delete'),
	'integrations.get': schemaEntry('integrations.get'),
	'integrations.list': schemaEntry('integrations.list'),
	'integrations.listChannels': schemaEntry('integrations.listChannels'),
	'integrations.listProviders': schemaEntry('integrations.listProviders'),
	'integrations.listRepositories': schemaEntry('integrations.listRepositories'),
	'integrations.validateChannel': schemaEntry('integrations.validateChannel'),
	'issueViews.create': schemaEntry('issueViews.create'),
	'issueViews.list': schemaEntry('issueViews.list'),
	'issues.bulkDelete': schemaEntry('issues.bulkDelete'),
	'issues.bulkDeleteForProject': schemaEntry('issues.bulkDeleteForProject'),
	'issues.bulkUpdate': schemaEntry('issues.bulkUpdate'),
	'issues.bulkUpdateForProject': schemaEntry('issues.bulkUpdateForProject'),
	'issues.createExternalIssue': schemaEntry('issues.createExternalIssue'),
	'issues.deleteExternalIssue': schemaEntry('issues.deleteExternalIssue'),
	'issues.getAutofix': schemaEntry('issues.getAutofix'),
	'issues.getEvent': schemaEntry('issues.getEvent'),
	'issues.getIntegrationConfig': schemaEntry('issues.getIntegrationConfig'),
	'issues.getShared': schemaEntry('issues.getShared'),
	'issues.getTag': schemaEntry('issues.getTag'),
	'issues.linkExternalIssue': schemaEntry('issues.linkExternalIssue'),
	'issues.listEvents': schemaEntry('issues.listEvents'),
	'issues.listExternalIssues': schemaEntry('issues.listExternalIssues'),
	'issues.listForOrganization': schemaEntry('issues.listForOrganization'),
	'issues.listHashes': schemaEntry('issues.listHashes'),
	'issues.listIntegrations': schemaEntry('issues.listIntegrations'),
	'issues.listTagValues': schemaEntry('issues.listTagValues'),
	'issues.resolveShortId': schemaEntry('issues.resolveShortId'),
	'issues.startAutofix': schemaEntry('issues.startAutofix'),
	'issues.unlinkExternalIssue': schemaEntry('issues.unlinkExternalIssue'),
	'members.add': schemaEntry('members.add'),
	'members.addToTeam': schemaEntry('members.addToTeam'),
	'members.delete': schemaEntry('members.delete'),
	'members.get': schemaEntry('members.get'),
	'members.list': schemaEntry('members.list'),
	'members.removeFromTeam': schemaEntry('members.removeFromTeam'),
	'members.update': schemaEntry('members.update'),
	'members.updateTeamRole': schemaEntry('members.updateTeamRole'),
	'monitors.create': schemaEntry('monitors.create'),
	'monitors.delete': schemaEntry('monitors.delete'),
	'monitors.deleteForProject': schemaEntry('monitors.deleteForProject'),
	'monitors.get': schemaEntry('monitors.get'),
	'monitors.getForProject': schemaEntry('monitors.getForProject'),
	'monitors.list': schemaEntry('monitors.list'),
	'monitors.listCheckins': schemaEntry('monitors.listCheckins'),
	'monitors.listCheckinsForProject': schemaEntry(
		'monitors.listCheckinsForProject',
	),
	'monitors.update': schemaEntry('monitors.update'),
	'monitors.updateForProject': schemaEntry('monitors.updateForProject'),
	'notebooks.create': schemaEntry('notebooks.create'),
	'notebooks.createBlock': schemaEntry('notebooks.createBlock'),
	'notebooks.deleteBlock': schemaEntry('notebooks.deleteBlock'),
	'notebooks.get': schemaEntry('notebooks.get'),
	'notebooks.reorderBlocks': schemaEntry('notebooks.reorderBlocks'),
	'notebooks.updateBlock': schemaEntry('notebooks.updateBlock'),
	'notificationActions.create': schemaEntry('notificationActions.create'),
	'notificationActions.delete': schemaEntry('notificationActions.delete'),
	'notificationActions.get': schemaEntry('notificationActions.get'),
	'notificationActions.list': schemaEntry('notificationActions.list'),
	'notificationActions.update': schemaEntry('notificationActions.update'),
	'ownership.update': schemaEntry('ownership.update'),
	'preprod.assembleArtifact': schemaEntry('preprod.assembleArtifact'),
	'preprod.deleteSnapshot': schemaEntry('preprod.deleteSnapshot'),
	'preprod.getInstallDetails': schemaEntry('preprod.getInstallDetails'),
	'preprod.getLatestBaseSnapshot': schemaEntry('preprod.getLatestBaseSnapshot'),
	'preprod.getLatestInstallableBuild': schemaEntry(
		'preprod.getLatestInstallableBuild',
	),
	'preprod.getSizeAnalysis': schemaEntry('preprod.getSizeAnalysis'),
	'preprod.getSizeAnalysisStatusCheckRules': schemaEntry(
		'preprod.getSizeAnalysisStatusCheckRules',
	),
	'preprod.getSnapshot': schemaEntry('preprod.getSnapshot'),
	'preprod.getSnapshotArchiveStatus': schemaEntry(
		'preprod.getSnapshotArchiveStatus',
	),
	'preprod.getSnapshotImage': schemaEntry('preprod.getSnapshotImage'),
	'preprod.getSnapshotStatusCheckRules': schemaEntry(
		'preprod.getSnapshotStatusCheckRules',
	),
	'preprod.skipSizeAnalysisStatusCheck': schemaEntry(
		'preprod.skipSizeAnalysisStatusCheck',
	),
	'preprod.skipSnapshotStatusCheck': schemaEntry(
		'preprod.skipSnapshotStatusCheck',
	),
	'preprod.startSnapshotArchive': schemaEntry('preprod.startSnapshotArchive'),
	'preprod.uploadSnapshot': schemaEntry('preprod.uploadSnapshot'),
	'profiling.getFlamegraph': schemaEntry('profiling.getFlamegraph'),
	'profiling.getProfile': schemaEntry('profiling.getProfile'),
	'profiling.listChunks': schemaEntry('profiling.listChunks'),
	'projects.addTeam': schemaEntry('projects.addTeam'),
	'projects.createInOrganization': schemaEntry('projects.createInOrganization'),
	'projects.listMembers': schemaEntry('projects.listMembers'),
	'projects.listTeams': schemaEntry('projects.listTeams'),
	'projects.listUsers': schemaEntry('projects.listUsers'),
	'projects.removeTeam': schemaEntry('projects.removeTeam'),
	'releases.assembleArtifactBundle': schemaEntry(
		'releases.assembleArtifactBundle',
	),
	'releases.deleteFile': schemaEntry('releases.deleteFile'),
	'releases.deleteFileForProject': schemaEntry('releases.deleteFileForProject'),
	'releases.getFile': schemaEntry('releases.getFile'),
	'releases.getFileForProject': schemaEntry('releases.getFileForProject'),
	'releases.getPreviousWithCommits': schemaEntry(
		'releases.getPreviousWithCommits',
	),
	'releases.getSetupCompletion': schemaEntry('releases.getSetupCompletion'),
	'releases.listCommitFiles': schemaEntry('releases.listCommitFiles'),
	'releases.listCommits': schemaEntry('releases.listCommits'),
	'releases.listCommitsForProject': schemaEntry(
		'releases.listCommitsForProject',
	),
	'releases.listFiles': schemaEntry('releases.listFiles'),
	'releases.listFilesForProject': schemaEntry('releases.listFilesForProject'),
	'releases.listForProject': schemaEntry('releases.listForProject'),
	'releases.listThresholdStatuses': schemaEntry(
		'releases.listThresholdStatuses',
	),
	'releases.updateFile': schemaEntry('releases.updateFile'),
	'releases.updateFileForProject': schemaEntry('releases.updateFileForProject'),
	'releases.uploadFile': schemaEntry('releases.uploadFile'),
	'releases.uploadFileForProject': schemaEntry('releases.uploadFileForProject'),
	'replays.count': schemaEntry('replays.count'),
	'replays.createDeletionJob': schemaEntry('replays.createDeletionJob'),
	'replays.delete': schemaEntry('replays.delete'),
	'replays.get': schemaEntry('replays.get'),
	'replays.getDeletionJob': schemaEntry('replays.getDeletionJob'),
	'replays.getRecordingSegment': schemaEntry('replays.getRecordingSegment'),
	'replays.list': schemaEntry('replays.list'),
	'replays.listClicks': schemaEntry('replays.listClicks'),
	'replays.listDeletionJobs': schemaEntry('replays.listDeletionJobs'),
	'replays.listRecordingSegments': schemaEntry('replays.listRecordingSegments'),
	'replays.listSelectors': schemaEntry('replays.listSelectors'),
	'replays.listViewedBy': schemaEntry('replays.listViewedBy'),
	'repositories.linkToProject': schemaEntry('repositories.linkToProject'),
	'repositories.list': schemaEntry('repositories.list'),
	'repositories.listCommits': schemaEntry('repositories.listCommits'),
	'repositories.listForProject': schemaEntry('repositories.listForProject'),
	'repositories.updateSettings': schemaEntry('repositories.updateSettings'),
	'scim.deleteGroup': schemaEntry('scim.deleteGroup'),
	'scim.deleteUser': schemaEntry('scim.deleteUser'),
	'scim.getGroup': schemaEntry('scim.getGroup'),
	'scim.getResourceType': schemaEntry('scim.getResourceType'),
	'scim.getSchema': schemaEntry('scim.getSchema'),
	'scim.getServiceProviderConfig': schemaEntry('scim.getServiceProviderConfig'),
	'scim.getUser': schemaEntry('scim.getUser'),
	'scim.listGroups': schemaEntry('scim.listGroups'),
	'scim.listResourceTypes': schemaEntry('scim.listResourceTypes'),
	'scim.listUsers': schemaEntry('scim.listUsers'),
	'scim.provisionGroup': schemaEntry('scim.provisionGroup'),
	'scim.provisionUser': schemaEntry('scim.provisionUser'),
	'scim.updateGroup': schemaEntry('scim.updateGroup'),
	'scim.updateUser': schemaEntry('scim.updateUser'),
	'seer.addRepositories': schemaEntry('seer.addRepositories'),
	'seer.listModels': schemaEntry('seer.listModels'),
	'seer.listRepositories': schemaEntry('seer.listRepositories'),
	'seer.replaceRepositories': schemaEntry('seer.replaceRepositories'),
	'sentryAppInstallations.deleteExternalIssue': schemaEntry(
		'sentryAppInstallations.deleteExternalIssue',
	),
	'sentryAppInstallations.executeExternalIssueAction': schemaEntry(
		'sentryAppInstallations.executeExternalIssueAction',
	),
	'sentryAppInstallations.getExternalRequestOptions': schemaEntry(
		'sentryAppInstallations.getExternalRequestOptions',
	),
	'sentryAppInstallations.upsertExternalIssue': schemaEntry(
		'sentryAppInstallations.upsertExternalIssue',
	),
	'sentryApps.delete': schemaEntry('sentryApps.delete'),
	'sentryApps.get': schemaEntry('sentryApps.get'),
	'sentryApps.list': schemaEntry('sentryApps.list'),
	'sentryApps.listComponents': schemaEntry('sentryApps.listComponents'),
	'sentryApps.listInstallations': schemaEntry('sentryApps.listInstallations'),
	'sentryApps.update': schemaEntry('sentryApps.update'),
	'serviceHooks.create': schemaEntry('serviceHooks.create'),
	'serviceHooks.delete': schemaEntry('serviceHooks.delete'),
	'serviceHooks.get': schemaEntry('serviceHooks.get'),
	'serviceHooks.list': schemaEntry('serviceHooks.list'),
	'serviceHooks.update': schemaEntry('serviceHooks.update'),
	'spikeProtection.disable': schemaEntry('spikeProtection.disable'),
	'spikeProtection.enable': schemaEntry('spikeProtection.enable'),
	'stats.getSessions': schemaEntry('stats.getSessions'),
	'stats.getSummary': schemaEntry('stats.getSummary'),
	'stats.listDroppedEvents': schemaEntry('stats.listDroppedEvents'),
	'stats.listForProject': schemaEntry('stats.listForProject'),
	'stats.listRelayUsage': schemaEntry('stats.listRelayUsage'),
	'stats.query': schemaEntry('stats.query'),
	'symbolSources.add': schemaEntry('symbolSources.add'),
	'symbolSources.delete': schemaEntry('symbolSources.delete'),
	'symbolSources.list': schemaEntry('symbolSources.list'),
	'symbolSources.update': schemaEntry('symbolSources.update'),
	'tags.list': schemaEntry('tags.list'),
	'tags.listValues': schemaEntry('tags.listValues'),
	'teams.listMembers': schemaEntry('teams.listMembers'),
	'teams.listMine': schemaEntry('teams.listMine'),
	'teams.listProjects': schemaEntry('teams.listProjects'),
	'traces.get': schemaEntry('traces.get'),
	'traces.getItem': schemaEntry('traces.getItem'),
	'traces.getItemStats': schemaEntry('traces.getItemStats'),
	'traces.getMeta': schemaEntry('traces.getMeta'),
	'traces.listItemAttributes': schemaEntry('traces.listItemAttributes'),
	'traces.listLogs': schemaEntry('traces.listLogs'),
	'traces.listMetrics': schemaEntry('traces.listMetrics'),
	'userFeedback.list': schemaEntry('userFeedback.list'),
	'users.get': schemaEntry('users.get'),
} satisfies RequiredPluginEndpointSchemas<
	typeof sentryGeneratedEndpointsNested
>;
export const sentryGeneratedEndpointMeta = {
	'aiConversations.get': {
		description:
			"Retrieve an Organization's AI Conversation. Return spans recorded for one AI conversation in start-time order. Message, tool, and response attributes contain their recorded string values. `stats.errors` counts spans whose status is not `ok`, `cancelled`, or `unknown`. `stats.errorToolNames` lists tools used by those spans. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'aiConversations.list': {
		description:
			'List an Organization\'s AI Conversations. Return AI conversations ordered by latest span time. `query` uses Sentry search syntax. **Span filters** - Description: `"payment failed"`; status: `span.status:[error,internal_error]`. - Operation: `gen_ai.operation.type:tool`; tool: `gen_ai.tool.name:get_weather`. Experimental in Sentry\'s API: it may change without notice. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'alertWorkflows.bulkDelete': {
		description:
			'Bulk Delete Alerts. Bulk delete alerts for a given organization. Token scopes (any one): alerts:write, org:admin, org:read, org:write.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'alertWorkflows.bulkUpdate': {
		description:
			"Mutate an Organization's Alerts. Bulk enable or disable alerts for a given Organization. Token scopes (any one): alerts:write, org:admin, org:read, org:write.",
		riskLevel: 'write',
	},
	'alertWorkflows.create': {
		description:
			'Create an Alert for an Organization. Creates an alert for an organization. Token scopes (any one): alerts:write, org:admin, org:read, org:write.',
		riskLevel: 'write',
	},
	'alertWorkflows.delete': {
		description:
			'Delete an Alert. Deletes an alert. Token scopes (any one): alerts:write, org:admin, org:read, org:write.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'alertWorkflows.listAvailableActions': {
		description:
			"List Available Alert Actions. Returns a list of available actions for a given org. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'alertWorkflows.update': {
		description:
			'Update an Alert by ID. Updates an alert. Token scopes (any one): alerts:write, org:admin, org:read, org:write.',
		riskLevel: 'write',
	},
	'apiIndex.get': {
		description:
			'Retrieve the Current Credentials. Return the API version, the scopes of the token that authenticated the request, and the authenticated user. Use it to check which scopes a token has. Authentication is optional. `auth` is null unless the request uses a token or API key.',
		riskLevel: 'read',
	},
	'authTokens.create': {
		description:
			"Create an Org Auth Token. Create an org auth token for an organization, for tools such as CI pipelines. The response includes the full token in `token`. This is the only time the token is returned: store it securely, because it can't be retrieved again. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'write',
	},
	'authTokens.delete': {
		description:
			"Revoke an Org Auth Token. Revoke an organization's org auth token, so it can no longer authenticate requests. The revocation is recorded in the organization's audit log. Revoking a token that was already revoked returns 404. Token scopes (any one): org:admin, org:write.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'authTokens.list': {
		description:
			"List an Organization's Org Auth Tokens. Return an organization's active org auth tokens, most recently used first, with tokens that were never used last. The list is not paginated. The response never includes a token's value, only its last four characters. The full token is returned once, by the request that creates it. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'chunkUpload.getOptions': {
		description:
			"Retrieve Chunk Upload Options. Return the URL and limits to use when uploading file chunks, such as the chunk size, the number of chunks per request, and the supported compression. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.",
		riskLevel: 'read',
	},
	'chunkUpload.upload': {
		description:
			"Upload File Chunks. Upload file chunks so they can be assembled into debug information files or artifact bundles. Send requests to the URL from the chunk upload options, which uses the region-specific domain (for example `us.sentry.io` or `de.sentry.io`). Chunks may be compressed with one of the codecs listed in the options. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:ci, project:admin, project:releases, project:write.",
		riskLevel: 'write',
	},
	'clientKeys.create': {
		description:
			"Create a New Client Key. Create a new client key bound to a project. The key's secret and public key are generated by the server. Token scopes (any one): project:admin, project:write.",
		riskLevel: 'write',
	},
	'clientKeys.delete': {
		description:
			'Delete a Client Key. Delete a client key for a given project. Token scopes (any one): project:admin.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'clientKeys.get': {
		description:
			'Retrieve a Client Key. Return a client key bound to a project. Token scopes (any one): project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'clientKeys.list': {
		description:
			"List a Project's Client Keys. Return a list of client keys bound to a project. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'clientKeys.listForOrganization': {
		description:
			"List an Organization's Client Keys. Return a list of client keys (DSNs) for all projects in an organization. This paginated endpoint lists client keys across all projects in an organization. Each key includes the project ID to identify which project it belongs to. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'clientKeys.lookupDsn': {
		description:
			"Resolve a DSN to Its Project. Return the project and client key that a DSN belongs to. Only the DSN's public key is used: the host and project ID in the DSN are ignored. Returns 400 when `dsn` is missing. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'clientKeys.update': {
		description:
			'Update a Client Key. Update various settings for a client key. Token scopes (any one): project:admin, project:write.',
		riskLevel: 'write',
	},
	'codeMappings.bulkUpsert': {
		description:
			'Create or Update Organization Code Mappings in Bulk. Create or update multiple repository path mappings for a project. Mappings with matching project, stack root, and source root are updated. Token scopes (any one): org:admin, org:ci, org:integrations, org:read, org:write.',
		riskLevel: 'write',
	},
	'codeMappings.create': {
		description:
			'Create an Organization Code Mapping. Create a repository path mapping for a project and installed integration. Token scopes (any one): org:admin, org:integrations, org:read, org:write.',
		riskLevel: 'write',
	},
	'codeMappings.delete': {
		description:
			'Delete an Organization Code Mapping. Delete a repository project path config :auth: required. Token scopes (any one): org:admin, org:integrations.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codeMappings.getStacktraceLink': {
		description:
			"Get a Source Code Link for a Stack Trace Frame. Resolve a stack trace filename to its linked source file using the project's code mappings and connected source code integrations. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'codeMappings.list': {
		description:
			"List an Organization's Code Mappings. Return repository path mappings for projects the user can access. Token scopes (any one): org:admin, org:ci, org:integrations, org:read, org:write.",
		riskLevel: 'read',
	},
	'codeMappings.listStackPrefixes': {
		description:
			'List Stack Trace Directory Prefixes for Code Mapping Autocomplete. Return ranked directory prefixes from stack traces and existing mappings to help configure a code mapping. Token scopes (any one): project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'codeMappings.update': {
		description:
			'Update an Organization Code Mapping. Update the repository, project, or path settings for a code mapping. Token scopes (any one): org:admin, org:integrations, org:read, org:write.',
		riskLevel: 'write',
	},
	'codeowners.create': {
		description:
			'Create a CODEOWNERS configuration for a project. Token scopes (any one): project:admin, project:write.',
		riskLevel: 'write',
	},
	'codeowners.delete': {
		description:
			"Delete a Project's CODEOWNERS Configuration. Delete a CODEOWNERS configuration. Token scopes (any one): project:admin.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'codeowners.get': {
		description:
			"Retrieve a Project's CODEOWNERS Configuration. Return a single CODEOWNERS configuration. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'codeowners.list': {
		description:
			"List a Project's CODEOWNERS Configurations. Return the CODEOWNERS configurations for a project. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'codeowners.listAssociations': {
		description:
			'List Code Owner Associations. Return CODEOWNERS associations for projects the authenticated user is a member of. Specify `project` to filter the results. Token scopes (any one): org:admin, org:integrations, org:read, org:write.',
		riskLevel: 'read',
	},
	'codeowners.update': {
		description:
			"Update a Project's CODEOWNERS Configuration. Update a CODEOWNERS configuration. Token scopes (any one): project:admin, project:write.",
		riskLevel: 'write',
	},
	'customInboundFilters.create': {
		description:
			"Create a custom inbound filter for a project. Experimental in Sentry's API: it may change without notice. Token scopes (any one): project:admin, project:write.",
		riskLevel: 'write',
	},
	'customInboundFilters.delete': {
		description:
			"Delete a custom inbound filter. Experimental in Sentry's API: it may change without notice. Token scopes (any one): project:admin, project:write.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'customInboundFilters.get': {
		description:
			"Retrieve a single custom inbound filter. Experimental in Sentry's API: it may change without notice. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'customInboundFilters.list': {
		description:
			"List the custom inbound filters configured for a project. Experimental in Sentry's API: it may change without notice. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'customInboundFilters.update': {
		description:
			"Update a custom inbound filter's name, active state, or conditions. Experimental in Sentry's API: it may change without notice. Token scopes (any one): project:admin, project:write.",
		riskLevel: 'write',
	},
	'dashboards.create': {
		description:
			'Create a New Dashboard for an Organization. Create a new dashboard for the given Organization. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'write',
	},
	'dashboards.delete': {
		description:
			"Delete an organization's custom dashboard. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'dashboards.get': {
		description:
			"Retrieve an Organization's Custom Dashboard. Return details about an organization's custom dashboard. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'dashboards.list': {
		description:
			"List an Organization's Custom Dashboards. Retrieve a list of custom dashboards that are associated with the given organization. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'dashboards.listRevisions': {
		description:
			"List a Custom Dashboard's Revisions. Return the revision history of an organization's custom dashboard, newest first. Each edit or restore of the dashboard records a revision holding the dashboard as it was just before the change. Only the 10 most recent revisions are kept. Pass a revision's `id` to the restore endpoint to roll the dashboard back to it. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'dashboards.restoreRevision': {
		description:
			"Restore a Custom Dashboard Revision. Restore an organization's custom dashboard to the state saved in one of its revisions, replacing its title, widgets and saved settings such as filters, and return the restored dashboard. The dashboard's current state is first recorded as a new revision with the source `pre-restore`, so a restore can itself be undone. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'write',
	},
	'dashboards.update': {
		description:
			"Edit an Organization's Custom Dashboard. Edit an organization's custom dashboard as well as any bulk edits on widgets that may have been made. (For example, widgets that have been rearranged, updated queries and fields, specific display types, and so on.) Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'write',
	},
	'dataForwarders.create': {
		description:
			'Create a Data Forwarder for an Organization. Creates a new data forwarder for an organization. Only one data forwarder can be created per provider for a given organization. Project-specific overrides can only be created after creating the data forwarder. Token scopes (any one): org:write.',
		riskLevel: 'write',
	},
	'dataForwarders.delete': {
		description:
			'Delete a Data Forwarder for an Organization. Deletes a data forwarder for an organization. All project-specific overrides will be deleted as well. Token scopes (any one): org:write.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'dataForwarders.list': {
		description:
			'Retrieve Data Forwarders for an Organization. Returns a list of data forwarders for an organization. Token scopes (any one): org:read.',
		riskLevel: 'read',
	},
	'dataForwarders.update': {
		description:
			"Update a Data Forwarder for an Organization. Updates a data forwarder for an organization or update a project-specific override. Updates to the data forwarder's configuration require `org:write` permissions, and the entire configuration to be provided, including the `project_ids` field. Token scopes (any one): org:write.",
		riskLevel: 'write',
	},
	'debugFiles.assemble': {
		description:
			"Assemble Debug Information Files. Assemble previously uploaded chunks into debug information files. The response reports each file's `state`, keyed by the same checksums. If chunks are missing, upload them and send the request again. Repeat the request to poll until the state is `ok` or `error`. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:ci, project:admin, project:releases, project:write.",
		riskLevel: 'write',
	},
	'debugFiles.list': {
		description:
			"List a Project's Debug Information Files. Retrieve a list of debug information files for a given project. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.",
		riskLevel: 'read',
	},
	'deploys.create': {
		description:
			'Create a Deploy. Create a deploy for a given release. Token scopes (any one): org:ci, project:admin, project:releases, project:write.',
		riskLevel: 'write',
	},
	'detectors.bulkDelete': {
		description:
			'Bulk Delete Monitors. Bulk delete Monitors for a given organization. Token scopes (any one): alerts:write, org:admin, org:read, org:write.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'detectors.bulkUpdate': {
		description:
			"Mutate an Organization's Monitors. Bulk enable or disable an Organization's Monitors. Token scopes (any one): alerts:write, org:admin, org:read, org:write.",
		riskLevel: 'write',
	},
	'detectors.create': {
		description:
			'Create a Monitor for a project. Token scopes (any one): alerts:write, project:admin, project:write.',
		riskLevel: 'write',
	},
	'detectors.delete': {
		description:
			'Delete a monitor. Token scopes (any one): alerts:write, org:admin, org:read, org:write.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'detectors.get': {
		description:
			'Fetch a Monitor. Return details on an individual monitor. Token scopes (any one): alerts:read, org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'detectors.list': {
		description:
			"Fetch an Organization's Monitors. List an Organization's Monitors. Token scopes (any one): alerts:read, org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'detectors.update': {
		description:
			'Update a Monitor by ID. Update an existing monitor. Token scopes (any one): alerts:write, org:admin, org:read, org:write.',
		riskLevel: 'write',
	},
	'discoverQueries.create': {
		description:
			'Create a New Saved Query. Create a new saved query for the given organization. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'write',
	},
	'discoverQueries.delete': {
		description:
			"Delete an Organization's Discover Saved Query. Delete a saved query. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'discoverQueries.get': {
		description:
			"Retrieve an Organization's Discover Saved Query. Retrieve a saved query. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'discoverQueries.list': {
		description:
			"List an Organization's Discover Saved Queries. Retrieve a list of saved queries that are associated with the given organization. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'discoverQueries.update': {
		description:
			"Edit an Organization's Discover Saved Query. Modify a saved query. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'write',
	},
	'environments.bulkUpdate': {
		description:
			"Bulk update the visibility for a project's environments. Token scopes (any one): project:admin, project:write.",
		riskLevel: 'write',
	},
	'environments.get': {
		description:
			'Retrieve a Project Environment. Return details on a project environment. Token scopes (any one): project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'environments.list': {
		description:
			"List an Organization's Environments. Lists an organization's environments. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'environments.listForProject': {
		description:
			"List a Project's Environments. Lists a project's environments. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'environments.update': {
		description:
			'Update a Project Environment. Update the visibility for a project environment. Token scopes (any one): project:admin, project:write.',
		riskLevel: 'write',
	},
	'events.getAttachment': {
		description:
			'Retrieve an Event Attachment. Retrieve metadata for a single attachment on an event, or download its contents by passing the `download` query parameter. Requires the `event-attachments` organization feature. Token scopes (any one): project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'events.getSourceMapDebug': {
		description:
			'Get Debug Information Related to Source Maps for a Given Event. Return a list of source map errors for a given event. Token scopes (any one): project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'events.listAttachments': {
		description:
			"List an Event's Attachments. Retrieve a list of attachments uploaded for a given event. Requires the `event-attachments` organization feature. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'events.query': {
		description:
			'Query Explore Events in Table Format. Retrieves explore data for a given organization. **Note**: This endpoint is intended to get a table of results, and is not for doing a full export of data sent to Sentry. The `field` query parameter determines what fields will be selected in the `data` and `meta` keys of the endpoint response. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'events.queryTimeseries': {
		description:
			'Query Explore Events in Timeseries Format. Retrieves explore data for a given organization as a timeseries. This endpoint can return timeseries for either 1 or many axis, and results grouped to the top events depending on the parameters passed **Note**: For queries extending past `30d`, spanning billions of rows, or running on projects with low sample rates,... Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'events.resolveId': {
		description:
			'Resolve an Event ID. Resolve an event ID to its project slug, issue ID, and event details. Only projects the caller can access are searched. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'explore.starServiceSpan': {
		description:
			"Star a Service Span. Star a service span for the requesting user. Span queries expose this as the `is_starred_transaction` field. Returns `403` if the user has already starred the service span. Experimental in Sentry's API: it may change without notice. Token scopes (any one): member:read, member:write.",
		riskLevel: 'write',
	},
	'explore.unstarServiceSpan': {
		description:
			"Unstar a Service Span. Unstar a service span for the requesting user. Succeeds even if the service span was not starred. Experimental in Sentry's API: it may change without notice. Token scopes (any one): member:read, member:write.",
		riskLevel: 'write',
	},
	'externalTeams.create': {
		description:
			'Create an External Team. Link a team from an external provider to a Sentry team. Token scopes (any one): team:admin, team:write.',
		riskLevel: 'write',
	},
	'externalTeams.delete': {
		description:
			'Delete an External Team. Delete the link between a team from an external provider and a Sentry team. Token scopes (any one): team:admin.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'externalTeams.update': {
		description:
			'Update an External Team. Update a team in an external provider that is currently linked to a Sentry team. Token scopes (any one): team:admin, team:write.',
		riskLevel: 'write',
	},
	'externalUsers.create': {
		description:
			'Create an External User. Link a user from an external provider to a Sentry user. Token scopes (any one): org:admin, org:write.',
		riskLevel: 'write',
	},
	'externalUsers.delete': {
		description:
			'Delete an External User. Delete the link between a user from an external provider and a Sentry user. Token scopes (any one): org:admin, org:write.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'externalUsers.update': {
		description:
			'Update an External User. Update a user in an external provider that is currently linked to a Sentry user. Token scopes (any one): org:admin, org:write.',
		riskLevel: 'write',
	},
	'flags.getLog': {
		description:
			"Retrieve an Organization's Flag Log. Return a single feature flag change recorded for an organization. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'flags.listLogs': {
		description:
			"List an Organization's Flag Logs. Return a paginated list of feature flag changes (creations, updates and deletions) recorded for an organization within the requested time range. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'inboundFilters.list': {
		description:
			"List a Project's Data Filters. Retrieve a list of filters for a given project. `active` will be either a boolean or a list for the legacy browser filters. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'inboundFilters.update': {
		description:
			'Update an Inbound Data Filter. Update various inbound data filters for a project. Token scopes (any one): project:admin, project:write.',
		riskLevel: 'write',
	},
	'integrations.delete': {
		description:
			'Delete an Integration for an Organization. OrganizationIntegrationBaseEndpoints expect both Integration and OrganizationIntegration DB entries to exist for a given organization and integration_id. Token scopes (any one): org:admin, org:integrations.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'integrations.get': {
		description:
			'Retrieve an Integration for an Organization. OrganizationIntegrationBaseEndpoints expect both Integration and OrganizationIntegration DB entries to exist for a given organization and integration_id. Token scopes (any one): org:admin, org:integrations, org:read, org:write.',
		riskLevel: 'read',
	},
	'integrations.list': {
		description:
			"List an Organization's Available Integrations. Lists all the available Integrations for an Organization. Token scopes (any one): org:admin, org:integrations, org:read, org:write.",
		riskLevel: 'read',
	},
	'integrations.listChannels': {
		description:
			"List Messaging Channels for an Integration. List all messaging channels for an integration. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:integrations, org:read, org:write.",
		riskLevel: 'read',
	},
	'integrations.listProviders': {
		description:
			'Get Integration Provider Information. Get integration provider information about all available integrations for an organization. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'integrations.listRepositories': {
		description:
			"List Repositories Available to an Integration. Get the list of repositories available in an integration ```````````````````````````````````````````````````````` Gets all repositories that an integration makes available, and indicates whether or not you can search repositories by name. :qparam string search: Name fragment to search repositories by. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:integrations, org:read, org:write.",
		riskLevel: 'read',
	},
	'integrations.validateChannel': {
		description:
			"Validate a Messaging Channel for an Integration. Validate whether a channel exists for the given integration. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:integrations, org:read, org:write.",
		riskLevel: 'read',
	},
	'issueViews.create': {
		description:
			'Create an Issue View. Create a new custom view for the current organization member. Token scopes (any one): member:read, member:write.',
		riskLevel: 'write',
	},
	'issueViews.list': {
		description:
			"List Issue Views. Return the current organization member's issue views, with starred views first. Set `createdBy=others` to list organization-visible views created by other members instead. Token scopes (any one): member:read, member:write.",
		riskLevel: 'read',
	},
	'issues.bulkDelete': {
		description:
			"Bulk Remove an Organization's Issues. Permanently remove the given issues. If IDs are provided, queries and filtering will be ignored. If any IDs are out of scope, the data won't be mutated but the endpoint will still produce a successful response. For example, if no issues were found matching the criteria, a HTTP 204 is returned. Token scopes (any one): event:admin.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.bulkDeleteForProject': {
		description:
			'Permanently remove the given issues. The list of issues to modify is given through the `id` query parameter. It is repeated for each issue that should be removed. If any IDs are out of scope this operation will succeed without any data mutation. Token scopes (any one): event:admin.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.bulkUpdate': {
		description:
			"Bulk Mutate an Organization's Issues. Bulk mutate various attributes on a maxmimum of 1000 issues. - For non-status updates, the `id` query parameter is required. - For status updates, the `id` query parameter may be omitted to update issues that match the filtering. Token scopes (any one): event:admin, event:write.",
		riskLevel: 'write',
	},
	'issues.bulkUpdateForProject': {
		description:
			'Bulk mutate various attributes on issues. The list of issues to modify is given through the `id` query parameter. It is repeated for each issue that should be modified. - For non-status updates, the `id` query parameter is required. Token scopes (any one): event:write.',
		riskLevel: 'write',
	},
	'issues.createExternalIssue': {
		description:
			'Create a new issue in the external provider (such as a Jira ticket or GitHub issue) and link it to the given Sentry issue. The accepted fields are integration-specific; fetch them from the `createIssueConfig` returned by the `GET` endpoint with `?action=create`. Token scopes (any one): event:admin, event:write.',
		riskLevel: 'write',
	},
	'issues.deleteExternalIssue': {
		description:
			"Unlink a Custom Integration's External Issue. Remove a custom integration's association with a Sentry issue. The external issue is not deleted. Experimental in Sentry's API: it may change without notice. Token scopes (any one): event:admin, event:write.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'issues.getAutofix': {
		description:
			"Retrieve Seer Issue Fix State. Retrieve the current detailed state of an issue fix process for a specific issue including: - Current status - Steps performed and their outcomes - Repository information and permissions - Root Cause Analysis - Proposed Solution - Generated code changes. Experimental in Sentry's API: it may change without notice. Token scopes (any one): event:admin, event:read, event:write.",
		riskLevel: 'read',
	},
	'issues.getEvent': {
		description:
			'Retrieve an Issue Event. Retrieves the details of an issue event. Token scopes (any one): event:admin, event:read, event:write.',
		riskLevel: 'read',
	},
	'issues.getIntegrationConfig': {
		description:
			'Retrieve the form fields needed to either link an existing external issue (such as a Jira ticket or GitHub issue) to a Sentry issue, or create a new one. The returned `linkIssueConfig`/`createIssueConfig` describes the fields to submit back to this endpoint via `PUT`/`POST` respectively. Token scopes (any one): event:admin, event:read, event:write.',
		riskLevel: 'read',
	},
	'issues.getShared': {
		description:
			"Retrieve a Shared Issue. Return an issue that was shared with a public link. This endpoint doesn't need authentication: the share ID grants access. The response holds less than the issue details endpoint, and its latest event leaves out the user, tags, contexts, SDK, extra data, processing errors and breadcrumbs.",
		riskLevel: 'read',
	},
	'issues.getTag': {
		description:
			'Retrieve Tag Details. Return a list of values associated with this key for an issue. When paginated can return at most 1000 values. Token scopes (any one): event:admin, event:read, event:write.',
		riskLevel: 'read',
	},
	'issues.linkExternalIssue': {
		description:
			'Link an issue that already exists in the external provider (such as a Jira ticket or GitHub issue) to the given Sentry issue. Additional accepted fields are integration-specific; fetch them from the `linkIssueConfig` returned by the `GET` endpoint with `?action=link`. Token scopes (any one): event:admin, event:write.',
		riskLevel: 'write',
	},
	'issues.listEvents': {
		description:
			"List an Issue's Events. Return a list of events bound to an issue. Token scopes (any one): event:admin, event:read, event:write.",
		riskLevel: 'read',
	},
	'issues.listExternalIssues': {
		description:
			'Retrieve custom integration issue links for the given Sentry issue. Token scopes (any one): event:admin, event:read, event:write.',
		riskLevel: 'read',
	},
	'issues.listForOrganization': {
		description:
			"List an Organization's Issues. Return a list of issues for an organization. All parameters are supplied as query string parameters. A default query of `is:unresolved` is applied. To return all results, use an empty query value (i.e. ``?query=`). Token scopes (any one): event:admin, event:read, event:write.",
		riskLevel: 'read',
	},
	'issues.listHashes': {
		description:
			"List an Issue's Hashes. List the hashes that make up an issue. Each hash represents a grouping signature used to aggregate individual events into this issue. Token scopes (any one): event:admin, event:read, event:write.",
		riskLevel: 'read',
	},
	'issues.listIntegrations': {
		description:
			"List an Issue's Tracker Integrations and Links. List the organization's issue-tracker integrations and the external issues linked to this Sentry issue through each integration. The external issue's `id` is the Sentry link identifier used by the unlink endpoint. Experimental in Sentry's API: it may change without notice. Token scopes (any one): event:admin, event:read, event:write.",
		riskLevel: 'read',
	},
	'issues.listTagValues': {
		description:
			"List a Tag's Values for an Issue. Returns a list of values associated with this key for an issue. Returns at most 1000 values when paginated. Token scopes (any one): event:admin, event:read, event:write.",
		riskLevel: 'read',
	},
	'issues.resolveShortId': {
		description:
			'Resolve a Short ID. Resolve a short ID to the project slug and group details. Token scopes (any one): event:admin, event:read, event:write.',
		riskLevel: 'read',
	},
	'issues.startAutofix': {
		description:
			'Start Seer Issue Fix. Trigger a Seer Issue Fix run for a specific issue. The issue fix process can: - Identify the root cause of the issue - Propose a solution - Generate code changes - Create a pull request with the fix The process runs asynchronously, and you can get the state using the GET endpoint. Token scopes (any one): event:admin, event:write, seer:write.',
		riskLevel: 'write',
	},
	'issues.unlinkExternalIssue': {
		description:
			'Remove the link between a Sentry issue and an external issue. If no other Sentry issues reference the external issue, the link record is deleted entirely. An absent link also returns 204. This does not delete the issue in the external provider. Token scopes (any one): event:admin, event:write.',
		riskLevel: 'write',
	},
	'members.add': {
		description:
			'Add a Member to an Organization. Add or invite a member to an organization. Token scopes (any one): member:admin, member:invite, member:write.',
		riskLevel: 'write',
	},
	'members.addToTeam': {
		description:
			'Add an Organization Member to a Team. This request can return various success codes depending on the context of the team: - **`201`**: The member has been successfully added. - **`202`**: The member needs permission to join the team and an access request has been generated. - **`204`**: The member is already on the team. Token scopes (any one): org:read, org:write, team:write.',
		riskLevel: 'write',
	},
	'members.delete': {
		description:
			'Delete an Organization Member. Remove an organization member. Token scopes (any one): member:admin, member:read, member:write.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'members.get': {
		description:
			"Retrieve an Organization Member. Retrieve an organization member's details. Response will be a pending invite if it has been approved by organization owners or managers but is waiting to be accepted by the invitee. Token scopes (any one): member:admin, member:read, member:write.",
		riskLevel: 'read',
	},
	'members.list': {
		description:
			"List an Organization's Members. List all organization members. Response includes pending invites that are approved by organization owners or managers but waiting to be accepted by the invitee. Token scopes (any one): member:admin, member:read, member:write.",
		riskLevel: 'read',
	},
	'members.removeFromTeam': {
		description:
			'Delete an Organization Member from a Team. Delete an organization member from a team. Note the permission scopes vary depending on the type of authorization token. The following table outlines the accepted scopes. Token scopes (any one): org:admin, org:read, org:write, team:admin.',
		riskLevel: 'write',
	},
	'members.update': {
		description:
			"Update an Organization Member's Roles. Update a member's organization-level (https://docs.sentry.io/organization/membership/#organization-level-roles) and team-level (https://docs.sentry.io/organization/membership/#team-level-roles) roles. Token scopes (any one): member:admin, member:invite, member:write.",
		riskLevel: 'write',
	},
	'members.updateTeamRole': {
		description:
			"Update an Organization Member's Team Role. The relevant organization member must already be a part of the team. Note that for organization admins, managers, and owners, they are automatically granted a minimum team role of `admin` on all teams they are part of. Read more about team roles (https://docs.sentry.io/product/teams/roles/). Token scopes (any one): member:admin, member:read, member:write, org:admin, org:read, org:write, team:admin, team:write.",
		riskLevel: 'write',
	},
	'monitors.create': {
		description:
			'Create a Monitor. Create a new monitor. Token scopes (any one): alerts:write, org:admin, org:read, org:write.',
		riskLevel: 'write',
	},
	'monitors.delete': {
		description:
			'Delete a monitor or monitor environments. Token scopes (any one): alerts:write, project:admin, project:write.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'monitors.deleteForProject': {
		description:
			'Delete a Monitor or Monitor Environments for a Project. Delete a monitor or monitor environments. Token scopes (any one): alerts:write, project:admin, project:write.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'monitors.get': {
		description:
			'Retrieve a Monitor. Retrieves details for a monitor. Token scopes (any one): alerts:read, alerts:write, project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'monitors.getForProject': {
		description:
			'Retrieve a Monitor for a Project. Retrieves details for a monitor. Token scopes (any one): alerts:read, alerts:write, project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'monitors.list': {
		description:
			'Retrieve Monitors for an Organization. Lists monitors, including nested monitor environments. May be filtered to a project or environment. Token scopes (any one): alerts:read, org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'monitors.listCheckins': {
		description:
			'Retrieve Check-Ins for a Monitor. Retrieve a list of check-ins for a monitor. Token scopes (any one): alerts:read, alerts:write, project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'monitors.listCheckinsForProject': {
		description:
			'Retrieve Check-Ins for a Monitor by Project. Retrieve a list of check-ins for a monitor. Token scopes (any one): alerts:read, alerts:write, project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'monitors.update': {
		description:
			'Update a monitor. Token scopes (any one): alerts:write, project:admin, project:write.',
		riskLevel: 'write',
	},
	'monitors.updateForProject': {
		description:
			'Update a Monitor for a Project. Update a monitor. Token scopes (any one): alerts:write, project:admin, project:write.',
		riskLevel: 'write',
	},
	'notebooks.create': {
		description:
			"Create a blank notebook, or a notebook for a producer's source. Returns 201 with notebook details, blocks, parameters, and orchestration summary, or 200 when an active notebook for the same source already exists. Requires a user or service account. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'write',
	},
	'notebooks.createBlock': {
		description:
			"Append a text or query block to an active investigation, using notebookVersion for concurrency. A producer sends key and revision instead to write its text block: the same key updates the block, overwriting user edits and bringing back a deleted block, and a block with a newer revision returns 409. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'write',
	},
	'notebooks.deleteBlock': {
		description:
			"Soft-delete an active block using notebook and block versions. Active executions and other state conflicts return 409. Returns no body. Requires a user or service account. Requires the organizations:investigations feature and open organization membership. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'notebooks.get': {
		description:
			"Return notebook metadata, source context, filters, project IDs, parameter definitions and saved values, and ordered active blocks. Poll this endpoint for notebook and block output updates. Requires the organizations:investigations feature and open organization membership. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'notebooks.reorderBlocks': {
		description:
			"Set the order of all active blocks. Supply every active block ID exactly once and the current notebook version. Returns the updated notebook with ordered blocks. Requires a user or service account. Requires the organizations:investigations feature and open organization membership. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'write',
	},
	'notebooks.updateBlock': {
		description:
			"Update at least one of title, content, generationPrompt, config, or display. Send both notebook and block versions. The block kind cannot change. Returns the updated block. Requires a user or service account. Requires the organizations:investigations feature and open organization membership. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'write',
	},
	'notificationActions.create': {
		description:
			'Create a Spike Protection Notification Action. Creates a new Notification Action for Spike Protection. Notification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry. For example, organization owners and managers can receive an email when a spike occurs. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'write',
	},
	'notificationActions.delete': {
		description:
			'Delete a Spike Protection Notification Action. Deletes a Spike Protection Notification Action. Notification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry. For example, organization owners and managers can receive an email when a spike occurs. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'notificationActions.get': {
		description:
			'Retrieve a Spike Protection Notification Action. Returns a serialized Spike Protection Notification Action object. Notification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry. For example, organization owners and managers can receive an email when a spike occurs. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'notificationActions.list': {
		description:
			'List Spike Protection Notifications. Returns all Spike Protection Notification Actions for an organization. Notification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry. For example, organization owners and managers can receive an email when a spike occurs. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'notificationActions.update': {
		description:
			'Update a Spike Protection Notification Action. Updates a Spike Protection Notification Action. Notification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry. For example, organization owners and managers can receive an email when a spike occurs. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'write',
	},
	'ownership.update': {
		description:
			'Update Ownership Configuration for a Project. Updates ownership configurations for a project. Note that only the attributes submitted are modified. Token scopes (any one): project:admin, project:read, project:write.',
		riskLevel: 'write',
	},
	'preprod.assembleArtifact': {
		description:
			"Assemble a Mobile Build. Assemble previously uploaded chunks into a mobile build, such as an APK, AAB or XCArchive, and queue it for size analysis. Upload the build file's chunks with the chunk upload endpoint first. Token scopes (any one): org:ci, project:admin, project:releases, project:write.",
		riskLevel: 'write',
	},
	'preprod.deleteSnapshot': {
		description:
			'Delete a Snapshot. Delete a snapshot and all associated data (images, comparisons, metrics). This is a permanent, irreversible operation. The snapshot and its images will no longer be accessible after deletion. This endpoint requires a bearer token with `project:write` access. Token scopes (any one): project:admin, project:releases.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'preprod.getInstallDetails': {
		description:
			'Retrieve install info for a given artifact. Retrieve install info for a given artifact. Returns distribution and installation details for a specific preprod artifact, including whether the artifact is installable, the install URL, download count, and iOS-specific code signing information. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'preprod.getLatestBaseSnapshot': {
		description:
			'Retrieve latest base Snapshot. Retrieve the most recent base snapshot for a given app. A base snapshot is one uploaded without a `base_sha` (i.e., a snapshot from a base branch like `main`). Use the optional `branch` and `project` parameters to narrow the search. The response includes the full image list with download URLs. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.',
		riskLevel: 'read',
	},
	'preprod.getLatestInstallableBuild': {
		description:
			'Get the latest installable build for a project. Get the latest installable build for a project. Returns the latest installable build matching filter criteria. When buildVersion is provided, also returns the current build and whether an update is available. Token scopes (any one): project:admin, project:distribution, project:read, project:write.',
		riskLevel: 'read',
	},
	'preprod.getSizeAnalysis': {
		description:
			'Retrieve Size Analysis results for a given artifact. Retrieve size analysis results for a given artifact. Returns size metrics including download size, install size, and optional insights. When a base artifact exists (either from commit comparison or via the `baseArtifactId` parameter), comparison data showing size differences is included. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'preprod.getSizeAnalysisStatusCheckRules': {
		description:
			'Retrieve Size Analysis status check rules for a project. Retrieve the current Size Analysis status check rules configured for a project. Use this endpoint after receiving a `size_analysis.completed` webhook when you want external CI to evaluate the same Size Analysis status check thresholds that Sentry uses. Token scopes (any one): project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'preprod.getSnapshot': {
		description:
			'Retrieve Snapshot details. Retrieve full details for a snapshot, including categorized image lists and comparison status. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.',
		riskLevel: 'read',
	},
	'preprod.getSnapshotArchiveStatus': {
		description:
			"Retrieve a Snapshot Archive's Status. Check whether the zip archive of a snapshot's images is ready to download. Start building the archive with a POST to this endpoint. Returns 404 when the snapshot doesn't exist, the requester can't access its project, or it has no image manifest. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.",
		riskLevel: 'read',
	},
	'preprod.getSnapshotImage': {
		description:
			'Retrieve Snapshot image detail. Retrieve detailed information for a single image within a snapshot. The `image_identifier` can be either the image filename or its content hash. The response includes head and base image metadata, comparison status, diff image URL, diff percentage, and previous filename for renames. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.',
		riskLevel: 'read',
	},
	'preprod.getSnapshotStatusCheckRules': {
		description:
			'Retrieve Snapshot status check rules for a project. Retrieve the current Snapshot status check rules configured for a project. Use this endpoint when external CI needs to evaluate the same Snapshot change-type rules that Sentry uses. The endpoint returns the current project configuration, not a historical snapshot from when a build was processed. Token scopes (any one): project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'preprod.skipSizeAnalysisStatusCheck': {
		description:
			"Create a skipped Size Analysis status check. Create a neutral status check for a commit that intentionally skips an artifact upload. The repository must be connected to the project's organization through an active repository integration. The same Sentry auth token configured for build uploads can also be used for this endpoint. Token scopes (any one): org:ci, project:admin, project:releases, project:write.",
		riskLevel: 'write',
	},
	'preprod.skipSnapshotStatusCheck': {
		description:
			"Create a skipped Snapshot status check. Create a neutral status check for a commit that intentionally skips an artifact upload. The repository must be connected to the project's organization through an active repository integration. The same Sentry auth token configured for build uploads can also be used for this endpoint. Token scopes (any one): org:ci, project:admin, project:releases, project:write.",
		riskLevel: 'write',
	},
	'preprod.startSnapshotArchive': {
		description:
			"Build a Snapshot Archive. Start building a zip archive of a snapshot's images and its manifest. The archive is built in the background, and the requesting user gets an email with a download link when it's ready. Poll the GET method of this endpoint to see when it's ready. Each request starts another build and sends another email. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:ci, project:admin, project:releases, project:write.",
		riskLevel: 'write',
	},
	'preprod.uploadSnapshot': {
		description:
			'Upload a Snapshot. Upload a new snapshot with image metadata. The request body is a JSON object containing `app_id` (required), `images` (required, a mapping of filenames to image metadata objects), and optional VCS fields (`head_sha`, `base_sha`, `provider`, `head_repo_name`, `head_ref`, `base_repo_name`, `base_ref`, `pr_number`). Token scopes (any one): org:ci, project:admin, project:releases, project:write.',
		riskLevel: 'write',
	},
	'profiling.getFlamegraph': {
		description:
			'Retrieve a Flamegraph for an Organization. Retrieve an aggregated flamegraph for the organization, built from the requested data source (transactions, profiles, functions, or spans). Pass `expand=metrics` to include aggregated function metrics in the response. Requires profiling to be enabled for the organization. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'profiling.getProfile': {
		description:
			"Retrieve a Profile. Retrieve a single profile by its ID. The response includes the profile's metadata, its sampled stack data, and the associated release, when one is found. Requires profiling to be enabled for the organization. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'profiling.listChunks': {
		description:
			'Retrieve Profile Chunks for an Organization. Retrieve continuous profiling data for a profiler over a time range. Exactly one project must be specified via the `project` query parameter. Requires continuous profiling to be enabled for the organization. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'projects.addTeam': {
		description:
			'Add a Team to a Project. Give a team access to a project. Token scopes (any one): project:admin, project:write.',
		riskLevel: 'write',
	},
	'projects.createInOrganization': {
		description:
			'Create a Project for an Organization. Create a new project for an organization. A personal team (`team-{username}`) is automatically created for the caller with Team Admin role, and the project is bound to it. If the org has member project creation disabled (`disable_member_project_creation`), `org:write` scope is required. Token scopes (any one): project:admin, project:read, project:write.',
		riskLevel: 'write',
	},
	'projects.listMembers': {
		description:
			"List a Project's Organization Members. Returns a list of active organization members that belong to any team assigned to the project. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'projects.listTeams': {
		description:
			"List a Project's Teams. Return a list of teams that have access to this project. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'projects.listUsers': {
		description:
			"List a Project's Users. Return a list of users seen within this project. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'projects.removeTeam': {
		description:
			"Delete a Team from a Project. Revoke a team's access to a project. Note that Team Admins can only revoke access to teams they are admins of. Token scopes (any one): project:admin, project:write.",
		riskLevel: 'write',
	},
	'releases.assembleArtifactBundle': {
		description:
			"Assemble an Artifact Bundle. Assemble previously uploaded chunks into an artifact bundle, such as source maps, and store its debug IDs. The response reports the bundle's `state`. If chunks are missing, upload them and send the request again. Repeat the request to poll until the state is `ok` or `error`. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:ci, project:admin, project:releases, project:write.",
		riskLevel: 'write',
	},
	'releases.deleteFile': {
		description:
			"Delete an Organization Release's File. Permanently remove a file from a release. Also removes the physical file from storage. Token scopes (any one): project:admin, project:releases.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'releases.deleteFileForProject': {
		description:
			"Delete a Project Release's File. Permanently remove a file from a release. Also removes the physical file from storage, unless it is stored as part of an artifact bundle. Token scopes (any one): project:admin, project:releases.",
		riskLevel: 'destructive',
		irreversible: true,
	},
	'releases.getFile': {
		description:
			"Retrieve an Organization Release's File. Return metadata for an individual file within a release. Does not return the file contents unless `download` is set. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.",
		riskLevel: 'read',
	},
	'releases.getFileForProject': {
		description:
			"Retrieve a Project Release's File. Return metadata for an individual file within a release. Does not return the file contents unless `download` is set. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.",
		riskLevel: 'read',
	},
	'releases.getPreviousWithCommits': {
		description:
			"Retrieve an Organization's Previous Release with Commits. Return the most recent release with commits that was released at or before the given release, in the same projects. The given release is returned when it has commits itself. Pass `project` to narrow the search to some of the release's projects. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.",
		riskLevel: 'read',
	},
	'releases.getSetupCompletion': {
		description:
			"Retrieve a Project's Release Setup Progress. Return the project's release-setup progress for these steps: - `tag`: The project has an issue with a recorded first release. - `repo`: The organization has at least one repository. - `commit`: At least one of the project's 1,000 most recent releases (by release ID) has an associated commit. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.",
		riskLevel: 'read',
	},
	'releases.listCommitFiles': {
		description:
			"Retrieve files changed in a release's commits. Token scopes (any one): project:releases.",
		riskLevel: 'read',
	},
	'releases.listCommits': {
		description:
			"List an Organization Release's Commits. Retrieve a list of commits for a given release. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.",
		riskLevel: 'read',
	},
	'releases.listCommitsForProject': {
		description:
			"List a Project Release's Commits. Retrieve a list of commits for a given release. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.",
		riskLevel: 'read',
	},
	'releases.listFiles': {
		description:
			"List an Organization's Release Files. Retrieve a list of files for a given release. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.",
		riskLevel: 'read',
	},
	'releases.listFilesForProject': {
		description:
			"List a Project's Release Files. Retrieve a list of files for a given release. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.",
		riskLevel: 'read',
	},
	'releases.listForProject': {
		description:
			"List a Project's Releases. Retrieve a list of releases for a given project. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.",
		riskLevel: 'read',
	},
	'releases.listThresholdStatuses': {
		description:
			"Retrieve Statuses of Release Thresholds (Alpha). List all derived statuses of releases that fall within the provided start/end datetimes. Constructs a response key'd off \\{`release_version`\\}-\\{`project_slug`\\} that lists thresholds with their status for *specified* projects. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:ci, project:admin, project:read, project:releases, project:write.",
		riskLevel: 'read',
	},
	'releases.updateFile': {
		description:
			'Update an Organization Release File. Update metadata of an existing release file. Currently only the name of the file can be changed. Token scopes (any one): org:ci, project:admin, project:releases, project:write.',
		riskLevel: 'write',
	},
	'releases.updateFileForProject': {
		description:
			'Update a Project Release File. Update metadata of an existing release file. Currently only the name of the file can be changed. Token scopes (any one): org:ci, project:admin, project:releases, project:write.',
		riskLevel: 'write',
	},
	'releases.uploadFile': {
		description:
			'Upload a New Organization Release File. Upload a new file for the given release. Files must be uploaded using the `multipart/form-data` content type, against the region-specific domain (e.g. `us.sentry.io` or `de.sentry.io`). Token scopes (any one): org:ci, project:admin, project:releases, project:write.',
		riskLevel: 'write',
	},
	'releases.uploadFileForProject': {
		description:
			'Upload a New Project Release File. Upload a new file for the given release. Files must be uploaded using the `multipart/form-data` content type, against the region-specific domain (e.g. `us.sentry.io` or `de.sentry.io`). Token scopes (any one): org:ci, project:admin, project:releases, project:write.',
		riskLevel: 'write',
	},
	'replays.count': {
		description:
			'Retrieve a Count of Replays for a Given Issue or Transaction. Return a count of replays for a list of issue or transaction IDs. The `query` parameter is required. It is a search query that includes exactly one of `issue.id`, `transaction`, or `replay_id` (string or list of strings). Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'replays.createDeletionJob': {
		description:
			'Create Replay Batch Deletion Job. Create a new replay deletion job. Token scopes (any one): project:admin, project:write.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'replays.delete': {
		description:
			'Delete a Replay Instance. Delete a replay. Token scopes (any one): project:admin, project:write.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'replays.get': {
		description:
			'Retrieve a Replay Instance. Return details on an individual replay. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'replays.getDeletionJob': {
		description:
			'Retrieve a Replay Batch-Deletion Job. Fetch a replay delete job instance. Token scopes (any one): project:admin, project:write.',
		riskLevel: 'read',
	},
	'replays.getRecordingSegment': {
		description:
			'Retrieve a Recording Segment. Return a replay recording segment. Token scopes (any one): project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'replays.list': {
		description:
			"List an Organization's Replays. Return a list of replays belonging to an organization. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'replays.listClicks': {
		description:
			'List Clicked Nodes. Retrieve a collection of RRWeb DOM node-ids and the timestamp they were clicked. Token scopes (any one): project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'replays.listDeletionJobs': {
		description:
			'List Replay Batch-Deletion Jobs. Retrieve a collection of replay delete jobs. Token scopes (any one): project:admin, project:write.',
		riskLevel: 'read',
	},
	'replays.listRecordingSegments': {
		description:
			'List Recording Segments. Return a collection of replay recording segments. Token scopes (any one): project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'replays.listSelectors': {
		description:
			"List an Organization's Selectors. Return a list of selectors for a given organization. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'replays.listViewedBy': {
		description:
			'List Users Who Have Viewed a Replay. Return a list of users who have viewed a replay. Token scopes (any one): event:admin, event:read, event:write.',
		riskLevel: 'read',
	},
	'repositories.linkToProject': {
		description:
			'Link a Repository to a Project. Link a repository to a project. The repository must already exist in the organization (connected via a VCS integration). Idempotent: returns 200 if the link already exists, 201 if created. Token scopes (any one): project:admin, project:write.',
		riskLevel: 'write',
	},
	'repositories.list': {
		description:
			"List an Organization's Repositories. Return a list of version control repositories for a given organization. Token scopes (any one): org:admin, org:ci, org:integrations, org:read, org:write.",
		riskLevel: 'read',
	},
	'repositories.listCommits': {
		description:
			"List a Repository's Commits. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'repositories.listForProject': {
		description:
			'List Repositories Linked to a Project. List all repositories linked to a project. Pass `?includeMappingCount=1` to include the number of code path mappings per repository. Omitting it keeps the query cheaper for callers that only need the list of connections. Token scopes (any one): project:admin, project:read, project:write.',
		riskLevel: 'read',
	},
	'repositories.updateSettings': {
		description:
			'Update Settings for Organization Repositories. Update code review settings for one or more repositories in the organization. Provide at least one of `enabledCodeReview` or `codeReviewTriggers`. Token scopes (any one): org:admin, org:integrations, org:write.',
		riskLevel: 'write',
	},
	'scim.deleteGroup': {
		description:
			'Delete an Individual Team. Delete a team with a SCIM Group DELETE Request. Token scopes (any one): team:admin.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'scim.deleteUser': {
		description:
			'Delete an Organization Member via SCIM. Delete an organization member with a SCIM User DELETE Request. Token scopes (any one): member:admin.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'scim.getGroup': {
		description:
			'Query an Individual Team. Query an individual team with a SCIM Group GET Request. - Note that the members field will only contain up to 10000 members. Token scopes (any one): team:admin, team:read, team:write.',
		riskLevel: 'read',
	},
	'scim.getResourceType': {
		description:
			'Query an Individual SCIM Resource Type. Return a single SCIM resource type by name (`User` or `Group`). Token scopes (any one): member:admin, member:read, member:write.',
		riskLevel: 'read',
	},
	'scim.getSchema': {
		description:
			'Query an Individual SCIM Schema. Return a single SCIM schema definition by its URI. Sentry supports the core User and Group schemas. Token scopes (any one): member:admin, member:read, member:write.',
		riskLevel: 'read',
	},
	'scim.getServiceProviderConfig': {
		description:
			'Retrieve the SCIM Service Provider Configuration. Return the SCIM Service Provider Configuration, which describes the SCIM 2.0 protocol features Sentry supports (RFC 7643 section 5). Token scopes (any one): member:admin, member:read, member:write.',
		riskLevel: 'read',
	},
	'scim.getUser': {
		description:
			"Query an Individual Organization Member. Query an individual organization member with a SCIM User GET Request. - The `name` object will contain fields `firstName` and `lastName` with the values of `N/A`. Sentry's SCIM API does not currently support these fields but returns them for compatibility purposes. Token scopes (any one): member:admin, member:read, member:write.",
		riskLevel: 'read',
	},
	'scim.listGroups': {
		description:
			"List an Organization's Paginated Teams. Returns a paginated list of teams bound to a organization with a SCIM Groups GET Request. Note that the members field will only contain up to 10,000 members. Token scopes (any one): team:admin, team:read, team:write.",
		riskLevel: 'read',
	},
	'scim.listResourceTypes': {
		description:
			'List the SCIM Resource Types. List the resource types available via SCIM: User (organization members) and Group (teams). Pagination parameters are ignored per RFC 7644 section 4; both resource types are always returned. Token scopes (any one): member:admin, member:read, member:write.',
		riskLevel: 'read',
	},
	'scim.listUsers': {
		description:
			"List an Organization's SCIM Members. Returns a paginated list of members bound to a organization with a SCIM Users GET Request. Token scopes (any one): member:admin, member:read, member:write.",
		riskLevel: 'read',
	},
	'scim.provisionGroup': {
		description:
			'Provision a New Team. Create a new team bound to an organization via a SCIM Groups POST Request. The slug will have a normalization of uppercases/spaces to lowercases and dashes. Note that teams are always created with an empty member set. Token scopes (any one): team:admin, team:write.',
		riskLevel: 'write',
	},
	'scim.provisionUser': {
		description:
			'Provision a New Organization Member. Create a new Organization Member via a SCIM Users POST Request. Note that this API does not support setting secondary emails. Token scopes (any one): member:admin, member:write.',
		riskLevel: 'write',
	},
	'scim.updateGroup': {
		description:
			"Update a Team's Attributes. Update a team's attributes with a SCIM Group PATCH Request. Token scopes (any one): team:admin, team:write.",
		riskLevel: 'write',
	},
	'scim.updateUser': {
		description:
			"Update an Organization Member's Attributes. Update an organization member's attributes with a SCIM PATCH Request. Token scopes (any one): member:admin, member:write.",
		riskLevel: 'write',
	},
	'seer.addRepositories': {
		description:
			"Add Repositories to Seer for a Project. Add the specified repositories to Seer without removing other repositories. At least one repository is required. Re-submitting a repository replaces its branchName, instructions, and branchOverrides; omitted values are cleared. Experimental in Sentry's API: it may change without notice. Token scopes (any one): project:admin, project:write.",
		riskLevel: 'write',
	},
	'seer.listModels': {
		description:
			'List Seer AI Models. Get list of actively used LLM model names from Seer. Returns the list of AI models that are currently used in production in Seer. This endpoint does not require authentication and can be used to discover which models Seer uses. Requests to this endpoint should use the region-specific domain eg.',
		riskLevel: 'read',
	},
	'seer.listRepositories': {
		description:
			"List Repositories Configured for Seer. List repositories connected to Seer for the project. Experimental in Sentry's API: it may change without notice. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'seer.replaceRepositories': {
		description:
			"Replace Repositories Configured for Seer. Replace the project's active Seer repository configurations with the submitted repositories. An empty `repos` list removes all active Seer repository configurations. Inactive repository configurations are retained and become available again if the repositories are reactivated. Experimental in Sentry's API: it may change without notice. Token scopes (any one): project:admin, project:write.",
		riskLevel: 'write',
	},
	'sentryAppInstallations.deleteExternalIssue': {
		description:
			'Delete an external issue. Token scopes (any one): event:write, event:admin.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'sentryAppInstallations.executeExternalIssueAction': {
		description:
			"Create or Link an External Issue Through a Sentry App. Invoke the installed app's issue-link callback and store the returned association. Submit the app-specific form fields alongside `groupId`, `action`, and `uri`. The installation UUID, form fields, and `uri` come from the organization's `issue-link` Sentry App components. Experimental in Sentry's API: it may change without notice. Token scopes (any one): event:admin, event:write.",
		riskLevel: 'write',
	},
	'sentryAppInstallations.getExternalRequestOptions': {
		description:
			"Retrieve a Sentry App's Select Field Options. Request select options from the installed app. Each choice contains its value followed by its label. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:integrations, org:read, org:write.",
		riskLevel: 'read',
	},
	'sentryAppInstallations.upsertExternalIssue': {
		description:
			'Create or update an external issue from an integration platform integration. Token scopes (any one): event:write.',
		riskLevel: 'write',
	},
	'sentryApps.delete': {
		description:
			'Delete a custom integration. Token scopes (any one): org:admin.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'sentryApps.get': {
		description:
			'Retrieve a custom integration by ID or slug. Retrieve a custom integration. Token scopes (any one): event:admin, event:read, event:write, member:read, org:read, project:read, project:releases, team:read.',
		riskLevel: 'read',
	},
	'sentryApps.list': {
		description:
			'Retrieve the custom integrations created by an organization. Retrieve the custom integrations for an organization. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'sentryApps.listComponents': {
		description:
			"List an Organization's Installed Sentry App Components. Retrieve prepared UI components for installed custom integrations, including issue-link forms. API clients can use `filter=issue-link` to create or link an external issue through an app such as Linear. The `uri` values in `schema` are paths on the app's own server. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'sentryApps.listInstallations': {
		description:
			'Return a list of integration platform installations for a given organization. Token scopes (any one): org:read, org:integrations.',
		riskLevel: 'read',
	},
	'sentryApps.update': {
		description:
			'Update an existing custom integration. Token scopes (any one): org:admin, org:write.',
		riskLevel: 'write',
	},
	'serviceHooks.create': {
		description:
			"Register a new service hook on a project. Events include: - event.alert: An alert is generated for an event (via rules). - event.created: A new event has been processed. This endpoint requires the 'servicehooks' feature to be enabled for your project. Token scopes (any one): project:write.",
		riskLevel: 'write',
	},
	'serviceHooks.delete': {
		description:
			'Remove a service hook. Token scopes (any one): project:admin.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'serviceHooks.get': {
		description:
			'Return a service hook bound to a project. Token scopes (any one): project:read.',
		riskLevel: 'read',
	},
	'serviceHooks.list': {
		description:
			'Return a list of service hooks bound to a project. Token scopes (any one): project:read.',
		riskLevel: 'read',
	},
	'serviceHooks.update': {
		description:
			'Update a service hook. Token scopes (any one): project:write.',
		riskLevel: 'write',
	},
	'spikeProtection.disable': {
		description:
			'Disables Spike Protection feature for some of the projects within the organization. Token scopes (any one): project:read, project:write, project:admin.',
		riskLevel: 'write',
	},
	'spikeProtection.enable': {
		description:
			'Enables Spike Protection feature for some of the projects within the organization. Token scopes (any one): project:read, project:write, project:admin.',
		riskLevel: 'write',
	},
	'stats.getSessions': {
		description:
			'Retrieve Release Health Session Statistics. Returns a time series of release health session statistics for projects bound to an organization. The interval and date range are subject to certain restrictions and rounding rules. The date range is rounded to align with the interval, and is rounded to at least one hour. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'stats.getSummary': {
		description:
			"Retrieve an Organization's Events Count by Project. Query summarized event counts by project for your Organization. Also see https://docs.sentry.io/api/organizations/retrieve-event-counts-for-an-organization-v2/ for reference. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'stats.listDroppedEvents': {
		description:
			"Query Dropped and Accepted Events/Stats by Outcome and Reason. Return the events Sentry received but dropped (rate limited, filtered, invalid, abuse, client discarded, cardinality limited) bucketed over the requested interval, alongside the accepted volume per bucket so a caller can compute the dropped share. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'stats.listForProject': {
		description:
			"Retrieve Event Counts for a Project. Return a set of points representing a normalized timestamp and the number of events seen in the period. Query ranges are limited to Sentry's configured time-series resolutions. This endpoint may change in the future without notice. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'stats.listRelayUsage': {
		description:
			"List an Organization's trusted Relays. Return a list of trusted relays bound to an organization. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'stats.query': {
		description:
			'Retrieve Event Counts for an Organization (v2). Query event counts for your Organization. Select a field, define a date range, and group or filter by columns. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'symbolSources.add': {
		description:
			'Add a Symbol Source to a Project. Add a custom symbol source to a project. Token scopes (any one): project:admin, project:write.',
		riskLevel: 'write',
	},
	'symbolSources.delete': {
		description:
			'Delete a Symbol Source from a Project. Delete a custom symbol source from a project. Token scopes (any one): project:admin.',
		riskLevel: 'destructive',
		irreversible: true,
	},
	'symbolSources.list': {
		description:
			"Retrieve a Project's Symbol Sources. List custom symbol sources configured for a project. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'symbolSources.update': {
		description:
			"Update a Project's Symbol Source. Update a custom symbol source in a project. Token scopes (any one): project:admin, project:write.",
		riskLevel: 'write',
	},
	'tags.list': {
		description:
			"List an Organization's Tags. Return a list of tag keys for the given organization. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'tags.listValues': {
		description:
			'Return a list of values associated with this key. The `query` parameter can be used to to perform a "contains" match on values. When [paginated](/api/pagination) can return at most 1000 values. Token scopes (any one): project:read.',
		riskLevel: 'read',
	},
	'teams.listMembers': {
		description:
			"List a Team's Members. List all members on a team. The response will not include members with pending invites. Token scopes (any one): team:admin, team:read, team:write.",
		riskLevel: 'read',
	},
	'teams.listMine': {
		description:
			"List a User's Teams for an Organization. Returns a list of teams the user has access to in the specified organization. Note that this endpoint is restricted to user auth tokens (https://docs.sentry.io/account/auth-tokens/#user-auth-tokens). Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'teams.listProjects': {
		description:
			"List a Team's Projects. Return a list of projects bound to a team. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'traces.get': {
		description:
			'Retrieve a Trace. Retrieve the spans, errors, and (optionally) uptime checks that make up a single trace. The response is a list of top-level events; each item may have nested `children`, `errors`, and `occurrences` arrays representing related items. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'traces.getItem': {
		description:
			"Retrieve a Trace Item. Retrieve a span, log or other trace item of a project, with all of its attributes. Pass the `meta.routingHint` of the events response that listed the item as `routing_hint`, unchanged. An invalid hint returns 400. Experimental in Sentry's API: it may change without notice. Token scopes (any one): project:admin, project:read, project:write.",
		riskLevel: 'read',
	},
	'traces.getItemStats': {
		description:
			'Compute statistics, such as attribute value distributions, over the trace items (spans or occurrences) matching the given query within the requested time range. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'traces.getMeta': {
		description:
			'Retrieve Trace Metadata. Retrieve aggregate metadata for a single trace, including counts of spans, errors, performance issues, logs, and metrics, along with per-span-operation and per-transaction child-count breakdowns. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'traces.listItemAttributes': {
		description:
			"List Trace Item Attributes. List the attribute keys available on a given trace item dataset (spans, logs, trace metrics, etc.), with optional substring and structured filtering. Pass `expand=context` (experimental) to include each attribute's metadata: a brief description, examples, and deprecation details. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'traces.listLogs': {
		description:
			'List Logs for Traces or a Replay. List the logs belonging to one or more traces, or to a replay, across all projects in the organization the caller can access. A trace can span many projects, so the `project` filter is ignored. Token scopes (any one): org:admin, org:read, org:write.',
		riskLevel: 'read',
	},
	'traces.listMetrics': {
		description:
			"List an Organization's Trace Metrics. List trace metrics (name, type, unit, count, last seen) with optional context. Experimental in Sentry's API: it may change without notice. Token scopes (any one): org:admin, org:read, org:write.",
		riskLevel: 'read',
	},
	'userFeedback.list': {
		description:
			'Return a list of user feedback items within this project. *This list does not include submissions from the User Feedback Widget (https://docs.sentry.io/product/user-feedback/#user-feedback-widget). Token scopes (any one): project:read.',
		riskLevel: 'read',
	},
	'users.get': {
		description:
			"Retrieve a User's Details. Return the authenticated user's account details, including email addresses, two-factor authenticators, SSO identities and preferences. Use `me` as the `user_id`. Any personal auth token or OAuth application token can call this endpoint for its own user, and no scope is required.",
		riskLevel: 'read',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof sentryGeneratedEndpointsNested
>;
