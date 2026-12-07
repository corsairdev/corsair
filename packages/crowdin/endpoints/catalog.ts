// Generated with endpoints/operation-types.ts from Crowdin's OpenAPI spec:
// one entry per operation in crowdin-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { crowdinSchemaEntry } from './openapi-schema';
import { createCrowdinOperation as op } from './operations';

export const crowdinEndpointsNested = {
	applications: {
		api: {
			create: op('applications.api.create'),
			delete: op('applications.api.delete'),
			get: op('applications.api.get'),
			replace: op('applications.api.replace'),
			update: op('applications.api.update'),
		},
		apiAllJobs: {
			list: op('applications.apiAllJobs.list'),
		},
		apiCrowdinFiles: {
			list: op('applications.apiCrowdinFiles.list'),
		},
		apiCrowdinUpdate: {
			create: op('applications.apiCrowdinUpdate.create'),
		},
		apiFileProgress: {
			get: op('applications.apiFileProgress.get'),
		},
		apiIntegrationFiles: {
			list: op('applications.apiIntegrationFiles.list'),
		},
		apiIntegrationUpdate: {
			create: op('applications.apiIntegrationUpdate.create'),
		},
		apiJobInfo: {
			get: op('applications.apiJobInfo.get'),
		},
		apiJobs: {
			delete: op('applications.apiJobs.delete'),
		},
		apiLogin: {
			create: op('applications.apiLogin.create'),
		},
		apiLoginFields: {
			get: op('applications.apiLoginFields.get'),
		},
		apiSettings: {
			create: op('applications.apiSettings.create'),
			get: op('applications.apiSettings.get'),
		},
		apiSyncSettings: {
			create: op('applications.apiSyncSettings.create'),
			get: op('applications.apiSyncSettings.get'),
		},
		consents: {
			create: op('applications.consents.create'),
			delete: op('applications.consents.delete'),
			list: op('applications.consents.list'),
			update: op('applications.consents.update'),
		},
		creditsSettings: {
			get: op('applications.creditsSettings.get'),
			update: op('applications.creditsSettings.update'),
		},
		creditsTransactions: {
			create: op('applications.creditsTransactions.create'),
			get: op('applications.creditsTransactions.get'),
			list: op('applications.creditsTransactions.list'),
		},
		creditsTransactionsExports: {
			create: op('applications.creditsTransactionsExports.create'),
			get: op('applications.creditsTransactionsExports.get'),
		},
		creditsTransactionsExportsDownload: {
			get: op('applications.creditsTransactionsExportsDownload.get'),
		},
		creditsUsage: {
			get: op('applications.creditsUsage.get'),
		},
		creditsUsageMembers: {
			get: op('applications.creditsUsageMembers.get'),
			list: op('applications.creditsUsageMembers.list'),
		},
		installations: {
			create: op('applications.installations.create'),
			delete: op('applications.installations.delete'),
			get: op('applications.installations.get'),
			list: op('applications.installations.list'),
			update: op('applications.installations.update'),
		},
		installationsDownload: {
			get: op('applications.installationsDownload.get'),
		},
		installationsUpdate: {
			create: op('applications.installationsUpdate.create'),
			get: op('applications.installationsUpdate.get'),
		},
		storageKvRecords: {
			create: op('applications.storageKvRecords.create'),
			delete: op('applications.storageKvRecords.delete'),
			get: op('applications.storageKvRecords.get'),
			list: op('applications.storageKvRecords.list'),
			update: op('applications.storageKvRecords.update'),
		},
	},
	billing: {
		cdnUsage: {
			get: op('billing.cdnUsage.get'),
		},
		creditsUsage: {
			get: op('billing.creditsUsage.get'),
		},
		payments: {
			list: op('billing.payments.list'),
		},
		settings: {
			get: op('billing.settings.get'),
			update: op('billing.settings.update'),
		},
		subscription: {
			get: op('billing.subscription.get'),
		},
	},
	branches: {
		list: op('branches.list'),
	},
	directories: {
		list: op('directories.list'),
	},
	files: {
		list: op('files.list'),
	},
	glossaries: {
		concepts: {
			delete: op('glossaries.concepts.delete'),
			get: op('glossaries.concepts.get'),
			list: op('glossaries.concepts.list'),
			replace: op('glossaries.concepts.replace'),
		},
		concordance: {
			create: op('glossaries.concordance.create'),
		},
		create: op('glossaries.create'),
		delete: op('glossaries.delete'),
		exports: {
			create: op('glossaries.exports.create'),
			get: op('glossaries.exports.get'),
		},
		exportsDownload: {
			get: op('glossaries.exportsDownload.get'),
		},
		get: op('glossaries.get'),
		imports: {
			create: op('glossaries.imports.create'),
			get: op('glossaries.imports.get'),
		},
		list: op('glossaries.list'),
		terms: {
			create: op('glossaries.terms.create'),
			delete: op('glossaries.terms.delete'),
			deleteMany: op('glossaries.terms.deleteMany'),
			get: op('glossaries.terms.get'),
			list: op('glossaries.terms.list'),
			update: op('glossaries.terms.update'),
		},
		update: op('glossaries.update'),
	},
	languages: {
		create: op('languages.create'),
		delete: op('languages.delete'),
		get: op('languages.get'),
		list: op('languages.list'),
		update: op('languages.update'),
	},
	managers: {
		create: op('managers.create'),
		delete: op('managers.delete'),
		get: op('managers.get'),
		list: op('managers.list'),
		update: op('managers.update'),
	},
	mts: {
		get: op('mts.get'),
		list: op('mts.list'),
		translations: {
			create: op('mts.translations.create'),
		},
	},
	notify: {
		create: op('notify.create'),
	},
	oauthClients: {
		create: op('oauthClients.create'),
		get: op('oauthClients.get'),
		list: op('oauthClients.list'),
	},
	projects: {
		advisorsChecks: {
			create: op('projects.advisorsChecks.create'),
			get: op('projects.advisorsChecks.get'),
		},
		advisorsInsights: {
			list: op('projects.advisorsInsights.list'),
			update: op('projects.advisorsInsights.update'),
		},
		aiSettings: {
			get: op('projects.aiSettings.get'),
			update: op('projects.aiSettings.update'),
		},
		applicationsModules: {
			list: op('projects.applicationsModules.list'),
			update: op('projects.applicationsModules.update'),
		},
		applicationsModulesAdvisorsInsights: {
			replace: op('projects.applicationsModulesAdvisorsInsights.replace'),
		},
		approvals: {
			create: op('projects.approvals.create'),
			delete: op('projects.approvals.delete'),
			deleteMany: op('projects.approvals.deleteMany'),
			get: op('projects.approvals.get'),
			list: op('projects.approvals.list'),
			update: op('projects.approvals.update'),
		},
		branches: {
			create: op('projects.branches.create'),
			delete: op('projects.branches.delete'),
			get: op('projects.branches.get'),
			list: op('projects.branches.list'),
			update: op('projects.branches.update'),
		},
		branchesClones: {
			create: op('projects.branchesClones.create'),
			get: op('projects.branchesClones.get'),
		},
		branchesClonesBranch: {
			get: op('projects.branchesClonesBranch.get'),
		},
		branchesJobs: {
			get: op('projects.branchesJobs.get'),
		},
		branchesLanguagesProgress: {
			get: op('projects.branchesLanguagesProgress.get'),
		},
		branchesMerges: {
			create: op('projects.branchesMerges.create'),
			get: op('projects.branchesMerges.get'),
		},
		branchesMergesSummary: {
			get: op('projects.branchesMergesSummary.get'),
		},
		bundles: {
			create: op('projects.bundles.create'),
			delete: op('projects.bundles.delete'),
			get: op('projects.bundles.get'),
			list: op('projects.bundles.list'),
			update: op('projects.bundles.update'),
		},
		bundlesBranches: {
			get: op('projects.bundlesBranches.get'),
		},
		bundlesExports: {
			create: op('projects.bundlesExports.create'),
			get: op('projects.bundlesExports.get'),
		},
		bundlesExportsDownload: {
			get: op('projects.bundlesExportsDownload.get'),
		},
		bundlesFiles: {
			get: op('projects.bundlesFiles.get'),
		},
		comments: {
			create: op('projects.comments.create'),
			delete: op('projects.comments.delete'),
			get: op('projects.comments.get'),
			list: op('projects.comments.list'),
			update: op('projects.comments.update'),
			updateMany: op('projects.comments.updateMany'),
		},
		commentsAttachments: {
			delete: op('projects.commentsAttachments.delete'),
		},
		create: op('projects.create'),
		delete: op('projects.delete'),
		dictionaries: {
			list: op('projects.dictionaries.list'),
			update: op('projects.dictionaries.update'),
		},
		directories: {
			create: op('projects.directories.create'),
			delete: op('projects.directories.delete'),
			get: op('projects.directories.get'),
			list: op('projects.directories.list'),
			update: op('projects.directories.update'),
		},
		directoriesJobs: {
			get: op('projects.directoriesJobs.get'),
		},
		directoriesLanguagesProgress: {
			get: op('projects.directoriesLanguagesProgress.get'),
		},
		discussions: {
			create: op('projects.discussions.create'),
			delete: op('projects.discussions.delete'),
			get: op('projects.discussions.get'),
			list: op('projects.discussions.list'),
			update: op('projects.discussions.update'),
		},
		discussionsReplies: {
			create: op('projects.discussionsReplies.create'),
			delete: op('projects.discussionsReplies.delete'),
			get: op('projects.discussionsReplies.get'),
			list: op('projects.discussionsReplies.list'),
			update: op('projects.discussionsReplies.update'),
		},
		distributions: {
			create: op('projects.distributions.create'),
			delete: op('projects.distributions.delete'),
			get: op('projects.distributions.get'),
			list: op('projects.distributions.list'),
			update: op('projects.distributions.update'),
		},
		distributionsRelease: {
			create: op('projects.distributionsRelease.create'),
			get: op('projects.distributionsRelease.get'),
		},
		fileFormatSettings: {
			create: op('projects.fileFormatSettings.create'),
			delete: op('projects.fileFormatSettings.delete'),
			get: op('projects.fileFormatSettings.get'),
			list: op('projects.fileFormatSettings.list'),
			update: op('projects.fileFormatSettings.update'),
		},
		fileFormatSettingsCustomSegmentations: {
			delete: op('projects.fileFormatSettingsCustomSegmentations.delete'),
			get: op('projects.fileFormatSettingsCustomSegmentations.get'),
		},
		files: {
			create: op('projects.files.create'),
			delete: op('projects.files.delete'),
			get: op('projects.files.get'),
			list: op('projects.files.list'),
			replace: op('projects.files.replace'),
			update: op('projects.files.update'),
		},
		filesDownload: {
			get: op('projects.filesDownload.get'),
		},
		filesJobs: {
			get: op('projects.filesJobs.get'),
		},
		filesLanguagesProgress: {
			get: op('projects.filesLanguagesProgress.get'),
		},
		filesPreview: {
			get: op('projects.filesPreview.get'),
		},
		filesReferences: {
			create: op('projects.filesReferences.create'),
			delete: op('projects.filesReferences.delete'),
			get: op('projects.filesReferences.get'),
			list: op('projects.filesReferences.list'),
		},
		filesRevisions: {
			get: op('projects.filesRevisions.get'),
			list: op('projects.filesRevisions.list'),
		},
		get: op('projects.get'),
		glossariesConcordance: {
			create: op('projects.glossariesConcordance.create'),
		},
		joinRequests: {
			get: op('projects.joinRequests.get'),
			list: op('projects.joinRequests.list'),
			update: op('projects.joinRequests.update'),
		},
		labels: {
			create: op('projects.labels.create'),
			delete: op('projects.labels.delete'),
			get: op('projects.labels.get'),
			list: op('projects.labels.list'),
			update: op('projects.labels.update'),
		},
		labelsScreenshots: {
			create: op('projects.labelsScreenshots.create'),
			delete: op('projects.labelsScreenshots.delete'),
		},
		labelsStrings: {
			create: op('projects.labelsStrings.create'),
			delete: op('projects.labelsStrings.delete'),
		},
		languagesProgress: {
			get: op('projects.languagesProgress.get'),
			list: op('projects.languagesProgress.list'),
		},
		languagesTranslations: {
			list: op('projects.languagesTranslations.list'),
		},
		list: op('projects.list'),
		logo: {
			delete: op('projects.logo.delete'),
			replace: op('projects.logo.replace'),
		},
		members: {
			create: op('projects.members.create'),
			delete: op('projects.members.delete'),
			get: op('projects.members.get'),
			list: op('projects.members.list'),
			replace: op('projects.members.replace'),
		},
		notify: {
			create: op('projects.notify.create'),
		},
		preTranslations: {
			create: op('projects.preTranslations.create'),
			get: op('projects.preTranslations.get'),
			list: op('projects.preTranslations.list'),
			update: op('projects.preTranslations.update'),
			updateMany: op('projects.preTranslations.updateMany'),
		},
		preTranslationsReport: {
			get: op('projects.preTranslationsReport.get'),
		},
		qaChecks: {
			list: op('projects.qaChecks.list'),
		},
		qaChecksRevalidate: {
			create: op('projects.qaChecksRevalidate.create'),
			delete: op('projects.qaChecksRevalidate.delete'),
			get: op('projects.qaChecksRevalidate.get'),
		},
		reports: {
			create: op('projects.reports.create'),
			get: op('projects.reports.get'),
		},
		reportsDownload: {
			get: op('projects.reportsDownload.get'),
		},
		reportsSettingsTemplates: {
			create: op('projects.reportsSettingsTemplates.create'),
			delete: op('projects.reportsSettingsTemplates.delete'),
			get: op('projects.reportsSettingsTemplates.get'),
			list: op('projects.reportsSettingsTemplates.list'),
			update: op('projects.reportsSettingsTemplates.update'),
		},
		screenshots: {
			create: op('projects.screenshots.create'),
			delete: op('projects.screenshots.delete'),
			get: op('projects.screenshots.get'),
			list: op('projects.screenshots.list'),
			replace: op('projects.screenshots.replace'),
			update: op('projects.screenshots.update'),
		},
		screenshotsTags: {
			create: op('projects.screenshotsTags.create'),
			delete: op('projects.screenshotsTags.delete'),
			deleteMany: op('projects.screenshotsTags.deleteMany'),
			get: op('projects.screenshotsTags.get'),
			list: op('projects.screenshotsTags.list'),
			replace: op('projects.screenshotsTags.replace'),
			update: op('projects.screenshotsTags.update'),
		},
		strings: {
			create: op('projects.strings.create'),
			delete: op('projects.strings.delete'),
			get: op('projects.strings.get'),
			list: op('projects.strings.list'),
			update: op('projects.strings.update'),
			updateMany: op('projects.strings.updateMany'),
		},
		stringsExporterSettings: {
			create: op('projects.stringsExporterSettings.create'),
			delete: op('projects.stringsExporterSettings.delete'),
			get: op('projects.stringsExporterSettings.get'),
			list: op('projects.stringsExporterSettings.list'),
			update: op('projects.stringsExporterSettings.update'),
		},
		stringsReplacements: {
			create: op('projects.stringsReplacements.create'),
			get: op('projects.stringsReplacements.get'),
		},
		stringsReplacementsMatches: {
			list: op('projects.stringsReplacementsMatches.list'),
		},
		stringsReplacementsSummary: {
			get: op('projects.stringsReplacementsSummary.get'),
		},
		stringsUploads: {
			create: op('projects.stringsUploads.create'),
			get: op('projects.stringsUploads.get'),
		},
		systemPlaceholders: {
			list: op('projects.systemPlaceholders.list'),
			update: op('projects.systemPlaceholders.update'),
		},
		tasks: {
			create: op('projects.tasks.create'),
			delete: op('projects.tasks.delete'),
			get: op('projects.tasks.get'),
			list: op('projects.tasks.list'),
			update: op('projects.tasks.update'),
		},
		tasksComments: {
			create: op('projects.tasksComments.create'),
			delete: op('projects.tasksComments.delete'),
			get: op('projects.tasksComments.get'),
			list: op('projects.tasksComments.list'),
			update: op('projects.tasksComments.update'),
		},
		tasksExports: {
			create: op('projects.tasksExports.create'),
		},
		tasksSettingsTemplates: {
			create: op('projects.tasksSettingsTemplates.create'),
			delete: op('projects.tasksSettingsTemplates.delete'),
			get: op('projects.tasksSettingsTemplates.get'),
			list: op('projects.tasksSettingsTemplates.list'),
			update: op('projects.tasksSettingsTemplates.update'),
		},
		tmsConcordance: {
			create: op('projects.tmsConcordance.create'),
		},
		translations: {
			create: op('projects.translations.create'),
			delete: op('projects.translations.delete'),
			deleteMany: op('projects.translations.deleteMany'),
			get: op('projects.translations.get'),
			list: op('projects.translations.list'),
			replace: op('projects.translations.replace'),
			update: op('projects.translations.update'),
			validateQaChecks: op('projects.translations.validateQaChecks'),
		},
		translationsAlignment: {
			create: op('projects.translationsAlignment.create'),
		},
		translationsBuilds: {
			create: op('projects.translationsBuilds.create'),
			delete: op('projects.translationsBuilds.delete'),
			get: op('projects.translationsBuilds.get'),
			list: op('projects.translationsBuilds.list'),
		},
		translationsBuildsDirectories: {
			create: op('projects.translationsBuildsDirectories.create'),
		},
		translationsBuildsDownload: {
			get: op('projects.translationsBuildsDownload.get'),
		},
		translationsBuildsFiles: {
			create: op('projects.translationsBuildsFiles.create'),
		},
		translationsExports: {
			create: op('projects.translationsExports.create'),
		},
		translationsImports: {
			create: op('projects.translationsImports.create'),
			get: op('projects.translationsImports.get'),
		},
		translationsImportsReport: {
			get: op('projects.translationsImportsReport.get'),
		},
		translationsReplacements: {
			create: op('projects.translationsReplacements.create'),
			get: op('projects.translationsReplacements.get'),
		},
		translationsReplacementsMatches: {
			list: op('projects.translationsReplacementsMatches.list'),
		},
		translationsReplacementsReverts: {
			create: op('projects.translationsReplacementsReverts.create'),
			get: op('projects.translationsReplacementsReverts.get'),
			list: op('projects.translationsReplacementsReverts.list'),
		},
		translationsReplacementsRevertsSummary: {
			get: op('projects.translationsReplacementsRevertsSummary.get'),
		},
		translationsReplacementsSummary: {
			get: op('projects.translationsReplacementsSummary.get'),
		},
		update: op('projects.update'),
		votes: {
			create: op('projects.votes.create'),
			delete: op('projects.votes.delete'),
			get: op('projects.votes.get'),
			list: op('projects.votes.list'),
		},
		webhooks: {
			create: op('projects.webhooks.create'),
			delete: op('projects.webhooks.delete'),
			get: op('projects.webhooks.get'),
			list: op('projects.webhooks.list'),
			update: op('projects.webhooks.update'),
		},
		webhooksDeliveries: {
			get: op('projects.webhooksDeliveries.get'),
			list: op('projects.webhooksDeliveries.list'),
			listAll: op('projects.webhooksDeliveries.listAll'),
			resend: op('projects.webhooksDeliveries.resend'),
		},
		webhooksTests: {
			create: op('projects.webhooksTests.create'),
		},
	},
	storages: {
		create: op('storages.create'),
		delete: op('storages.delete'),
		get: op('storages.get'),
		list: op('storages.list'),
	},
	strings: {
		list: op('strings.list'),
	},
	styleGuides: {
		create: op('styleGuides.create'),
		delete: op('styleGuides.delete'),
		get: op('styleGuides.get'),
		list: op('styleGuides.list'),
		update: op('styleGuides.update'),
	},
	tms: {
		concordance: {
			create: op('tms.concordance.create'),
		},
		create: op('tms.create'),
		delete: op('tms.delete'),
		exports: {
			create: op('tms.exports.create'),
			get: op('tms.exports.get'),
		},
		exportsDownload: {
			get: op('tms.exportsDownload.get'),
		},
		get: op('tms.get'),
		imports: {
			create: op('tms.imports.create'),
			get: op('tms.imports.get'),
		},
		list: op('tms.list'),
		segments: {
			create: op('tms.segments.create'),
			delete: op('tms.segments.delete'),
			deleteMany: op('tms.segments.deleteMany'),
			get: op('tms.segments.get'),
			list: op('tms.segments.list'),
			update: op('tms.segments.update'),
			updateMany: op('tms.segments.updateMany'),
		},
		update: op('tms.update'),
	},
	translations: {
		list: op('translations.list'),
	},
	user: {
		list: op('user.list'),
		tasks: {
			list: op('user.tasks.list'),
			update: op('user.tasks.update'),
		},
		update: op('user.update'),
	},
	users: {
		aiFileTranslations: {
			create: op('users.aiFileTranslations.create'),
			delete: op('users.aiFileTranslations.delete'),
			get: op('users.aiFileTranslations.get'),
		},
		aiFileTranslationsDownload: {
			get: op('users.aiFileTranslationsDownload.get'),
		},
		aiFileTranslationsTranslations: {
			get: op('users.aiFileTranslationsTranslations.get'),
		},
		aiPrompts: {
			create: op('users.aiPrompts.create'),
			delete: op('users.aiPrompts.delete'),
			get: op('users.aiPrompts.get'),
			list: op('users.aiPrompts.list'),
			update: op('users.aiPrompts.update'),
		},
		aiPromptsClones: {
			create: op('users.aiPromptsClones.create'),
		},
		aiPromptsCompletions: {
			create: op('users.aiPromptsCompletions.create'),
			delete: op('users.aiPromptsCompletions.delete'),
			get: op('users.aiPromptsCompletions.get'),
		},
		aiPromptsCompletionsDownload: {
			get: op('users.aiPromptsCompletionsDownload.get'),
		},
		aiPromptsFineTuningDatasets: {
			create: op('users.aiPromptsFineTuningDatasets.create'),
			get: op('users.aiPromptsFineTuningDatasets.get'),
		},
		aiPromptsFineTuningDatasetsDownload: {
			get: op('users.aiPromptsFineTuningDatasetsDownload.get'),
		},
		aiPromptsFineTuningJobs: {
			create: op('users.aiPromptsFineTuningJobs.create'),
			get: op('users.aiPromptsFineTuningJobs.get'),
			list: op('users.aiPromptsFineTuningJobs.list'),
		},
		aiPromptsFineTuningJobsEvents: {
			list: op('users.aiPromptsFineTuningJobsEvents.list'),
		},
		aiProviders: {
			create: op('users.aiProviders.create'),
			delete: op('users.aiProviders.delete'),
			get: op('users.aiProviders.get'),
			list: op('users.aiProviders.list'),
			update: op('users.aiProviders.update'),
		},
		aiProvidersGateway: {
			create: op('users.aiProvidersGateway.create'),
			delete: op('users.aiProvidersGateway.delete'),
			get: op('users.aiProvidersGateway.get'),
			replace: op('users.aiProvidersGateway.replace'),
			update: op('users.aiProvidersGateway.update'),
		},
		aiProvidersModels: {
			list: op('users.aiProvidersModels.list'),
			listByProvider: op('users.aiProvidersModels.listByProvider'),
		},
		aiProvidersSupportedModels: {
			list: op('users.aiProvidersSupportedModels.list'),
		},
		aiReports: {
			create: op('users.aiReports.create'),
			get: op('users.aiReports.get'),
		},
		aiReportsDownload: {
			get: op('users.aiReportsDownload.get'),
		},
		aiRequestLogs: {
			list: op('users.aiRequestLogs.list'),
		},
		aiRequestLogsExports: {
			create: op('users.aiRequestLogsExports.create'),
			get: op('users.aiRequestLogsExports.get'),
		},
		aiRequestLogsExportsDownload: {
			get: op('users.aiRequestLogsExportsDownload.get'),
		},
		aiSettings: {
			get: op('users.aiSettings.get'),
			update: op('users.aiSettings.update'),
		},
		aiSettingsSnippets: {
			create: op('users.aiSettingsSnippets.create'),
			delete: op('users.aiSettingsSnippets.delete'),
			get: op('users.aiSettingsSnippets.get'),
			list: op('users.aiSettingsSnippets.list'),
			update: op('users.aiSettingsSnippets.update'),
		},
		aiTranslate: {
			create: op('users.aiTranslate.create'),
		},
		aiUsageMembers: {
			get: op('users.aiUsageMembers.get'),
			list: op('users.aiUsageMembers.list'),
		},
		reportsArchives: {
			delete: op('users.reportsArchives.delete'),
			get: op('users.reportsArchives.get'),
			list: op('users.reportsArchives.list'),
		},
		reportsArchivesExports: {
			create: op('users.reportsArchivesExports.create'),
			get: op('users.reportsArchivesExports.get'),
		},
		reportsArchivesExportsDownload: {
			get: op('users.reportsArchivesExportsDownload.get'),
		},
		reportsSettingsTemplates: {
			create: op('users.reportsSettingsTemplates.create'),
			delete: op('users.reportsSettingsTemplates.delete'),
			get: op('users.reportsSettingsTemplates.get'),
			list: op('users.reportsSettingsTemplates.list'),
			update: op('users.reportsSettingsTemplates.update'),
		},
		securityLogs: {
			get: op('users.securityLogs.get'),
			list: op('users.securityLogs.list'),
		},
		tasks: {
			list: op('users.tasks.list'),
		},
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		deliveries: {
			get: op('webhooks.deliveries.get'),
			list: op('webhooks.deliveries.list'),
			listAll: op('webhooks.deliveries.listAll'),
			resend: op('webhooks.deliveries.resend'),
		},
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		tests: {
			create: op('webhooks.tests.create'),
		},
		update: op('webhooks.update'),
	},
} as const;

export const crowdinEndpointSchemas = {
	'applications.api.create': crowdinSchemaEntry('applications.api.create'),
	'applications.api.delete': crowdinSchemaEntry('applications.api.delete'),
	'applications.api.get': crowdinSchemaEntry('applications.api.get'),
	'applications.api.replace': crowdinSchemaEntry('applications.api.replace'),
	'applications.api.update': crowdinSchemaEntry('applications.api.update'),
	'applications.apiAllJobs.list': crowdinSchemaEntry(
		'applications.apiAllJobs.list',
	),
	'applications.apiCrowdinFiles.list': crowdinSchemaEntry(
		'applications.apiCrowdinFiles.list',
	),
	'applications.apiCrowdinUpdate.create': crowdinSchemaEntry(
		'applications.apiCrowdinUpdate.create',
	),
	'applications.apiFileProgress.get': crowdinSchemaEntry(
		'applications.apiFileProgress.get',
	),
	'applications.apiIntegrationFiles.list': crowdinSchemaEntry(
		'applications.apiIntegrationFiles.list',
	),
	'applications.apiIntegrationUpdate.create': crowdinSchemaEntry(
		'applications.apiIntegrationUpdate.create',
	),
	'applications.apiJobInfo.get': crowdinSchemaEntry(
		'applications.apiJobInfo.get',
	),
	'applications.apiJobs.delete': crowdinSchemaEntry(
		'applications.apiJobs.delete',
	),
	'applications.apiLogin.create': crowdinSchemaEntry(
		'applications.apiLogin.create',
	),
	'applications.apiLoginFields.get': crowdinSchemaEntry(
		'applications.apiLoginFields.get',
	),
	'applications.apiSettings.create': crowdinSchemaEntry(
		'applications.apiSettings.create',
	),
	'applications.apiSettings.get': crowdinSchemaEntry(
		'applications.apiSettings.get',
	),
	'applications.apiSyncSettings.create': crowdinSchemaEntry(
		'applications.apiSyncSettings.create',
	),
	'applications.apiSyncSettings.get': crowdinSchemaEntry(
		'applications.apiSyncSettings.get',
	),
	'applications.consents.create': crowdinSchemaEntry(
		'applications.consents.create',
	),
	'applications.consents.delete': crowdinSchemaEntry(
		'applications.consents.delete',
	),
	'applications.consents.list': crowdinSchemaEntry(
		'applications.consents.list',
	),
	'applications.consents.update': crowdinSchemaEntry(
		'applications.consents.update',
	),
	'applications.creditsSettings.get': crowdinSchemaEntry(
		'applications.creditsSettings.get',
	),
	'applications.creditsSettings.update': crowdinSchemaEntry(
		'applications.creditsSettings.update',
	),
	'applications.creditsTransactions.create': crowdinSchemaEntry(
		'applications.creditsTransactions.create',
	),
	'applications.creditsTransactions.get': crowdinSchemaEntry(
		'applications.creditsTransactions.get',
	),
	'applications.creditsTransactions.list': crowdinSchemaEntry(
		'applications.creditsTransactions.list',
	),
	'applications.creditsTransactionsExports.create': crowdinSchemaEntry(
		'applications.creditsTransactionsExports.create',
	),
	'applications.creditsTransactionsExports.get': crowdinSchemaEntry(
		'applications.creditsTransactionsExports.get',
	),
	'applications.creditsTransactionsExportsDownload.get': crowdinSchemaEntry(
		'applications.creditsTransactionsExportsDownload.get',
	),
	'applications.creditsUsage.get': crowdinSchemaEntry(
		'applications.creditsUsage.get',
	),
	'applications.creditsUsageMembers.get': crowdinSchemaEntry(
		'applications.creditsUsageMembers.get',
	),
	'applications.creditsUsageMembers.list': crowdinSchemaEntry(
		'applications.creditsUsageMembers.list',
	),
	'applications.installations.create': crowdinSchemaEntry(
		'applications.installations.create',
	),
	'applications.installations.delete': crowdinSchemaEntry(
		'applications.installations.delete',
	),
	'applications.installations.get': crowdinSchemaEntry(
		'applications.installations.get',
	),
	'applications.installations.list': crowdinSchemaEntry(
		'applications.installations.list',
	),
	'applications.installations.update': crowdinSchemaEntry(
		'applications.installations.update',
	),
	'applications.installationsDownload.get': crowdinSchemaEntry(
		'applications.installationsDownload.get',
	),
	'applications.installationsUpdate.create': crowdinSchemaEntry(
		'applications.installationsUpdate.create',
	),
	'applications.installationsUpdate.get': crowdinSchemaEntry(
		'applications.installationsUpdate.get',
	),
	'applications.storageKvRecords.create': crowdinSchemaEntry(
		'applications.storageKvRecords.create',
	),
	'applications.storageKvRecords.delete': crowdinSchemaEntry(
		'applications.storageKvRecords.delete',
	),
	'applications.storageKvRecords.get': crowdinSchemaEntry(
		'applications.storageKvRecords.get',
	),
	'applications.storageKvRecords.list': crowdinSchemaEntry(
		'applications.storageKvRecords.list',
	),
	'applications.storageKvRecords.update': crowdinSchemaEntry(
		'applications.storageKvRecords.update',
	),
	'billing.cdnUsage.get': crowdinSchemaEntry('billing.cdnUsage.get'),
	'billing.creditsUsage.get': crowdinSchemaEntry('billing.creditsUsage.get'),
	'billing.payments.list': crowdinSchemaEntry('billing.payments.list'),
	'billing.settings.get': crowdinSchemaEntry('billing.settings.get'),
	'billing.settings.update': crowdinSchemaEntry('billing.settings.update'),
	'billing.subscription.get': crowdinSchemaEntry('billing.subscription.get'),
	'branches.list': crowdinSchemaEntry('branches.list'),
	'directories.list': crowdinSchemaEntry('directories.list'),
	'files.list': crowdinSchemaEntry('files.list'),
	'glossaries.concepts.delete': crowdinSchemaEntry(
		'glossaries.concepts.delete',
	),
	'glossaries.concepts.get': crowdinSchemaEntry('glossaries.concepts.get'),
	'glossaries.concepts.list': crowdinSchemaEntry('glossaries.concepts.list'),
	'glossaries.concepts.replace': crowdinSchemaEntry(
		'glossaries.concepts.replace',
	),
	'glossaries.concordance.create': crowdinSchemaEntry(
		'glossaries.concordance.create',
	),
	'glossaries.create': crowdinSchemaEntry('glossaries.create'),
	'glossaries.delete': crowdinSchemaEntry('glossaries.delete'),
	'glossaries.exports.create': crowdinSchemaEntry('glossaries.exports.create'),
	'glossaries.exports.get': crowdinSchemaEntry('glossaries.exports.get'),
	'glossaries.exportsDownload.get': crowdinSchemaEntry(
		'glossaries.exportsDownload.get',
	),
	'glossaries.get': crowdinSchemaEntry('glossaries.get'),
	'glossaries.imports.create': crowdinSchemaEntry('glossaries.imports.create'),
	'glossaries.imports.get': crowdinSchemaEntry('glossaries.imports.get'),
	'glossaries.list': crowdinSchemaEntry('glossaries.list'),
	'glossaries.terms.create': crowdinSchemaEntry('glossaries.terms.create'),
	'glossaries.terms.delete': crowdinSchemaEntry('glossaries.terms.delete'),
	'glossaries.terms.deleteMany': crowdinSchemaEntry(
		'glossaries.terms.deleteMany',
	),
	'glossaries.terms.get': crowdinSchemaEntry('glossaries.terms.get'),
	'glossaries.terms.list': crowdinSchemaEntry('glossaries.terms.list'),
	'glossaries.terms.update': crowdinSchemaEntry('glossaries.terms.update'),
	'glossaries.update': crowdinSchemaEntry('glossaries.update'),
	'languages.create': crowdinSchemaEntry('languages.create'),
	'languages.delete': crowdinSchemaEntry('languages.delete'),
	'languages.get': crowdinSchemaEntry('languages.get'),
	'languages.list': crowdinSchemaEntry('languages.list'),
	'languages.update': crowdinSchemaEntry('languages.update'),
	'managers.create': crowdinSchemaEntry('managers.create'),
	'managers.delete': crowdinSchemaEntry('managers.delete'),
	'managers.get': crowdinSchemaEntry('managers.get'),
	'managers.list': crowdinSchemaEntry('managers.list'),
	'managers.update': crowdinSchemaEntry('managers.update'),
	'mts.get': crowdinSchemaEntry('mts.get'),
	'mts.list': crowdinSchemaEntry('mts.list'),
	'mts.translations.create': crowdinSchemaEntry('mts.translations.create'),
	'notify.create': crowdinSchemaEntry('notify.create'),
	'oauthClients.create': crowdinSchemaEntry('oauthClients.create'),
	'oauthClients.get': crowdinSchemaEntry('oauthClients.get'),
	'oauthClients.list': crowdinSchemaEntry('oauthClients.list'),
	'projects.advisorsChecks.create': crowdinSchemaEntry(
		'projects.advisorsChecks.create',
	),
	'projects.advisorsChecks.get': crowdinSchemaEntry(
		'projects.advisorsChecks.get',
	),
	'projects.advisorsInsights.list': crowdinSchemaEntry(
		'projects.advisorsInsights.list',
	),
	'projects.advisorsInsights.update': crowdinSchemaEntry(
		'projects.advisorsInsights.update',
	),
	'projects.aiSettings.get': crowdinSchemaEntry('projects.aiSettings.get'),
	'projects.aiSettings.update': crowdinSchemaEntry(
		'projects.aiSettings.update',
	),
	'projects.applicationsModules.list': crowdinSchemaEntry(
		'projects.applicationsModules.list',
	),
	'projects.applicationsModules.update': crowdinSchemaEntry(
		'projects.applicationsModules.update',
	),
	'projects.applicationsModulesAdvisorsInsights.replace': crowdinSchemaEntry(
		'projects.applicationsModulesAdvisorsInsights.replace',
	),
	'projects.approvals.create': crowdinSchemaEntry('projects.approvals.create'),
	'projects.approvals.delete': crowdinSchemaEntry('projects.approvals.delete'),
	'projects.approvals.deleteMany': crowdinSchemaEntry(
		'projects.approvals.deleteMany',
	),
	'projects.approvals.get': crowdinSchemaEntry('projects.approvals.get'),
	'projects.approvals.list': crowdinSchemaEntry('projects.approvals.list'),
	'projects.approvals.update': crowdinSchemaEntry('projects.approvals.update'),
	'projects.branches.create': crowdinSchemaEntry('projects.branches.create'),
	'projects.branches.delete': crowdinSchemaEntry('projects.branches.delete'),
	'projects.branches.get': crowdinSchemaEntry('projects.branches.get'),
	'projects.branches.list': crowdinSchemaEntry('projects.branches.list'),
	'projects.branches.update': crowdinSchemaEntry('projects.branches.update'),
	'projects.branchesClones.create': crowdinSchemaEntry(
		'projects.branchesClones.create',
	),
	'projects.branchesClones.get': crowdinSchemaEntry(
		'projects.branchesClones.get',
	),
	'projects.branchesClonesBranch.get': crowdinSchemaEntry(
		'projects.branchesClonesBranch.get',
	),
	'projects.branchesJobs.get': crowdinSchemaEntry('projects.branchesJobs.get'),
	'projects.branchesLanguagesProgress.get': crowdinSchemaEntry(
		'projects.branchesLanguagesProgress.get',
	),
	'projects.branchesMerges.create': crowdinSchemaEntry(
		'projects.branchesMerges.create',
	),
	'projects.branchesMerges.get': crowdinSchemaEntry(
		'projects.branchesMerges.get',
	),
	'projects.branchesMergesSummary.get': crowdinSchemaEntry(
		'projects.branchesMergesSummary.get',
	),
	'projects.bundles.create': crowdinSchemaEntry('projects.bundles.create'),
	'projects.bundles.delete': crowdinSchemaEntry('projects.bundles.delete'),
	'projects.bundles.get': crowdinSchemaEntry('projects.bundles.get'),
	'projects.bundles.list': crowdinSchemaEntry('projects.bundles.list'),
	'projects.bundles.update': crowdinSchemaEntry('projects.bundles.update'),
	'projects.bundlesBranches.get': crowdinSchemaEntry(
		'projects.bundlesBranches.get',
	),
	'projects.bundlesExports.create': crowdinSchemaEntry(
		'projects.bundlesExports.create',
	),
	'projects.bundlesExports.get': crowdinSchemaEntry(
		'projects.bundlesExports.get',
	),
	'projects.bundlesExportsDownload.get': crowdinSchemaEntry(
		'projects.bundlesExportsDownload.get',
	),
	'projects.bundlesFiles.get': crowdinSchemaEntry('projects.bundlesFiles.get'),
	'projects.comments.create': crowdinSchemaEntry('projects.comments.create'),
	'projects.comments.delete': crowdinSchemaEntry('projects.comments.delete'),
	'projects.comments.get': crowdinSchemaEntry('projects.comments.get'),
	'projects.comments.list': crowdinSchemaEntry('projects.comments.list'),
	'projects.comments.update': crowdinSchemaEntry('projects.comments.update'),
	'projects.comments.updateMany': crowdinSchemaEntry(
		'projects.comments.updateMany',
	),
	'projects.commentsAttachments.delete': crowdinSchemaEntry(
		'projects.commentsAttachments.delete',
	),
	'projects.create': crowdinSchemaEntry('projects.create'),
	'projects.delete': crowdinSchemaEntry('projects.delete'),
	'projects.dictionaries.list': crowdinSchemaEntry(
		'projects.dictionaries.list',
	),
	'projects.dictionaries.update': crowdinSchemaEntry(
		'projects.dictionaries.update',
	),
	'projects.directories.create': crowdinSchemaEntry(
		'projects.directories.create',
	),
	'projects.directories.delete': crowdinSchemaEntry(
		'projects.directories.delete',
	),
	'projects.directories.get': crowdinSchemaEntry('projects.directories.get'),
	'projects.directories.list': crowdinSchemaEntry('projects.directories.list'),
	'projects.directories.update': crowdinSchemaEntry(
		'projects.directories.update',
	),
	'projects.directoriesJobs.get': crowdinSchemaEntry(
		'projects.directoriesJobs.get',
	),
	'projects.directoriesLanguagesProgress.get': crowdinSchemaEntry(
		'projects.directoriesLanguagesProgress.get',
	),
	'projects.discussions.create': crowdinSchemaEntry(
		'projects.discussions.create',
	),
	'projects.discussions.delete': crowdinSchemaEntry(
		'projects.discussions.delete',
	),
	'projects.discussions.get': crowdinSchemaEntry('projects.discussions.get'),
	'projects.discussions.list': crowdinSchemaEntry('projects.discussions.list'),
	'projects.discussions.update': crowdinSchemaEntry(
		'projects.discussions.update',
	),
	'projects.discussionsReplies.create': crowdinSchemaEntry(
		'projects.discussionsReplies.create',
	),
	'projects.discussionsReplies.delete': crowdinSchemaEntry(
		'projects.discussionsReplies.delete',
	),
	'projects.discussionsReplies.get': crowdinSchemaEntry(
		'projects.discussionsReplies.get',
	),
	'projects.discussionsReplies.list': crowdinSchemaEntry(
		'projects.discussionsReplies.list',
	),
	'projects.discussionsReplies.update': crowdinSchemaEntry(
		'projects.discussionsReplies.update',
	),
	'projects.distributions.create': crowdinSchemaEntry(
		'projects.distributions.create',
	),
	'projects.distributions.delete': crowdinSchemaEntry(
		'projects.distributions.delete',
	),
	'projects.distributions.get': crowdinSchemaEntry(
		'projects.distributions.get',
	),
	'projects.distributions.list': crowdinSchemaEntry(
		'projects.distributions.list',
	),
	'projects.distributions.update': crowdinSchemaEntry(
		'projects.distributions.update',
	),
	'projects.distributionsRelease.create': crowdinSchemaEntry(
		'projects.distributionsRelease.create',
	),
	'projects.distributionsRelease.get': crowdinSchemaEntry(
		'projects.distributionsRelease.get',
	),
	'projects.fileFormatSettings.create': crowdinSchemaEntry(
		'projects.fileFormatSettings.create',
	),
	'projects.fileFormatSettings.delete': crowdinSchemaEntry(
		'projects.fileFormatSettings.delete',
	),
	'projects.fileFormatSettings.get': crowdinSchemaEntry(
		'projects.fileFormatSettings.get',
	),
	'projects.fileFormatSettings.list': crowdinSchemaEntry(
		'projects.fileFormatSettings.list',
	),
	'projects.fileFormatSettings.update': crowdinSchemaEntry(
		'projects.fileFormatSettings.update',
	),
	'projects.fileFormatSettingsCustomSegmentations.delete': crowdinSchemaEntry(
		'projects.fileFormatSettingsCustomSegmentations.delete',
	),
	'projects.fileFormatSettingsCustomSegmentations.get': crowdinSchemaEntry(
		'projects.fileFormatSettingsCustomSegmentations.get',
	),
	'projects.files.create': crowdinSchemaEntry('projects.files.create'),
	'projects.files.delete': crowdinSchemaEntry('projects.files.delete'),
	'projects.files.get': crowdinSchemaEntry('projects.files.get'),
	'projects.files.list': crowdinSchemaEntry('projects.files.list'),
	'projects.files.replace': crowdinSchemaEntry('projects.files.replace'),
	'projects.files.update': crowdinSchemaEntry('projects.files.update'),
	'projects.filesDownload.get': crowdinSchemaEntry(
		'projects.filesDownload.get',
	),
	'projects.filesJobs.get': crowdinSchemaEntry('projects.filesJobs.get'),
	'projects.filesLanguagesProgress.get': crowdinSchemaEntry(
		'projects.filesLanguagesProgress.get',
	),
	'projects.filesPreview.get': crowdinSchemaEntry('projects.filesPreview.get'),
	'projects.filesReferences.create': crowdinSchemaEntry(
		'projects.filesReferences.create',
	),
	'projects.filesReferences.delete': crowdinSchemaEntry(
		'projects.filesReferences.delete',
	),
	'projects.filesReferences.get': crowdinSchemaEntry(
		'projects.filesReferences.get',
	),
	'projects.filesReferences.list': crowdinSchemaEntry(
		'projects.filesReferences.list',
	),
	'projects.filesRevisions.get': crowdinSchemaEntry(
		'projects.filesRevisions.get',
	),
	'projects.filesRevisions.list': crowdinSchemaEntry(
		'projects.filesRevisions.list',
	),
	'projects.get': crowdinSchemaEntry('projects.get'),
	'projects.glossariesConcordance.create': crowdinSchemaEntry(
		'projects.glossariesConcordance.create',
	),
	'projects.joinRequests.get': crowdinSchemaEntry('projects.joinRequests.get'),
	'projects.joinRequests.list': crowdinSchemaEntry(
		'projects.joinRequests.list',
	),
	'projects.joinRequests.update': crowdinSchemaEntry(
		'projects.joinRequests.update',
	),
	'projects.labels.create': crowdinSchemaEntry('projects.labels.create'),
	'projects.labels.delete': crowdinSchemaEntry('projects.labels.delete'),
	'projects.labels.get': crowdinSchemaEntry('projects.labels.get'),
	'projects.labels.list': crowdinSchemaEntry('projects.labels.list'),
	'projects.labels.update': crowdinSchemaEntry('projects.labels.update'),
	'projects.labelsScreenshots.create': crowdinSchemaEntry(
		'projects.labelsScreenshots.create',
	),
	'projects.labelsScreenshots.delete': crowdinSchemaEntry(
		'projects.labelsScreenshots.delete',
	),
	'projects.labelsStrings.create': crowdinSchemaEntry(
		'projects.labelsStrings.create',
	),
	'projects.labelsStrings.delete': crowdinSchemaEntry(
		'projects.labelsStrings.delete',
	),
	'projects.languagesProgress.get': crowdinSchemaEntry(
		'projects.languagesProgress.get',
	),
	'projects.languagesProgress.list': crowdinSchemaEntry(
		'projects.languagesProgress.list',
	),
	'projects.languagesTranslations.list': crowdinSchemaEntry(
		'projects.languagesTranslations.list',
	),
	'projects.list': crowdinSchemaEntry('projects.list'),
	'projects.logo.delete': crowdinSchemaEntry('projects.logo.delete'),
	'projects.logo.replace': crowdinSchemaEntry('projects.logo.replace'),
	'projects.members.create': crowdinSchemaEntry('projects.members.create'),
	'projects.members.delete': crowdinSchemaEntry('projects.members.delete'),
	'projects.members.get': crowdinSchemaEntry('projects.members.get'),
	'projects.members.list': crowdinSchemaEntry('projects.members.list'),
	'projects.members.replace': crowdinSchemaEntry('projects.members.replace'),
	'projects.notify.create': crowdinSchemaEntry('projects.notify.create'),
	'projects.preTranslations.create': crowdinSchemaEntry(
		'projects.preTranslations.create',
	),
	'projects.preTranslations.get': crowdinSchemaEntry(
		'projects.preTranslations.get',
	),
	'projects.preTranslations.list': crowdinSchemaEntry(
		'projects.preTranslations.list',
	),
	'projects.preTranslations.update': crowdinSchemaEntry(
		'projects.preTranslations.update',
	),
	'projects.preTranslations.updateMany': crowdinSchemaEntry(
		'projects.preTranslations.updateMany',
	),
	'projects.preTranslationsReport.get': crowdinSchemaEntry(
		'projects.preTranslationsReport.get',
	),
	'projects.qaChecks.list': crowdinSchemaEntry('projects.qaChecks.list'),
	'projects.qaChecksRevalidate.create': crowdinSchemaEntry(
		'projects.qaChecksRevalidate.create',
	),
	'projects.qaChecksRevalidate.delete': crowdinSchemaEntry(
		'projects.qaChecksRevalidate.delete',
	),
	'projects.qaChecksRevalidate.get': crowdinSchemaEntry(
		'projects.qaChecksRevalidate.get',
	),
	'projects.reports.create': crowdinSchemaEntry('projects.reports.create'),
	'projects.reports.get': crowdinSchemaEntry('projects.reports.get'),
	'projects.reportsDownload.get': crowdinSchemaEntry(
		'projects.reportsDownload.get',
	),
	'projects.reportsSettingsTemplates.create': crowdinSchemaEntry(
		'projects.reportsSettingsTemplates.create',
	),
	'projects.reportsSettingsTemplates.delete': crowdinSchemaEntry(
		'projects.reportsSettingsTemplates.delete',
	),
	'projects.reportsSettingsTemplates.get': crowdinSchemaEntry(
		'projects.reportsSettingsTemplates.get',
	),
	'projects.reportsSettingsTemplates.list': crowdinSchemaEntry(
		'projects.reportsSettingsTemplates.list',
	),
	'projects.reportsSettingsTemplates.update': crowdinSchemaEntry(
		'projects.reportsSettingsTemplates.update',
	),
	'projects.screenshots.create': crowdinSchemaEntry(
		'projects.screenshots.create',
	),
	'projects.screenshots.delete': crowdinSchemaEntry(
		'projects.screenshots.delete',
	),
	'projects.screenshots.get': crowdinSchemaEntry('projects.screenshots.get'),
	'projects.screenshots.list': crowdinSchemaEntry('projects.screenshots.list'),
	'projects.screenshots.replace': crowdinSchemaEntry(
		'projects.screenshots.replace',
	),
	'projects.screenshots.update': crowdinSchemaEntry(
		'projects.screenshots.update',
	),
	'projects.screenshotsTags.create': crowdinSchemaEntry(
		'projects.screenshotsTags.create',
	),
	'projects.screenshotsTags.delete': crowdinSchemaEntry(
		'projects.screenshotsTags.delete',
	),
	'projects.screenshotsTags.deleteMany': crowdinSchemaEntry(
		'projects.screenshotsTags.deleteMany',
	),
	'projects.screenshotsTags.get': crowdinSchemaEntry(
		'projects.screenshotsTags.get',
	),
	'projects.screenshotsTags.list': crowdinSchemaEntry(
		'projects.screenshotsTags.list',
	),
	'projects.screenshotsTags.replace': crowdinSchemaEntry(
		'projects.screenshotsTags.replace',
	),
	'projects.screenshotsTags.update': crowdinSchemaEntry(
		'projects.screenshotsTags.update',
	),
	'projects.strings.create': crowdinSchemaEntry('projects.strings.create'),
	'projects.strings.delete': crowdinSchemaEntry('projects.strings.delete'),
	'projects.strings.get': crowdinSchemaEntry('projects.strings.get'),
	'projects.strings.list': crowdinSchemaEntry('projects.strings.list'),
	'projects.strings.update': crowdinSchemaEntry('projects.strings.update'),
	'projects.strings.updateMany': crowdinSchemaEntry(
		'projects.strings.updateMany',
	),
	'projects.stringsExporterSettings.create': crowdinSchemaEntry(
		'projects.stringsExporterSettings.create',
	),
	'projects.stringsExporterSettings.delete': crowdinSchemaEntry(
		'projects.stringsExporterSettings.delete',
	),
	'projects.stringsExporterSettings.get': crowdinSchemaEntry(
		'projects.stringsExporterSettings.get',
	),
	'projects.stringsExporterSettings.list': crowdinSchemaEntry(
		'projects.stringsExporterSettings.list',
	),
	'projects.stringsExporterSettings.update': crowdinSchemaEntry(
		'projects.stringsExporterSettings.update',
	),
	'projects.stringsReplacements.create': crowdinSchemaEntry(
		'projects.stringsReplacements.create',
	),
	'projects.stringsReplacements.get': crowdinSchemaEntry(
		'projects.stringsReplacements.get',
	),
	'projects.stringsReplacementsMatches.list': crowdinSchemaEntry(
		'projects.stringsReplacementsMatches.list',
	),
	'projects.stringsReplacementsSummary.get': crowdinSchemaEntry(
		'projects.stringsReplacementsSummary.get',
	),
	'projects.stringsUploads.create': crowdinSchemaEntry(
		'projects.stringsUploads.create',
	),
	'projects.stringsUploads.get': crowdinSchemaEntry(
		'projects.stringsUploads.get',
	),
	'projects.systemPlaceholders.list': crowdinSchemaEntry(
		'projects.systemPlaceholders.list',
	),
	'projects.systemPlaceholders.update': crowdinSchemaEntry(
		'projects.systemPlaceholders.update',
	),
	'projects.tasks.create': crowdinSchemaEntry('projects.tasks.create'),
	'projects.tasks.delete': crowdinSchemaEntry('projects.tasks.delete'),
	'projects.tasks.get': crowdinSchemaEntry('projects.tasks.get'),
	'projects.tasks.list': crowdinSchemaEntry('projects.tasks.list'),
	'projects.tasks.update': crowdinSchemaEntry('projects.tasks.update'),
	'projects.tasksComments.create': crowdinSchemaEntry(
		'projects.tasksComments.create',
	),
	'projects.tasksComments.delete': crowdinSchemaEntry(
		'projects.tasksComments.delete',
	),
	'projects.tasksComments.get': crowdinSchemaEntry(
		'projects.tasksComments.get',
	),
	'projects.tasksComments.list': crowdinSchemaEntry(
		'projects.tasksComments.list',
	),
	'projects.tasksComments.update': crowdinSchemaEntry(
		'projects.tasksComments.update',
	),
	'projects.tasksExports.create': crowdinSchemaEntry(
		'projects.tasksExports.create',
	),
	'projects.tasksSettingsTemplates.create': crowdinSchemaEntry(
		'projects.tasksSettingsTemplates.create',
	),
	'projects.tasksSettingsTemplates.delete': crowdinSchemaEntry(
		'projects.tasksSettingsTemplates.delete',
	),
	'projects.tasksSettingsTemplates.get': crowdinSchemaEntry(
		'projects.tasksSettingsTemplates.get',
	),
	'projects.tasksSettingsTemplates.list': crowdinSchemaEntry(
		'projects.tasksSettingsTemplates.list',
	),
	'projects.tasksSettingsTemplates.update': crowdinSchemaEntry(
		'projects.tasksSettingsTemplates.update',
	),
	'projects.tmsConcordance.create': crowdinSchemaEntry(
		'projects.tmsConcordance.create',
	),
	'projects.translations.create': crowdinSchemaEntry(
		'projects.translations.create',
	),
	'projects.translations.delete': crowdinSchemaEntry(
		'projects.translations.delete',
	),
	'projects.translations.deleteMany': crowdinSchemaEntry(
		'projects.translations.deleteMany',
	),
	'projects.translations.get': crowdinSchemaEntry('projects.translations.get'),
	'projects.translations.list': crowdinSchemaEntry(
		'projects.translations.list',
	),
	'projects.translations.replace': crowdinSchemaEntry(
		'projects.translations.replace',
	),
	'projects.translations.update': crowdinSchemaEntry(
		'projects.translations.update',
	),
	'projects.translations.validateQaChecks': crowdinSchemaEntry(
		'projects.translations.validateQaChecks',
	),
	'projects.translationsAlignment.create': crowdinSchemaEntry(
		'projects.translationsAlignment.create',
	),
	'projects.translationsBuilds.create': crowdinSchemaEntry(
		'projects.translationsBuilds.create',
	),
	'projects.translationsBuilds.delete': crowdinSchemaEntry(
		'projects.translationsBuilds.delete',
	),
	'projects.translationsBuilds.get': crowdinSchemaEntry(
		'projects.translationsBuilds.get',
	),
	'projects.translationsBuilds.list': crowdinSchemaEntry(
		'projects.translationsBuilds.list',
	),
	'projects.translationsBuildsDirectories.create': crowdinSchemaEntry(
		'projects.translationsBuildsDirectories.create',
	),
	'projects.translationsBuildsDownload.get': crowdinSchemaEntry(
		'projects.translationsBuildsDownload.get',
	),
	'projects.translationsBuildsFiles.create': crowdinSchemaEntry(
		'projects.translationsBuildsFiles.create',
	),
	'projects.translationsExports.create': crowdinSchemaEntry(
		'projects.translationsExports.create',
	),
	'projects.translationsImports.create': crowdinSchemaEntry(
		'projects.translationsImports.create',
	),
	'projects.translationsImports.get': crowdinSchemaEntry(
		'projects.translationsImports.get',
	),
	'projects.translationsImportsReport.get': crowdinSchemaEntry(
		'projects.translationsImportsReport.get',
	),
	'projects.translationsReplacements.create': crowdinSchemaEntry(
		'projects.translationsReplacements.create',
	),
	'projects.translationsReplacements.get': crowdinSchemaEntry(
		'projects.translationsReplacements.get',
	),
	'projects.translationsReplacementsMatches.list': crowdinSchemaEntry(
		'projects.translationsReplacementsMatches.list',
	),
	'projects.translationsReplacementsReverts.create': crowdinSchemaEntry(
		'projects.translationsReplacementsReverts.create',
	),
	'projects.translationsReplacementsReverts.get': crowdinSchemaEntry(
		'projects.translationsReplacementsReverts.get',
	),
	'projects.translationsReplacementsReverts.list': crowdinSchemaEntry(
		'projects.translationsReplacementsReverts.list',
	),
	'projects.translationsReplacementsRevertsSummary.get': crowdinSchemaEntry(
		'projects.translationsReplacementsRevertsSummary.get',
	),
	'projects.translationsReplacementsSummary.get': crowdinSchemaEntry(
		'projects.translationsReplacementsSummary.get',
	),
	'projects.update': crowdinSchemaEntry('projects.update'),
	'projects.votes.create': crowdinSchemaEntry('projects.votes.create'),
	'projects.votes.delete': crowdinSchemaEntry('projects.votes.delete'),
	'projects.votes.get': crowdinSchemaEntry('projects.votes.get'),
	'projects.votes.list': crowdinSchemaEntry('projects.votes.list'),
	'projects.webhooks.create': crowdinSchemaEntry('projects.webhooks.create'),
	'projects.webhooks.delete': crowdinSchemaEntry('projects.webhooks.delete'),
	'projects.webhooks.get': crowdinSchemaEntry('projects.webhooks.get'),
	'projects.webhooks.list': crowdinSchemaEntry('projects.webhooks.list'),
	'projects.webhooks.update': crowdinSchemaEntry('projects.webhooks.update'),
	'projects.webhooksDeliveries.get': crowdinSchemaEntry(
		'projects.webhooksDeliveries.get',
	),
	'projects.webhooksDeliveries.list': crowdinSchemaEntry(
		'projects.webhooksDeliveries.list',
	),
	'projects.webhooksDeliveries.listAll': crowdinSchemaEntry(
		'projects.webhooksDeliveries.listAll',
	),
	'projects.webhooksDeliveries.resend': crowdinSchemaEntry(
		'projects.webhooksDeliveries.resend',
	),
	'projects.webhooksTests.create': crowdinSchemaEntry(
		'projects.webhooksTests.create',
	),
	'storages.create': crowdinSchemaEntry('storages.create'),
	'storages.delete': crowdinSchemaEntry('storages.delete'),
	'storages.get': crowdinSchemaEntry('storages.get'),
	'storages.list': crowdinSchemaEntry('storages.list'),
	'strings.list': crowdinSchemaEntry('strings.list'),
	'styleGuides.create': crowdinSchemaEntry('styleGuides.create'),
	'styleGuides.delete': crowdinSchemaEntry('styleGuides.delete'),
	'styleGuides.get': crowdinSchemaEntry('styleGuides.get'),
	'styleGuides.list': crowdinSchemaEntry('styleGuides.list'),
	'styleGuides.update': crowdinSchemaEntry('styleGuides.update'),
	'tms.concordance.create': crowdinSchemaEntry('tms.concordance.create'),
	'tms.create': crowdinSchemaEntry('tms.create'),
	'tms.delete': crowdinSchemaEntry('tms.delete'),
	'tms.exports.create': crowdinSchemaEntry('tms.exports.create'),
	'tms.exports.get': crowdinSchemaEntry('tms.exports.get'),
	'tms.exportsDownload.get': crowdinSchemaEntry('tms.exportsDownload.get'),
	'tms.get': crowdinSchemaEntry('tms.get'),
	'tms.imports.create': crowdinSchemaEntry('tms.imports.create'),
	'tms.imports.get': crowdinSchemaEntry('tms.imports.get'),
	'tms.list': crowdinSchemaEntry('tms.list'),
	'tms.segments.create': crowdinSchemaEntry('tms.segments.create'),
	'tms.segments.delete': crowdinSchemaEntry('tms.segments.delete'),
	'tms.segments.deleteMany': crowdinSchemaEntry('tms.segments.deleteMany'),
	'tms.segments.get': crowdinSchemaEntry('tms.segments.get'),
	'tms.segments.list': crowdinSchemaEntry('tms.segments.list'),
	'tms.segments.update': crowdinSchemaEntry('tms.segments.update'),
	'tms.segments.updateMany': crowdinSchemaEntry('tms.segments.updateMany'),
	'tms.update': crowdinSchemaEntry('tms.update'),
	'translations.list': crowdinSchemaEntry('translations.list'),
	'user.list': crowdinSchemaEntry('user.list'),
	'user.tasks.list': crowdinSchemaEntry('user.tasks.list'),
	'user.tasks.update': crowdinSchemaEntry('user.tasks.update'),
	'user.update': crowdinSchemaEntry('user.update'),
	'users.aiFileTranslations.create': crowdinSchemaEntry(
		'users.aiFileTranslations.create',
	),
	'users.aiFileTranslations.delete': crowdinSchemaEntry(
		'users.aiFileTranslations.delete',
	),
	'users.aiFileTranslations.get': crowdinSchemaEntry(
		'users.aiFileTranslations.get',
	),
	'users.aiFileTranslationsDownload.get': crowdinSchemaEntry(
		'users.aiFileTranslationsDownload.get',
	),
	'users.aiFileTranslationsTranslations.get': crowdinSchemaEntry(
		'users.aiFileTranslationsTranslations.get',
	),
	'users.aiPrompts.create': crowdinSchemaEntry('users.aiPrompts.create'),
	'users.aiPrompts.delete': crowdinSchemaEntry('users.aiPrompts.delete'),
	'users.aiPrompts.get': crowdinSchemaEntry('users.aiPrompts.get'),
	'users.aiPrompts.list': crowdinSchemaEntry('users.aiPrompts.list'),
	'users.aiPrompts.update': crowdinSchemaEntry('users.aiPrompts.update'),
	'users.aiPromptsClones.create': crowdinSchemaEntry(
		'users.aiPromptsClones.create',
	),
	'users.aiPromptsCompletions.create': crowdinSchemaEntry(
		'users.aiPromptsCompletions.create',
	),
	'users.aiPromptsCompletions.delete': crowdinSchemaEntry(
		'users.aiPromptsCompletions.delete',
	),
	'users.aiPromptsCompletions.get': crowdinSchemaEntry(
		'users.aiPromptsCompletions.get',
	),
	'users.aiPromptsCompletionsDownload.get': crowdinSchemaEntry(
		'users.aiPromptsCompletionsDownload.get',
	),
	'users.aiPromptsFineTuningDatasets.create': crowdinSchemaEntry(
		'users.aiPromptsFineTuningDatasets.create',
	),
	'users.aiPromptsFineTuningDatasets.get': crowdinSchemaEntry(
		'users.aiPromptsFineTuningDatasets.get',
	),
	'users.aiPromptsFineTuningDatasetsDownload.get': crowdinSchemaEntry(
		'users.aiPromptsFineTuningDatasetsDownload.get',
	),
	'users.aiPromptsFineTuningJobs.create': crowdinSchemaEntry(
		'users.aiPromptsFineTuningJobs.create',
	),
	'users.aiPromptsFineTuningJobs.get': crowdinSchemaEntry(
		'users.aiPromptsFineTuningJobs.get',
	),
	'users.aiPromptsFineTuningJobs.list': crowdinSchemaEntry(
		'users.aiPromptsFineTuningJobs.list',
	),
	'users.aiPromptsFineTuningJobsEvents.list': crowdinSchemaEntry(
		'users.aiPromptsFineTuningJobsEvents.list',
	),
	'users.aiProviders.create': crowdinSchemaEntry('users.aiProviders.create'),
	'users.aiProviders.delete': crowdinSchemaEntry('users.aiProviders.delete'),
	'users.aiProviders.get': crowdinSchemaEntry('users.aiProviders.get'),
	'users.aiProviders.list': crowdinSchemaEntry('users.aiProviders.list'),
	'users.aiProviders.update': crowdinSchemaEntry('users.aiProviders.update'),
	'users.aiProvidersGateway.create': crowdinSchemaEntry(
		'users.aiProvidersGateway.create',
	),
	'users.aiProvidersGateway.delete': crowdinSchemaEntry(
		'users.aiProvidersGateway.delete',
	),
	'users.aiProvidersGateway.get': crowdinSchemaEntry(
		'users.aiProvidersGateway.get',
	),
	'users.aiProvidersGateway.replace': crowdinSchemaEntry(
		'users.aiProvidersGateway.replace',
	),
	'users.aiProvidersGateway.update': crowdinSchemaEntry(
		'users.aiProvidersGateway.update',
	),
	'users.aiProvidersModels.list': crowdinSchemaEntry(
		'users.aiProvidersModels.list',
	),
	'users.aiProvidersModels.listByProvider': crowdinSchemaEntry(
		'users.aiProvidersModels.listByProvider',
	),
	'users.aiProvidersSupportedModels.list': crowdinSchemaEntry(
		'users.aiProvidersSupportedModels.list',
	),
	'users.aiReports.create': crowdinSchemaEntry('users.aiReports.create'),
	'users.aiReports.get': crowdinSchemaEntry('users.aiReports.get'),
	'users.aiReportsDownload.get': crowdinSchemaEntry(
		'users.aiReportsDownload.get',
	),
	'users.aiRequestLogs.list': crowdinSchemaEntry('users.aiRequestLogs.list'),
	'users.aiRequestLogsExports.create': crowdinSchemaEntry(
		'users.aiRequestLogsExports.create',
	),
	'users.aiRequestLogsExports.get': crowdinSchemaEntry(
		'users.aiRequestLogsExports.get',
	),
	'users.aiRequestLogsExportsDownload.get': crowdinSchemaEntry(
		'users.aiRequestLogsExportsDownload.get',
	),
	'users.aiSettings.get': crowdinSchemaEntry('users.aiSettings.get'),
	'users.aiSettings.update': crowdinSchemaEntry('users.aiSettings.update'),
	'users.aiSettingsSnippets.create': crowdinSchemaEntry(
		'users.aiSettingsSnippets.create',
	),
	'users.aiSettingsSnippets.delete': crowdinSchemaEntry(
		'users.aiSettingsSnippets.delete',
	),
	'users.aiSettingsSnippets.get': crowdinSchemaEntry(
		'users.aiSettingsSnippets.get',
	),
	'users.aiSettingsSnippets.list': crowdinSchemaEntry(
		'users.aiSettingsSnippets.list',
	),
	'users.aiSettingsSnippets.update': crowdinSchemaEntry(
		'users.aiSettingsSnippets.update',
	),
	'users.aiTranslate.create': crowdinSchemaEntry('users.aiTranslate.create'),
	'users.aiUsageMembers.get': crowdinSchemaEntry('users.aiUsageMembers.get'),
	'users.aiUsageMembers.list': crowdinSchemaEntry('users.aiUsageMembers.list'),
	'users.reportsArchives.delete': crowdinSchemaEntry(
		'users.reportsArchives.delete',
	),
	'users.reportsArchives.get': crowdinSchemaEntry('users.reportsArchives.get'),
	'users.reportsArchives.list': crowdinSchemaEntry(
		'users.reportsArchives.list',
	),
	'users.reportsArchivesExports.create': crowdinSchemaEntry(
		'users.reportsArchivesExports.create',
	),
	'users.reportsArchivesExports.get': crowdinSchemaEntry(
		'users.reportsArchivesExports.get',
	),
	'users.reportsArchivesExportsDownload.get': crowdinSchemaEntry(
		'users.reportsArchivesExportsDownload.get',
	),
	'users.reportsSettingsTemplates.create': crowdinSchemaEntry(
		'users.reportsSettingsTemplates.create',
	),
	'users.reportsSettingsTemplates.delete': crowdinSchemaEntry(
		'users.reportsSettingsTemplates.delete',
	),
	'users.reportsSettingsTemplates.get': crowdinSchemaEntry(
		'users.reportsSettingsTemplates.get',
	),
	'users.reportsSettingsTemplates.list': crowdinSchemaEntry(
		'users.reportsSettingsTemplates.list',
	),
	'users.reportsSettingsTemplates.update': crowdinSchemaEntry(
		'users.reportsSettingsTemplates.update',
	),
	'users.securityLogs.get': crowdinSchemaEntry('users.securityLogs.get'),
	'users.securityLogs.list': crowdinSchemaEntry('users.securityLogs.list'),
	'users.tasks.list': crowdinSchemaEntry('users.tasks.list'),
	'webhooks.create': crowdinSchemaEntry('webhooks.create'),
	'webhooks.delete': crowdinSchemaEntry('webhooks.delete'),
	'webhooks.deliveries.get': crowdinSchemaEntry('webhooks.deliveries.get'),
	'webhooks.deliveries.list': crowdinSchemaEntry('webhooks.deliveries.list'),
	'webhooks.deliveries.listAll': crowdinSchemaEntry(
		'webhooks.deliveries.listAll',
	),
	'webhooks.deliveries.resend': crowdinSchemaEntry(
		'webhooks.deliveries.resend',
	),
	'webhooks.get': crowdinSchemaEntry('webhooks.get'),
	'webhooks.list': crowdinSchemaEntry('webhooks.list'),
	'webhooks.tests.create': crowdinSchemaEntry('webhooks.tests.create'),
	'webhooks.update': crowdinSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof crowdinEndpointsNested>;

export const crowdinEndpointMeta = {
	'applications.api.create': {
		riskLevel: 'write',
		description: 'Add Application Data.',
	},
	'applications.api.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Application Data.',
	},
	'applications.api.get': {
		riskLevel: 'read',
		description: 'Get Application Data.',
	},
	'applications.api.replace': {
		riskLevel: 'write',
		description: 'Update or Restore Application Data.',
	},
	'applications.api.update': {
		riskLevel: 'write',
		description: 'Edit Application Data.',
	},
	'applications.apiAllJobs.list': {
		riskLevel: 'read',
		description:
			'List Jobs (GET /applications/{applicationIdentifier}/api/all-jobs).',
	},
	'applications.apiCrowdinFiles.list': {
		riskLevel: 'read',
		description:
			'List Crowdin Files (GET /applications/{applicationIdentifier}/api/crowdin-files).',
	},
	'applications.apiCrowdinUpdate.create': {
		riskLevel: 'write',
		description: 'Update Crowdin Files.',
	},
	'applications.apiFileProgress.get': {
		riskLevel: 'read',
		description:
			'Get File Progress (GET /applications/{applicationIdentifier}/api/file-progress).',
	},
	'applications.apiIntegrationFiles.list': {
		riskLevel: 'read',
		description: 'List Integration Files.',
	},
	'applications.apiIntegrationUpdate.create': {
		riskLevel: 'write',
		description: 'Update Integration Files.',
	},
	'applications.apiJobInfo.get': {
		riskLevel: 'read',
		description:
			'Get Job Info (GET /applications/{applicationIdentifier}/api/job-info).',
	},
	'applications.apiJobs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel Job (DELETE /applications/{applicationIdentifier}/api/jobs).',
	},
	'applications.apiLogin.create': {
		riskLevel: 'write',
		description:
			'Integration Login (POST /applications/{applicationIdentifier}/api/login).',
	},
	'applications.apiLoginFields.get': {
		riskLevel: 'read',
		description: 'Integration Login Form Fields.',
	},
	'applications.apiSettings.create': {
		riskLevel: 'write',
		description: 'Update Application Settings.',
	},
	'applications.apiSettings.get': {
		riskLevel: 'read',
		description: 'Get Application Settings.',
	},
	'applications.apiSyncSettings.create': {
		riskLevel: 'write',
		description: 'Update Sync Settings.',
	},
	'applications.apiSyncSettings.get': {
		riskLevel: 'read',
		description:
			'Get Sync Settings (GET /applications/{applicationIdentifier}/api/sync-settings).',
	},
	'applications.consents.create': {
		riskLevel: 'write',
		description: 'Create Application Consent Decision.',
	},
	'applications.consents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Application Consent Decision.',
	},
	'applications.consents.list': {
		riskLevel: 'read',
		description: 'List Application Consent Decisions.',
	},
	'applications.consents.update': {
		riskLevel: 'write',
		description: 'Edit Application Consent Decision.',
	},
	'applications.creditsSettings.get': {
		riskLevel: 'read',
		description: 'Get Application Credit Settings.',
	},
	'applications.creditsSettings.update': {
		riskLevel: 'destructive',
		description: 'Edit Application Credit Settings.',
	},
	'applications.creditsTransactions.create': {
		riskLevel: 'destructive',
		description: 'Add Application Credit Transaction.',
	},
	'applications.creditsTransactions.get': {
		riskLevel: 'read',
		description: 'Get Application Credit Transaction.',
	},
	'applications.creditsTransactions.list': {
		riskLevel: 'read',
		description: 'List Application Credit Transactions.',
	},
	'applications.creditsTransactionsExports.create': {
		riskLevel: 'write',
		description: 'Export Application Credit Transactions.',
	},
	'applications.creditsTransactionsExports.get': {
		riskLevel: 'read',
		description: 'Check Application Credit Transactions Export Status.',
	},
	'applications.creditsTransactionsExportsDownload.get': {
		riskLevel: 'read',
		description: 'Download Application Credit Transactions Export.',
	},
	'applications.creditsUsage.get': {
		riskLevel: 'read',
		description: 'Get Application Credit Usage.',
	},
	'applications.creditsUsageMembers.get': {
		riskLevel: 'read',
		description: 'Get Application Credit Usage Member.',
	},
	'applications.creditsUsageMembers.list': {
		riskLevel: 'read',
		description: 'List Application Credit Usage Members.',
	},
	'applications.installations.create': {
		riskLevel: 'write',
		description: 'Install Application (POST /applications/installations).',
	},
	'applications.installations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Application Installation.',
	},
	'applications.installations.get': {
		riskLevel: 'read',
		description: 'Get Application Installation.',
	},
	'applications.installations.list': {
		riskLevel: 'read',
		description: 'List Application Installations.',
	},
	'applications.installations.update': {
		riskLevel: 'write',
		description: 'Edit Application Installation.',
	},
	'applications.installationsDownload.get': {
		riskLevel: 'read',
		description: 'Download Application File.',
	},
	'applications.installationsUpdate.create': {
		riskLevel: 'write',
		description: 'Apply Application Installation Update.',
	},
	'applications.installationsUpdate.get': {
		riskLevel: 'read',
		description: 'Get Application Installation Update.',
	},
	'applications.storageKvRecords.create': {
		riskLevel: 'write',
		description: 'Add Application KV Record.',
	},
	'applications.storageKvRecords.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Application KV Record.',
	},
	'applications.storageKvRecords.get': {
		riskLevel: 'read',
		description: 'Get Application KV Record.',
	},
	'applications.storageKvRecords.list': {
		riskLevel: 'read',
		description: 'List Application KV Records.',
	},
	'applications.storageKvRecords.update': {
		riskLevel: 'write',
		description: 'Edit Application KV Record.',
	},
	'billing.cdnUsage.get': {
		riskLevel: 'read',
		description: 'Get CDN Usage (GET /billing/cdn/usage).',
	},
	'billing.creditsUsage.get': {
		riskLevel: 'read',
		description: 'Get Crowdin Credits Usage.',
	},
	'billing.payments.list': {
		riskLevel: 'read',
		description: 'List Billing Payments.',
	},
	'billing.settings.get': {
		riskLevel: 'read',
		description: 'Get Billing Settings.',
	},
	'billing.settings.update': {
		riskLevel: 'write',
		description: 'Edit Billing Settings.',
	},
	'billing.subscription.get': {
		riskLevel: 'read',
		description: 'Get Billing Subscription.',
	},
	'branches.list': {
		riskLevel: 'read',
		description: 'Search Branches (GET /branches).',
	},
	'directories.list': {
		riskLevel: 'read',
		description: 'Search Directories (GET /directories).',
	},
	'files.list': {
		riskLevel: 'read',
		description: 'Search Files (GET /files).',
	},
	'glossaries.concepts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Concept (DELETE /glossaries/{glossaryId}/concepts/{conceptId}).',
	},
	'glossaries.concepts.get': {
		riskLevel: 'read',
		description:
			'Get Concept (GET /glossaries/{glossaryId}/concepts/{conceptId}).',
	},
	'glossaries.concepts.list': {
		riskLevel: 'read',
		description: 'List Concepts (GET /glossaries/{glossaryId}/concepts).',
	},
	'glossaries.concepts.replace': {
		riskLevel: 'write',
		description:
			'Update Concept (PUT /glossaries/{glossaryId}/concepts/{conceptId}).',
	},
	'glossaries.concordance.create': {
		riskLevel: 'write',
		description: 'Concordance search in Glossaries.',
	},
	'glossaries.create': {
		riskLevel: 'write',
		description: 'Add Glossary (POST /glossaries).',
	},
	'glossaries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Glossary (DELETE /glossaries/{glossaryId}).',
	},
	'glossaries.exports.create': {
		riskLevel: 'write',
		description: 'Export Glossary (POST /glossaries/{glossaryId}/exports).',
	},
	'glossaries.exports.get': {
		riskLevel: 'read',
		description: 'Check Glossary Export Status.',
	},
	'glossaries.exportsDownload.get': {
		riskLevel: 'read',
		description:
			'Download Glossary (GET /glossaries/{glossaryId}/exports/{exportId}/download).',
	},
	'glossaries.get': {
		riskLevel: 'read',
		description: 'Get Glossary (GET /glossaries/{glossaryId}).',
	},
	'glossaries.imports.create': {
		riskLevel: 'write',
		description: 'Import Glossary (POST /glossaries/{glossaryId}/imports).',
	},
	'glossaries.imports.get': {
		riskLevel: 'read',
		description: 'Check Glossary Import Status.',
	},
	'glossaries.list': {
		riskLevel: 'read',
		description: 'List Glossaries (GET /glossaries).',
	},
	'glossaries.terms.create': {
		riskLevel: 'write',
		description: 'Add Term (POST /glossaries/{glossaryId}/terms).',
	},
	'glossaries.terms.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Term (DELETE /glossaries/{glossaryId}/terms/{termId}).',
	},
	'glossaries.terms.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Clear Glossary (DELETE /glossaries/{glossaryId}/terms).',
	},
	'glossaries.terms.get': {
		riskLevel: 'read',
		description: 'Get Term (GET /glossaries/{glossaryId}/terms/{termId}).',
	},
	'glossaries.terms.list': {
		riskLevel: 'read',
		description: 'List Terms (GET /glossaries/{glossaryId}/terms).',
	},
	'glossaries.terms.update': {
		riskLevel: 'write',
		description: 'Edit Term (PATCH /glossaries/{glossaryId}/terms/{termId}).',
	},
	'glossaries.update': {
		riskLevel: 'write',
		description: 'Edit Glossary (PATCH /glossaries/{glossaryId}).',
	},
	'languages.create': {
		riskLevel: 'write',
		description: 'Add Custom Language (POST /languages).',
	},
	'languages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Custom Language.',
	},
	'languages.get': {
		riskLevel: 'read',
		description: 'Get Language (GET /languages/{languageId}).',
	},
	'languages.list': {
		riskLevel: 'read',
		description: 'List Supported Languages.',
	},
	'languages.update': {
		riskLevel: 'write',
		description: 'Edit Custom Language.',
	},
	'managers.create': {
		riskLevel: 'write',
		description: 'Add Manager (POST /managers).',
	},
	'managers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Manager (DELETE /managers/{managerId}).',
	},
	'managers.get': {
		riskLevel: 'read',
		description: 'Get Manager (GET /managers/{managerId}).',
	},
	'managers.list': {
		riskLevel: 'read',
		description: 'List Managers (GET /managers).',
	},
	'managers.update': {
		riskLevel: 'write',
		description: 'Edit Manager (PATCH /managers/{managerId}).',
	},
	'mts.get': {
		riskLevel: 'read',
		description: 'Get MT (GET /mts/{mtId}).',
	},
	'mts.list': {
		riskLevel: 'read',
		description: 'List MTs (GET /mts).',
	},
	'mts.translations.create': {
		riskLevel: 'write',
		description: 'Translate via MT (POST /mts/{mtId}/translations).',
	},
	'notify.create': {
		riskLevel: 'destructive',
		description: 'Send Notification to Authenticated User.',
	},
	'oauthClients.create': {
		riskLevel: 'write',
		description: 'Add OAuth Client (POST /oauth-clients).',
	},
	'oauthClients.get': {
		riskLevel: 'read',
		description: 'Get OAuth Client (GET /oauth-clients/{clientId}).',
	},
	'oauthClients.list': {
		riskLevel: 'read',
		description: 'List OAuth Clients (GET /oauth-clients).',
	},
	'projects.advisorsChecks.create': {
		riskLevel: 'write',
		description: 'Create Advisor Check.',
	},
	'projects.advisorsChecks.get': {
		riskLevel: 'read',
		description: 'Get Advisor Check Status.',
	},
	'projects.advisorsInsights.list': {
		riskLevel: 'read',
		description: 'List Advisor Insights.',
	},
	'projects.advisorsInsights.update': {
		riskLevel: 'write',
		description: 'Edit Advisor Insight.',
	},
	'projects.aiSettings.get': {
		riskLevel: 'read',
		description: 'Get Project AI Settings.',
	},
	'projects.aiSettings.update': {
		riskLevel: 'write',
		description: 'Edit Project AI Settings.',
	},
	'projects.applicationsModules.list': {
		riskLevel: 'read',
		description: 'List Project Application Modules.',
	},
	'projects.applicationsModules.update': {
		riskLevel: 'write',
		description: 'Edit Project Application Module.',
	},
	'projects.applicationsModulesAdvisorsInsights.replace': {
		riskLevel: 'write',
		description: 'Create or Update Application Advisor Insight.',
	},
	'projects.approvals.create': {
		riskLevel: 'write',
		description: 'Add Approval (POST /projects/{projectId}/approvals).',
	},
	'projects.approvals.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove Approval (DELETE /projects/{projectId}/approvals/{approvalId}).',
	},
	'projects.approvals.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove String/Asset Approvals.',
	},
	'projects.approvals.get': {
		riskLevel: 'read',
		description:
			'Get Approval (GET /projects/{projectId}/approvals/{approvalId}).',
	},
	'projects.approvals.list': {
		riskLevel: 'read',
		description: 'List Translation Approvals.',
	},
	'projects.approvals.update': {
		riskLevel: 'write',
		description: 'Approval Batch Operations.',
	},
	'projects.branches.create': {
		riskLevel: 'write',
		description: 'Add Branch (POST /projects/{projectId}/branches).',
	},
	'projects.branches.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Branch (DELETE /projects/{projectId}/branches/{branchId}).',
	},
	'projects.branches.get': {
		riskLevel: 'read',
		description: 'Get Branch (GET /projects/{projectId}/branches/{branchId}).',
	},
	'projects.branches.list': {
		riskLevel: 'read',
		description: 'List Branches (GET /projects/{projectId}/branches).',
	},
	'projects.branches.update': {
		riskLevel: 'write',
		description:
			'Edit Branch (PATCH /projects/{projectId}/branches/{branchId}).',
	},
	'projects.branchesClones.create': {
		riskLevel: 'write',
		description:
			'Clone Branch (POST /projects/{projectId}/branches/{branchId}/clones).',
	},
	'projects.branchesClones.get': {
		riskLevel: 'read',
		description: 'Check Branch Clone Status.',
	},
	'projects.branchesClonesBranch.get': {
		riskLevel: 'read',
		description:
			'Get Cloned Branch (GET /projects/{projectId}/branches/{branchId}/clones/{cloneId}/branch).',
	},
	'projects.branchesJobs.get': {
		riskLevel: 'read',
		description: 'Check Delete Branch Job Status.',
	},
	'projects.branchesLanguagesProgress.get': {
		riskLevel: 'read',
		description:
			'Get Branch Progress (GET /projects/{projectId}/branches/{branchId}/languages/progress).',
	},
	'projects.branchesMerges.create': {
		riskLevel: 'write',
		description:
			'Merge Branch (POST /projects/{projectId}/branches/{branchId}/merges).',
	},
	'projects.branchesMerges.get': {
		riskLevel: 'read',
		description: 'Check Branch Merge Status.',
	},
	'projects.branchesMergesSummary.get': {
		riskLevel: 'read',
		description: 'Get Branch Merge Summary.',
	},
	'projects.bundles.create': {
		riskLevel: 'write',
		description: 'Add Bundle (POST /projects/{projectId}/bundles).',
	},
	'projects.bundles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Bundle (DELETE /projects/{projectId}/bundles/{bundleId}).',
	},
	'projects.bundles.get': {
		riskLevel: 'read',
		description: 'Get Bundle (GET /projects/{projectId}/bundles/{bundleId}).',
	},
	'projects.bundles.list': {
		riskLevel: 'read',
		description: 'List Bundles (GET /projects/{projectId}/bundles).',
	},
	'projects.bundles.update': {
		riskLevel: 'write',
		description:
			'Edit Bundle (PATCH /projects/{projectId}/bundles/{bundleId}).',
	},
	'projects.bundlesBranches.get': {
		riskLevel: 'read',
		description: 'Bundle List Branches.',
	},
	'projects.bundlesExports.create': {
		riskLevel: 'write',
		description:
			'Export Bundle (POST /projects/{projectId}/bundles/{bundleId}/exports).',
	},
	'projects.bundlesExports.get': {
		riskLevel: 'read',
		description: 'Check Bundle Export Status.',
	},
	'projects.bundlesExportsDownload.get': {
		riskLevel: 'read',
		description:
			'Download Bundle (GET /projects/{projectId}/bundles/{bundleId}/exports/{exportId}/download).',
	},
	'projects.bundlesFiles.get': {
		riskLevel: 'read',
		description:
			'Bundle List Files (GET /projects/{projectId}/bundles/{bundleId}/files).',
	},
	'projects.comments.create': {
		riskLevel: 'write',
		description: 'Add String/Asset Comment.',
	},
	'projects.comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete String/Asset Comment.',
	},
	'projects.comments.get': {
		riskLevel: 'read',
		description: 'Get String/Asset Comment.',
	},
	'projects.comments.list': {
		riskLevel: 'read',
		description: 'List String/Asset Comments.',
	},
	'projects.comments.update': {
		riskLevel: 'write',
		description: 'Edit String/Asset Comment.',
	},
	'projects.comments.updateMany': {
		riskLevel: 'write',
		description: 'String/Asset Comment Batch Operations.',
	},
	'projects.commentsAttachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Attachment from String/Asset Comment.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Add Project (POST /projects).',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Project (DELETE /projects/{projectId}).',
	},
	'projects.dictionaries.list': {
		riskLevel: 'read',
		description: 'List Dictionaries (GET /projects/{projectId}/dictionaries).',
	},
	'projects.dictionaries.update': {
		riskLevel: 'write',
		description:
			'Edit Dictionary (PATCH /projects/{projectId}/dictionaries/{languageId}).',
	},
	'projects.directories.create': {
		riskLevel: 'write',
		description: 'Add Directory (POST /projects/{projectId}/directories).',
	},
	'projects.directories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Directory (DELETE /projects/{projectId}/directories/{directoryId}).',
	},
	'projects.directories.get': {
		riskLevel: 'read',
		description:
			'Get Directory (GET /projects/{projectId}/directories/{directoryId}).',
	},
	'projects.directories.list': {
		riskLevel: 'read',
		description: 'List Directories (GET /projects/{projectId}/directories).',
	},
	'projects.directories.update': {
		riskLevel: 'write',
		description:
			'Edit Directory (PATCH /projects/{projectId}/directories/{directoryId}).',
	},
	'projects.directoriesJobs.get': {
		riskLevel: 'read',
		description: 'Check Delete Directory Job Status.',
	},
	'projects.directoriesLanguagesProgress.get': {
		riskLevel: 'read',
		description: 'Get Directory Progress.',
	},
	'projects.discussions.create': {
		riskLevel: 'write',
		description: 'Add Project Discussion.',
	},
	'projects.discussions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Project Discussion.',
	},
	'projects.discussions.get': {
		riskLevel: 'read',
		description: 'Get Project Discussion.',
	},
	'projects.discussions.list': {
		riskLevel: 'read',
		description: 'List Project Discussions.',
	},
	'projects.discussions.update': {
		riskLevel: 'write',
		description: 'Edit Project Discussion.',
	},
	'projects.discussionsReplies.create': {
		riskLevel: 'write',
		description: 'Add Discussion Reply.',
	},
	'projects.discussionsReplies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Discussion Reply.',
	},
	'projects.discussionsReplies.get': {
		riskLevel: 'read',
		description: 'Get Discussion Reply.',
	},
	'projects.discussionsReplies.list': {
		riskLevel: 'read',
		description: 'List Discussion Replies.',
	},
	'projects.discussionsReplies.update': {
		riskLevel: 'write',
		description: 'Edit Discussion Reply.',
	},
	'projects.distributions.create': {
		riskLevel: 'write',
		description: 'Add Distribution (POST /projects/{projectId}/distributions).',
	},
	'projects.distributions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Distribution (DELETE /projects/{projectId}/distributions/{hash}).',
	},
	'projects.distributions.get': {
		riskLevel: 'read',
		description:
			'Get Distribution (GET /projects/{projectId}/distributions/{hash}).',
	},
	'projects.distributions.list': {
		riskLevel: 'read',
		description:
			'List Distributions (GET /projects/{projectId}/distributions).',
	},
	'projects.distributions.update': {
		riskLevel: 'write',
		description:
			'Edit Distribution (PATCH /projects/{projectId}/distributions/{hash}).',
	},
	'projects.distributionsRelease.create': {
		riskLevel: 'write',
		description: 'Release Distribution.',
	},
	'projects.distributionsRelease.get': {
		riskLevel: 'read',
		description: 'Get Distribution Release.',
	},
	'projects.fileFormatSettings.create': {
		riskLevel: 'write',
		description: 'Add Project File Format Settings.',
	},
	'projects.fileFormatSettings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Project File Format Settings.',
	},
	'projects.fileFormatSettings.get': {
		riskLevel: 'read',
		description: 'Get Project File Format Settings.',
	},
	'projects.fileFormatSettings.list': {
		riskLevel: 'read',
		description: 'List Project File Format Settings.',
	},
	'projects.fileFormatSettings.update': {
		riskLevel: 'write',
		description: 'Edit Project File Format Settings.',
	},
	'projects.fileFormatSettingsCustomSegmentations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Reset Project File Format Settings Custom Segmentation.',
	},
	'projects.fileFormatSettingsCustomSegmentations.get': {
		riskLevel: 'read',
		description: 'Download Project File Format Settings Custom Segmentation.',
	},
	'projects.files.create': {
		riskLevel: 'write',
		description: 'Add File (POST /projects/{projectId}/files).',
	},
	'projects.files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete File (DELETE /projects/{projectId}/files/{fileId}).',
	},
	'projects.files.get': {
		riskLevel: 'read',
		description: 'Get File (GET /projects/{projectId}/files/{fileId}).',
	},
	'projects.files.list': {
		riskLevel: 'read',
		description: 'List Files (GET /projects/{projectId}/files).',
	},
	'projects.files.replace': {
		riskLevel: 'write',
		description: 'Update or Restore File.',
	},
	'projects.files.update': {
		riskLevel: 'write',
		description: 'Edit File (PATCH /projects/{projectId}/files/{fileId}).',
	},
	'projects.filesDownload.get': {
		riskLevel: 'read',
		description:
			'Download File (GET /projects/{projectId}/files/{fileId}/download).',
	},
	'projects.filesJobs.get': {
		riskLevel: 'read',
		description: 'Check Delete File Job Status.',
	},
	'projects.filesLanguagesProgress.get': {
		riskLevel: 'read',
		description:
			'Get File Progress (GET /projects/{projectId}/files/{fileId}/languages/progress).',
	},
	'projects.filesPreview.get': {
		riskLevel: 'read',
		description: 'Download File Preview.',
	},
	'projects.filesReferences.create': {
		riskLevel: 'write',
		description:
			'Add Asset Reference (POST /projects/{projectId}/files/{fileId}/references).',
	},
	'projects.filesReferences.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Asset Reference.',
	},
	'projects.filesReferences.get': {
		riskLevel: 'read',
		description:
			'Get Asset Reference (GET /projects/{projectId}/files/{fileId}/references/{referenceId}).',
	},
	'projects.filesReferences.list': {
		riskLevel: 'read',
		description: 'List Asset References.',
	},
	'projects.filesRevisions.get': {
		riskLevel: 'read',
		description:
			'Get File Revision (GET /projects/{projectId}/files/{fileId}/revisions/{revisionId}).',
	},
	'projects.filesRevisions.list': {
		riskLevel: 'read',
		description:
			'List File Revisions (GET /projects/{projectId}/files/{fileId}/revisions).',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Get Project (GET /projects/{projectId}).',
	},
	'projects.glossariesConcordance.create': {
		riskLevel: 'write',
		description: 'Concordance search in project Glossaries.',
	},
	'projects.joinRequests.get': {
		riskLevel: 'read',
		description: 'Get Project Join Request.',
	},
	'projects.joinRequests.list': {
		riskLevel: 'read',
		description: 'List Project Join Requests.',
	},
	'projects.joinRequests.update': {
		riskLevel: 'write',
		description: 'Edit Project Join Request.',
	},
	'projects.labels.create': {
		riskLevel: 'write',
		description: 'Add Label (POST /projects/{projectId}/labels).',
	},
	'projects.labels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Label (DELETE /projects/{projectId}/labels/{labelId}).',
	},
	'projects.labels.get': {
		riskLevel: 'read',
		description: 'Get Label (GET /projects/{projectId}/labels/{labelId}).',
	},
	'projects.labels.list': {
		riskLevel: 'read',
		description: 'List Labels (GET /projects/{projectId}/labels).',
	},
	'projects.labels.update': {
		riskLevel: 'write',
		description: 'Edit Label (PATCH /projects/{projectId}/labels/{labelId}).',
	},
	'projects.labelsScreenshots.create': {
		riskLevel: 'write',
		description: 'Assign Label to Screenshots.',
	},
	'projects.labelsScreenshots.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign Label from Screenshots.',
	},
	'projects.labelsStrings.create': {
		riskLevel: 'write',
		description: 'Assign Label to Strings.',
	},
	'projects.labelsStrings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign Label from Strings.',
	},
	'projects.languagesProgress.get': {
		riskLevel: 'read',
		description: 'Get Language Progress.',
	},
	'projects.languagesProgress.list': {
		riskLevel: 'read',
		description: 'Get Project Progress.',
	},
	'projects.languagesTranslations.list': {
		riskLevel: 'read',
		description: 'List Language Translations.',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'List Projects (GET /projects).',
	},
	'projects.logo.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Project Logo (DELETE /projects/{projectId}/logo).',
	},
	'projects.logo.replace': {
		riskLevel: 'write',
		description: 'Upload Project Logo (PUT /projects/{projectId}/logo).',
	},
	'projects.members.create': {
		riskLevel: 'write',
		description: 'Add Project Member (POST /projects/{projectId}/members).',
	},
	'projects.members.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Member From Project.',
	},
	'projects.members.get': {
		riskLevel: 'read',
		description:
			'Get Member Info (GET /projects/{projectId}/members/{memberId}).',
	},
	'projects.members.list': {
		riskLevel: 'read',
		description: 'List Project Members.',
	},
	'projects.members.replace': {
		riskLevel: 'write',
		description: 'Replace Project Member Permissions.',
	},
	'projects.notify.create': {
		riskLevel: 'destructive',
		description: 'Send Notification To Project Members.',
	},
	'projects.preTranslations.create': {
		riskLevel: 'destructive',
		description: 'Apply Auto-Translation.',
	},
	'projects.preTranslations.get': {
		riskLevel: 'read',
		description: 'Auto-Translation Status.',
	},
	'projects.preTranslations.list': {
		riskLevel: 'read',
		description: 'List Auto-Translations.',
	},
	'projects.preTranslations.update': {
		riskLevel: 'write',
		description: 'Edit Auto-Translation.',
	},
	'projects.preTranslations.updateMany': {
		riskLevel: 'write',
		description: 'Auto-Translation Batch Operations.',
	},
	'projects.preTranslationsReport.get': {
		riskLevel: 'read',
		description: 'Auto-Translation Report.',
	},
	'projects.qaChecks.list': {
		riskLevel: 'read',
		description: 'List QA Check Issues.',
	},
	'projects.qaChecksRevalidate.create': {
		riskLevel: 'write',
		description: 'Revalidate QA Checks.',
	},
	'projects.qaChecksRevalidate.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel QA Checks Revalidation.',
	},
	'projects.qaChecksRevalidate.get': {
		riskLevel: 'read',
		description: 'QA Checks Revalidation Status.',
	},
	'projects.reports.create': {
		riskLevel: 'write',
		description: 'Generate Report (POST /projects/{projectId}/reports).',
	},
	'projects.reports.get': {
		riskLevel: 'read',
		description: 'Check Report Generation Status.',
	},
	'projects.reportsDownload.get': {
		riskLevel: 'read',
		description:
			'Download Report (GET /projects/{projectId}/reports/{reportId}/download).',
	},
	'projects.reportsSettingsTemplates.create': {
		riskLevel: 'write',
		description: 'Add Report Settings Template.',
	},
	'projects.reportsSettingsTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Report Settings Template.',
	},
	'projects.reportsSettingsTemplates.get': {
		riskLevel: 'read',
		description: 'Get Report Settings Template.',
	},
	'projects.reportsSettingsTemplates.list': {
		riskLevel: 'read',
		description: 'List Report Settings Templates.',
	},
	'projects.reportsSettingsTemplates.update': {
		riskLevel: 'write',
		description: 'Edit Report Settings Template.',
	},
	'projects.screenshots.create': {
		riskLevel: 'write',
		description: 'Add Screenshot (POST /projects/{projectId}/screenshots).',
	},
	'projects.screenshots.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Screenshot (DELETE /projects/{projectId}/screenshots/{screenshotId}).',
	},
	'projects.screenshots.get': {
		riskLevel: 'read',
		description:
			'Get Screenshot (GET /projects/{projectId}/screenshots/{screenshotId}).',
	},
	'projects.screenshots.list': {
		riskLevel: 'read',
		description: 'List Screenshots (GET /projects/{projectId}/screenshots).',
	},
	'projects.screenshots.replace': {
		riskLevel: 'write',
		description:
			'Update Screenshot (PUT /projects/{projectId}/screenshots/{screenshotId}).',
	},
	'projects.screenshots.update': {
		riskLevel: 'write',
		description:
			'Edit Screenshot (PATCH /projects/{projectId}/screenshots/{screenshotId}).',
	},
	'projects.screenshotsTags.create': {
		riskLevel: 'write',
		description:
			'Add Tag (POST /projects/{projectId}/screenshots/{screenshotId}/tags).',
	},
	'projects.screenshotsTags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Tag (DELETE /projects/{projectId}/screenshots/{screenshotId}/tags/{tagId}).',
	},
	'projects.screenshotsTags.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Clear Tags (DELETE /projects/{projectId}/screenshots/{screenshotId}/tags).',
	},
	'projects.screenshotsTags.get': {
		riskLevel: 'read',
		description:
			'Get Tag (GET /projects/{projectId}/screenshots/{screenshotId}/tags/{tagId}).',
	},
	'projects.screenshotsTags.list': {
		riskLevel: 'read',
		description:
			'List Tags (GET /projects/{projectId}/screenshots/{screenshotId}/tags).',
	},
	'projects.screenshotsTags.replace': {
		riskLevel: 'write',
		description: 'Replace Tags (Auto Tag).',
	},
	'projects.screenshotsTags.update': {
		riskLevel: 'write',
		description:
			'Edit Tag (PATCH /projects/{projectId}/screenshots/{screenshotId}/tags/{tagId}).',
	},
	'projects.strings.create': {
		riskLevel: 'write',
		description: 'Add String (POST /projects/{projectId}/strings).',
	},
	'projects.strings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete String (DELETE /projects/{projectId}/strings/{stringId}).',
	},
	'projects.strings.get': {
		riskLevel: 'read',
		description: 'Get String (GET /projects/{projectId}/strings/{stringId}).',
	},
	'projects.strings.list': {
		riskLevel: 'read',
		description: 'List Strings (GET /projects/{projectId}/strings).',
	},
	'projects.strings.update': {
		riskLevel: 'write',
		description:
			'Edit String (PATCH /projects/{projectId}/strings/{stringId}).',
	},
	'projects.strings.updateMany': {
		riskLevel: 'write',
		description: 'String Batch Operations.',
	},
	'projects.stringsExporterSettings.create': {
		riskLevel: 'write',
		description: 'Add Project Strings Exporter Settings.',
	},
	'projects.stringsExporterSettings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Project Strings Exporter Settings.',
	},
	'projects.stringsExporterSettings.get': {
		riskLevel: 'read',
		description: 'Get Project Strings Exporter Settings.',
	},
	'projects.stringsExporterSettings.list': {
		riskLevel: 'read',
		description: 'List Project Strings Exporter Settings.',
	},
	'projects.stringsExporterSettings.update': {
		riskLevel: 'write',
		description: 'Edit Project Strings Exporter Settings.',
	},
	'projects.stringsReplacements.create': {
		riskLevel: 'write',
		description: 'Replace Text in Source Strings.',
	},
	'projects.stringsReplacements.get': {
		riskLevel: 'read',
		description: 'Get String Replacement Status.',
	},
	'projects.stringsReplacementsMatches.list': {
		riskLevel: 'read',
		description: 'List String Replacement Matches.',
	},
	'projects.stringsReplacementsSummary.get': {
		riskLevel: 'read',
		description: 'Get String Replacement Summary.',
	},
	'projects.stringsUploads.create': {
		riskLevel: 'write',
		description: 'Upload Strings (POST /projects/{projectId}/strings/uploads).',
	},
	'projects.stringsUploads.get': {
		riskLevel: 'read',
		description: 'Upload Strings Status.',
	},
	'projects.systemPlaceholders.list': {
		riskLevel: 'read',
		description: 'List Project System Placeholders.',
	},
	'projects.systemPlaceholders.update': {
		riskLevel: 'write',
		description: 'Project System Placeholder Batch Operations.',
	},
	'projects.tasks.create': {
		riskLevel: 'write',
		description: 'Add Project Task (POST /projects/{projectId}/tasks).',
	},
	'projects.tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Project Task (DELETE /projects/{projectId}/tasks/{taskId}).',
	},
	'projects.tasks.get': {
		riskLevel: 'read',
		description: 'Get Project Task (GET /projects/{projectId}/tasks/{taskId}).',
	},
	'projects.tasks.list': {
		riskLevel: 'read',
		description: 'List Project Tasks (GET /projects/{projectId}/tasks).',
	},
	'projects.tasks.update': {
		riskLevel: 'write',
		description:
			'Edit Project Task (PATCH /projects/{projectId}/tasks/{taskId}).',
	},
	'projects.tasksComments.create': {
		riskLevel: 'write',
		description: 'Add Project Task Comment.',
	},
	'projects.tasksComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Project Task Comment.',
	},
	'projects.tasksComments.get': {
		riskLevel: 'read',
		description: 'Get Project Task Comment.',
	},
	'projects.tasksComments.list': {
		riskLevel: 'read',
		description: 'List Project Task Comments.',
	},
	'projects.tasksComments.update': {
		riskLevel: 'write',
		description: 'Edit Project Task Comment.',
	},
	'projects.tasksExports.create': {
		riskLevel: 'write',
		description: 'Export Project Task Strings.',
	},
	'projects.tasksSettingsTemplates.create': {
		riskLevel: 'write',
		description: 'Add Project Task Settings Template.',
	},
	'projects.tasksSettingsTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Project Task Settings Template.',
	},
	'projects.tasksSettingsTemplates.get': {
		riskLevel: 'read',
		description: 'Get Project Task Settings Template.',
	},
	'projects.tasksSettingsTemplates.list': {
		riskLevel: 'read',
		description: 'List Project Task Settings Templates.',
	},
	'projects.tasksSettingsTemplates.update': {
		riskLevel: 'write',
		description: 'Edit Project Task Settings Template.',
	},
	'projects.tmsConcordance.create': {
		riskLevel: 'write',
		description: 'Concordance search in project TMs.',
	},
	'projects.translations.create': {
		riskLevel: 'write',
		description: 'Add Translation (POST /projects/{projectId}/translations).',
	},
	'projects.translations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Translation (DELETE /projects/{projectId}/translations/{translationId}).',
	},
	'projects.translations.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete String/Asset Translations.',
	},
	'projects.translations.get': {
		riskLevel: 'read',
		description:
			'Get Translation (GET /projects/{projectId}/translations/{translationId}).',
	},
	'projects.translations.list': {
		riskLevel: 'read',
		description: 'List String/Asset Translations.',
	},
	'projects.translations.replace': {
		riskLevel: 'write',
		description:
			'Restore Translation (PUT /projects/{projectId}/translations/{translationId}).',
	},
	'projects.translations.update': {
		riskLevel: 'write',
		description: 'Translation Batch Operations.',
	},
	'projects.translations.validateQaChecks': {
		riskLevel: 'write',
		description: 'Validate text by QA Checks.',
	},
	'projects.translationsAlignment.create': {
		riskLevel: 'write',
		description: 'Translation Alignment.',
	},
	'projects.translationsBuilds.create': {
		riskLevel: 'write',
		description: 'Build Project Translation.',
	},
	'projects.translationsBuilds.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel Build (DELETE /projects/{projectId}/translations/builds/{buildId}).',
	},
	'projects.translationsBuilds.get': {
		riskLevel: 'read',
		description: 'Check Project Build Status.',
	},
	'projects.translationsBuilds.list': {
		riskLevel: 'read',
		description:
			'List Project Builds (GET /projects/{projectId}/translations/builds).',
	},
	'projects.translationsBuildsDirectories.create': {
		riskLevel: 'write',
		description: 'Build Project Directory Translation.',
	},
	'projects.translationsBuildsDownload.get': {
		riskLevel: 'read',
		description: 'Download Project Translations.',
	},
	'projects.translationsBuildsFiles.create': {
		riskLevel: 'write',
		description: 'Build Project File Translation.',
	},
	'projects.translationsExports.create': {
		riskLevel: 'write',
		description: 'Export Project Translation.',
	},
	'projects.translationsImports.create': {
		riskLevel: 'write',
		description:
			'Import Translations (POST /projects/{projectId}/translations/imports).',
	},
	'projects.translationsImports.get': {
		riskLevel: 'read',
		description: 'Import Translations Status.',
	},
	'projects.translationsImportsReport.get': {
		riskLevel: 'read',
		description: 'Import Translations Report.',
	},
	'projects.translationsReplacements.create': {
		riskLevel: 'write',
		description: 'Replace Text in Translations.',
	},
	'projects.translationsReplacements.get': {
		riskLevel: 'read',
		description: 'Get Translation Replacement Status.',
	},
	'projects.translationsReplacementsMatches.list': {
		riskLevel: 'read',
		description: 'List Translation Replacement Matches.',
	},
	'projects.translationsReplacementsReverts.create': {
		riskLevel: 'write',
		description: 'Revert Translation Replacement.',
	},
	'projects.translationsReplacementsReverts.get': {
		riskLevel: 'read',
		description: 'Get Translation Replacement Revert Status.',
	},
	'projects.translationsReplacementsReverts.list': {
		riskLevel: 'read',
		description: 'List Translation Replacement Reverts.',
	},
	'projects.translationsReplacementsRevertsSummary.get': {
		riskLevel: 'read',
		description: 'Get Translation Replacement Revert Summary.',
	},
	'projects.translationsReplacementsSummary.get': {
		riskLevel: 'read',
		description: 'Get Translation Replacement Summary.',
	},
	'projects.update': {
		riskLevel: 'write',
		description: 'Edit Project (PATCH /projects/{projectId}).',
	},
	'projects.votes.create': {
		riskLevel: 'write',
		description: 'Add Vote (POST /projects/{projectId}/votes).',
	},
	'projects.votes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel Vote (DELETE /projects/{projectId}/votes/{voteId}).',
	},
	'projects.votes.get': {
		riskLevel: 'read',
		description: 'Get Vote (GET /projects/{projectId}/votes/{voteId}).',
	},
	'projects.votes.list': {
		riskLevel: 'read',
		description: 'List Translation Votes.',
	},
	'projects.webhooks.create': {
		riskLevel: 'write',
		description: 'Add Webhook (POST /projects/{projectId}/webhooks).',
	},
	'projects.webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Webhook (DELETE /projects/{projectId}/webhooks/{webhookId}).',
	},
	'projects.webhooks.get': {
		riskLevel: 'read',
		description:
			'Get Webhook (GET /projects/{projectId}/webhooks/{webhookId}).',
	},
	'projects.webhooks.list': {
		riskLevel: 'read',
		description: 'List Webhooks (GET /projects/{projectId}/webhooks).',
	},
	'projects.webhooks.update': {
		riskLevel: 'write',
		description:
			'Edit Webhook (PATCH /projects/{projectId}/webhooks/{webhookId}).',
	},
	'projects.webhooksDeliveries.get': {
		riskLevel: 'read',
		description: 'Get Webhook Delivery.',
	},
	'projects.webhooksDeliveries.list': {
		riskLevel: 'read',
		description: 'List Webhook Deliveries.',
	},
	'projects.webhooksDeliveries.listAll': {
		riskLevel: 'read',
		description: 'List All Webhook Deliveries.',
	},
	'projects.webhooksDeliveries.resend': {
		riskLevel: 'destructive',
		description: 'Resend Webhook Delivery.',
	},
	'projects.webhooksTests.create': {
		riskLevel: 'write',
		description:
			'Test Webhook (POST /projects/{projectId}/webhooks/{webhookId}/tests).',
	},
	'storages.create': {
		riskLevel: 'write',
		description: 'Add Storage (POST /storages).',
	},
	'storages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Storage (DELETE /storages/{storageId}).',
	},
	'storages.get': {
		riskLevel: 'read',
		description: 'Get Storage (GET /storages/{storageId}).',
	},
	'storages.list': {
		riskLevel: 'read',
		description: 'List Storages (GET /storages).',
	},
	'strings.list': {
		riskLevel: 'read',
		description: 'Search Strings (GET /strings).',
	},
	'styleGuides.create': {
		riskLevel: 'write',
		description: 'Create Style Guide (POST /style-guides).',
	},
	'styleGuides.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Style Guide (DELETE /style-guides/{styleGuideId}).',
	},
	'styleGuides.get': {
		riskLevel: 'read',
		description: 'Get Style Guide (GET /style-guides/{styleGuideId}).',
	},
	'styleGuides.list': {
		riskLevel: 'read',
		description: 'List Style Guides (GET /style-guides).',
	},
	'styleGuides.update': {
		riskLevel: 'write',
		description: 'Edit Style Guide (PATCH /style-guides/{styleGuideId}).',
	},
	'tms.concordance.create': {
		riskLevel: 'write',
		description: 'Concordance search in TMs.',
	},
	'tms.create': {
		riskLevel: 'write',
		description: 'Create a translation memory.',
	},
	'tms.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete TM (DELETE /tms/{tmId}).',
	},
	'tms.exports.create': {
		riskLevel: 'write',
		description: 'Export TM (POST /tms/{tmId}/exports).',
	},
	'tms.exports.get': {
		riskLevel: 'read',
		description: 'Check TM Export Status.',
	},
	'tms.exportsDownload.get': {
		riskLevel: 'read',
		description: 'Download TM (GET /tms/{tmId}/exports/{exportId}/download).',
	},
	'tms.get': {
		riskLevel: 'read',
		description: 'Get TM (GET /tms/{tmId}).',
	},
	'tms.imports.create': {
		riskLevel: 'write',
		description: 'Import TM (POST /tms/{tmId}/imports).',
	},
	'tms.imports.get': {
		riskLevel: 'read',
		description: 'Check TM Import Status.',
	},
	'tms.list': {
		riskLevel: 'read',
		description: 'List TMs (GET /tms).',
	},
	'tms.segments.create': {
		riskLevel: 'write',
		description: 'Create TM Segment (POST /tms/{tmId}/segments).',
	},
	'tms.segments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete TM Segment (DELETE /tms/{tmId}/segments/{segmentId}).',
	},
	'tms.segments.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Clear TM (DELETE /tms/{tmId}/segments).',
	},
	'tms.segments.get': {
		riskLevel: 'read',
		description: 'Get TM Segment (GET /tms/{tmId}/segments/{segmentId}).',
	},
	'tms.segments.list': {
		riskLevel: 'read',
		description: 'List TM Segments (GET /tms/{tmId}/segments).',
	},
	'tms.segments.update': {
		riskLevel: 'write',
		description: 'Edit TM Segment (PATCH /tms/{tmId}/segments/{segmentId}).',
	},
	'tms.segments.updateMany': {
		riskLevel: 'write',
		description: 'TM Segment Batch Operations.',
	},
	'tms.update': {
		riskLevel: 'write',
		description: 'Edit TM (PATCH /tms/{tmId}).',
	},
	'translations.list': {
		riskLevel: 'read',
		description: 'Search Translations (GET /translations).',
	},
	'user.list': {
		riskLevel: 'read',
		description: 'Get Authenticated User.',
	},
	'user.tasks.list': {
		riskLevel: 'read',
		description: 'List User Tasks (GET /user/tasks).',
	},
	'user.tasks.update': {
		riskLevel: 'write',
		description: 'Edit Task Archived Status.',
	},
	'user.update': {
		riskLevel: 'write',
		description: 'Edit Authenticated User.',
	},
	'users.aiFileTranslations.create': {
		riskLevel: 'write',
		description: 'AI File Translations.',
	},
	'users.aiFileTranslations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel File Translations.',
	},
	'users.aiFileTranslations.get': {
		riskLevel: 'read',
		description: 'Get File Translations Status.',
	},
	'users.aiFileTranslationsDownload.get': {
		riskLevel: 'read',
		description: 'Download Translated File.',
	},
	'users.aiFileTranslationsTranslations.get': {
		riskLevel: 'read',
		description: 'Download Translated File Strings.',
	},
	'users.aiPrompts.create': {
		riskLevel: 'write',
		description: 'Add AI Prompt (POST /users/{userId}/ai/prompts).',
	},
	'users.aiPrompts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete AI Prompt (DELETE /users/{userId}/ai/prompts/{aiPromptId}).',
	},
	'users.aiPrompts.get': {
		riskLevel: 'read',
		description: 'Get AI Prompt (GET /users/{userId}/ai/prompts/{aiPromptId}).',
	},
	'users.aiPrompts.list': {
		riskLevel: 'read',
		description: 'List AI Prompts (GET /users/{userId}/ai/prompts).',
	},
	'users.aiPrompts.update': {
		riskLevel: 'write',
		description:
			'Edit AI Prompt (PATCH /users/{userId}/ai/prompts/{aiPromptId}).',
	},
	'users.aiPromptsClones.create': {
		riskLevel: 'write',
		description:
			'Clone AI Prompt (POST /users/{userId}/ai/prompts/{aiPromptId}/clones).',
	},
	'users.aiPromptsCompletions.create': {
		riskLevel: 'destructive',
		description: 'Generate AI Prompt Completion.',
	},
	'users.aiPromptsCompletions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel AI Prompt Completion.',
	},
	'users.aiPromptsCompletions.get': {
		riskLevel: 'read',
		description: 'Get AI Prompt Completion Status.',
	},
	'users.aiPromptsCompletionsDownload.get': {
		riskLevel: 'read',
		description: 'Download AI Prompt Completion.',
	},
	'users.aiPromptsFineTuningDatasets.create': {
		riskLevel: 'destructive',
		description: 'Generate AI Prompt Fine-Tuning Dataset.',
	},
	'users.aiPromptsFineTuningDatasets.get': {
		riskLevel: 'read',
		description: 'Get AI Prompt Fine-Tuning Dataset Generation Status.',
	},
	'users.aiPromptsFineTuningDatasetsDownload.get': {
		riskLevel: 'read',
		description: 'Download AI Prompt Fine-Tuning Dataset.',
	},
	'users.aiPromptsFineTuningJobs.create': {
		riskLevel: 'destructive',
		description: 'Create AI Prompt Fine-Tuning Job.',
	},
	'users.aiPromptsFineTuningJobs.get': {
		riskLevel: 'read',
		description: 'Get AI Prompt Fine-Tuning Job Status.',
	},
	'users.aiPromptsFineTuningJobs.list': {
		riskLevel: 'read',
		description: 'List AI Prompt Fine-Tuning Jobs.',
	},
	'users.aiPromptsFineTuningJobsEvents.list': {
		riskLevel: 'read',
		description: 'List AI Prompt Fine-Tuning Events.',
	},
	'users.aiProviders.create': {
		riskLevel: 'destructive',
		description: 'Add AI Provider (POST /users/{userId}/ai/providers).',
	},
	'users.aiProviders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete AI Provider (DELETE /users/{userId}/ai/providers/{aiProviderId}).',
	},
	'users.aiProviders.get': {
		riskLevel: 'read',
		description:
			'Get AI Provider (GET /users/{userId}/ai/providers/{aiProviderId}).',
	},
	'users.aiProviders.list': {
		riskLevel: 'read',
		description: 'List AI Providers (GET /users/{userId}/ai/providers).',
	},
	'users.aiProviders.update': {
		riskLevel: 'write',
		description:
			'Edit AI Provider (PATCH /users/{userId}/ai/providers/{aiProviderId}).',
	},
	'users.aiProvidersGateway.create': {
		riskLevel: 'write',
		description:
			'AI Gateway POST (POST /users/{userId}/ai/providers/{aiProviderId}/gateway/{path}).',
	},
	'users.aiProvidersGateway.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'AI Gateway DELETE (DELETE /users/{userId}/ai/providers/{aiProviderId}/gateway/{path}).',
	},
	'users.aiProvidersGateway.get': {
		riskLevel: 'read',
		description:
			'AI Gateway GET (GET /users/{userId}/ai/providers/{aiProviderId}/gateway/{path}).',
	},
	'users.aiProvidersGateway.replace': {
		riskLevel: 'write',
		description:
			'AI Gateway PUT (PUT /users/{userId}/ai/providers/{aiProviderId}/gateway/{path}).',
	},
	'users.aiProvidersGateway.update': {
		riskLevel: 'write',
		description:
			'AI Gateway PATCH (PATCH /users/{userId}/ai/providers/{aiProviderId}/gateway/{path}).',
	},
	'users.aiProvidersModels.list': {
		riskLevel: 'read',
		description: 'List AI Provider Models.',
	},
	'users.aiProvidersModels.listByProvider': {
		riskLevel: 'read',
		description: 'List AI Provider Models.',
	},
	'users.aiProvidersSupportedModels.list': {
		riskLevel: 'read',
		description: 'List Supported AI Provider Models.',
	},
	'users.aiReports.create': {
		riskLevel: 'write',
		description: 'Generate AI Report (POST /users/{userId}/ai/reports).',
	},
	'users.aiReports.get': {
		riskLevel: 'read',
		description: 'Check AI Report Generation Status.',
	},
	'users.aiReportsDownload.get': {
		riskLevel: 'read',
		description:
			'Download AI Report (GET /users/{userId}/ai/reports/{aiReportId}/download).',
	},
	'users.aiRequestLogs.list': {
		riskLevel: 'read',
		description: 'List AI Request Logs.',
	},
	'users.aiRequestLogsExports.create': {
		riskLevel: 'write',
		description: 'Export AI Request Logs.',
	},
	'users.aiRequestLogsExports.get': {
		riskLevel: 'read',
		description: 'Check AI Request Logs Export Status.',
	},
	'users.aiRequestLogsExportsDownload.get': {
		riskLevel: 'read',
		description: 'Download AI Request Logs Export.',
	},
	'users.aiSettings.get': {
		riskLevel: 'read',
		description: 'Get AI Settings (GET /users/{userId}/ai/settings).',
	},
	'users.aiSettings.update': {
		riskLevel: 'write',
		description: 'Edit AI Settings (PATCH /users/{userId}/ai/settings).',
	},
	'users.aiSettingsSnippets.create': {
		riskLevel: 'write',
		description: 'Add AI Snippet (POST /users/{userId}/ai/settings/snippets).',
	},
	'users.aiSettingsSnippets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete AI Snippet (DELETE /users/{userId}/ai/settings/snippets/{aiSnippetId}).',
	},
	'users.aiSettingsSnippets.get': {
		riskLevel: 'read',
		description:
			'Get AI Snippet (GET /users/{userId}/ai/settings/snippets/{aiSnippetId}).',
	},
	'users.aiSettingsSnippets.list': {
		riskLevel: 'read',
		description: 'List AI Snippets (GET /users/{userId}/ai/settings/snippets).',
	},
	'users.aiSettingsSnippets.update': {
		riskLevel: 'write',
		description:
			'Edit AI Snippet (PATCH /users/{userId}/ai/settings/snippets/{aiSnippetId}).',
	},
	'users.aiTranslate.create': {
		riskLevel: 'write',
		description: 'AI Translate Strings.',
	},
	'users.aiUsageMembers.get': {
		riskLevel: 'read',
		description:
			'Get AI Usage Member (GET /users/{userId}/ai/usage/members/{memberId}).',
	},
	'users.aiUsageMembers.list': {
		riskLevel: 'read',
		description: 'List AI Usage Members.',
	},
	'users.reportsArchives.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Report Archive.',
	},
	'users.reportsArchives.get': {
		riskLevel: 'read',
		description:
			'Get Report Archive (GET /users/{userId}/reports/archives/{archiveId}).',
	},
	'users.reportsArchives.list': {
		riskLevel: 'read',
		description: 'List Report Archives.',
	},
	'users.reportsArchivesExports.create': {
		riskLevel: 'write',
		description: 'Export Report Archive.',
	},
	'users.reportsArchivesExports.get': {
		riskLevel: 'read',
		description: 'Check Report Archive Export Status.',
	},
	'users.reportsArchivesExportsDownload.get': {
		riskLevel: 'read',
		description: 'Download Report Archive.',
	},
	'users.reportsSettingsTemplates.create': {
		riskLevel: 'write',
		description: 'Add User Report Settings Template.',
	},
	'users.reportsSettingsTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete User Report Settings Template.',
	},
	'users.reportsSettingsTemplates.get': {
		riskLevel: 'read',
		description: 'Get User Report Settings Template.',
	},
	'users.reportsSettingsTemplates.list': {
		riskLevel: 'read',
		description: 'List User Report Settings Templates.',
	},
	'users.reportsSettingsTemplates.update': {
		riskLevel: 'write',
		description: 'Edit User Report Settings Template.',
	},
	'users.securityLogs.get': {
		riskLevel: 'read',
		description: 'Get User Security Log.',
	},
	'users.securityLogs.list': {
		riskLevel: 'read',
		description: 'List User Security Logs.',
	},
	'users.tasks.list': {
		riskLevel: 'read',
		description: 'List Tasks (GET /users/{userId}/tasks).',
	},
	'webhooks.create': {
		riskLevel: 'write',
		description: 'Add Webhook (POST /webhooks).',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Webhook (DELETE /webhooks/{organizationWebhookId}).',
	},
	'webhooks.deliveries.get': {
		riskLevel: 'read',
		description: 'Get Organization Webhook Delivery.',
	},
	'webhooks.deliveries.list': {
		riskLevel: 'read',
		description: 'List Organization Webhook Deliveries.',
	},
	'webhooks.deliveries.listAll': {
		riskLevel: 'read',
		description: 'List All Organization Webhook Deliveries.',
	},
	'webhooks.deliveries.resend': {
		riskLevel: 'destructive',
		description: 'Resend Organization Webhook Delivery.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get Webhook (GET /webhooks/{organizationWebhookId}).',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List Webhooks (GET /webhooks).',
	},
	'webhooks.tests.create': {
		riskLevel: 'write',
		description: 'Test Organization Webhook.',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description: 'Edit Webhook (PATCH /webhooks/{organizationWebhookId}).',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof crowdinEndpointsNested>;
