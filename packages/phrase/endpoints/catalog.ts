// Generated with endpoints/operation-types.ts from Phrase Strings's OpenAPI spec:
// one entry per operation in phrase-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { phraseSchemaEntry } from './openapi-schema';
import { createPhraseOperation as op } from './operations';

export const phraseEndpointsNested = {
	accounts: {
		get: op('accounts.get'),
		list: op('accounts.list'),
		locales: {
			list: op('accounts.locales.list'),
		},
		search: op('accounts.search'),
	},
	automationEvents: {
		list: op('automationEvents.list'),
	},
	automations: {
		activate: op('automations.activate'),
		create: op('automations.create'),
		deactivate: op('automations.deactivate'),
		delete: op('automations.delete'),
		get: op('automations.get'),
		list: op('automations.list'),
		listEvents: op('automations.listEvents'),
		trigger: op('automations.trigger'),
		update: op('automations.update'),
	},
	blockedKeys: {
		create: op('blockedKeys.create'),
		delete: op('blockedKeys.delete'),
		get: op('blockedKeys.get'),
		list: op('blockedKeys.list'),
		update: op('blockedKeys.update'),
	},
	branches: {
		create: op('branches.create'),
		createComparison: op('branches.createComparison'),
		delete: op('branches.delete'),
		get: op('branches.get'),
		getComparison: op('branches.getComparison'),
		list: op('branches.list'),
		merge: op('branches.merge'),
		sync: op('branches.sync'),
		update: op('branches.update'),
	},
	checkIssues: {
		dismiss: op('checkIssues.dismiss'),
		list: op('checkIssues.list'),
	},
	commentReactions: {
		create: op('commentReactions.create'),
		delete: op('commentReactions.delete'),
		get: op('commentReactions.get'),
		list: op('commentReactions.list'),
	},
	commentReplies: {
		create: op('commentReplies.create'),
		delete: op('commentReplies.delete'),
		get: op('commentReplies.get'),
		list: op('commentReplies.list'),
		markRead: op('commentReplies.markRead'),
		markUnread: op('commentReplies.markUnread'),
	},
	comments: {
		checkRead: op('comments.checkRead'),
		create: op('comments.create'),
		delete: op('comments.delete'),
		get: op('comments.get'),
		list: op('comments.list'),
		markRead: op('comments.markRead'),
		markUnread: op('comments.markUnread'),
		update: op('comments.update'),
	},
	customMetadataProperties: {
		create: op('customMetadataProperties.create'),
		delete: op('customMetadataProperties.delete'),
		get: op('customMetadataProperties.get'),
		list: op('customMetadataProperties.list'),
		update: op('customMetadataProperties.update'),
	},
	distributions: {
		create: op('distributions.create'),
		delete: op('distributions.delete'),
		get: op('distributions.get'),
		list: op('distributions.list'),
		update: op('distributions.update'),
	},
	documents: {
		delete: op('documents.delete'),
		list: op('documents.list'),
	},
	figmaAttachments: {
		attachToKey: op('figmaAttachments.attachToKey'),
		create: op('figmaAttachments.create'),
		delete: op('figmaAttachments.delete'),
		detachFromKey: op('figmaAttachments.detachFromKey'),
		get: op('figmaAttachments.get'),
		list: op('figmaAttachments.list'),
		update: op('figmaAttachments.update'),
	},
	formats: {
		list: op('formats.list'),
	},
	glossaries: {
		create: op('glossaries.create'),
		delete: op('glossaries.delete'),
		get: op('glossaries.get'),
		list: op('glossaries.list'),
		update: op('glossaries.update'),
	},
	glossaryTermTranslations: {
		create: op('glossaryTermTranslations.create'),
		delete: op('glossaryTermTranslations.delete'),
		update: op('glossaryTermTranslations.update'),
	},
	glossaryTerms: {
		create: op('glossaryTerms.create'),
		delete: op('glossaryTerms.delete'),
		get: op('glossaryTerms.get'),
		list: op('glossaryTerms.list'),
		update: op('glossaryTerms.update'),
	},
	icu: {
		buildSkeletons: op('icu.buildSkeletons'),
	},
	invitations: {
		create: op('invitations.create'),
		delete: op('invitations.delete'),
		get: op('invitations.get'),
		list: op('invitations.list'),
		resend: op('invitations.resend'),
		update: op('invitations.update'),
		updateProjectSettings: op('invitations.updateProjectSettings'),
	},
	jobAnnotations: {
		delete: op('jobAnnotations.delete'),
		list: op('jobAnnotations.list'),
		update: op('jobAnnotations.update'),
	},
	jobComments: {
		create: op('jobComments.create'),
		delete: op('jobComments.delete'),
		get: op('jobComments.get'),
		list: op('jobComments.list'),
		update: op('jobComments.update'),
	},
	jobLocaleAnnotations: {
		delete: op('jobLocaleAnnotations.delete'),
		list: op('jobLocaleAnnotations.list'),
		update: op('jobLocaleAnnotations.update'),
	},
	jobLocales: {
		complete: op('jobLocales.complete'),
		completeReview: op('jobLocales.completeReview'),
		create: op('jobLocales.create'),
		delete: op('jobLocales.delete'),
		get: op('jobLocales.get'),
		list: op('jobLocales.list'),
		reopen: op('jobLocales.reopen'),
		update: op('jobLocales.update'),
	},
	jobTemplateLocales: {
		create: op('jobTemplateLocales.create'),
		delete: op('jobTemplateLocales.delete'),
		get: op('jobTemplateLocales.get'),
		list: op('jobTemplateLocales.list'),
		update: op('jobTemplateLocales.update'),
	},
	jobTemplates: {
		create: op('jobTemplates.create'),
		delete: op('jobTemplates.delete'),
		get: op('jobTemplates.get'),
		list: op('jobTemplates.list'),
		update: op('jobTemplates.update'),
	},
	jobs: {
		complete: op('jobs.complete'),
		create: op('jobs.create'),
		delete: op('jobs.delete'),
		get: op('jobs.get'),
		keys: {
			add: op('jobs.keys.add'),
			remove: op('jobs.keys.remove'),
		},
		list: op('jobs.list'),
		listForAccount: op('jobs.listForAccount'),
		lock: op('jobs.lock'),
		reopen: op('jobs.reopen'),
		start: op('jobs.start'),
		unlock: op('jobs.unlock'),
		update: op('jobs.update'),
	},
	keyFormatAnnotations: {
		list: op('keyFormatAnnotations.list'),
	},
	keyLinks: {
		create: op('keyLinks.create'),
		delete: op('keyLinks.delete'),
		deleteMany: op('keyLinks.deleteMany'),
		list: op('keyLinks.list'),
	},
	keys: {
		create: op('keys.create'),
		delete: op('keys.delete'),
		deleteMany: op('keys.deleteMany'),
		exclude: op('keys.exclude'),
		get: op('keys.get'),
		include: op('keys.include'),
		list: op('keys.list'),
		search: op('keys.search'),
		tag: op('keys.tag'),
		untag: op('keys.untag'),
		update: op('keys.update'),
	},
	languages: {
		list: op('languages.list'),
	},
	localeDownloads: {
		create: op('localeDownloads.create'),
		get: op('localeDownloads.get'),
	},
	locales: {
		create: op('locales.create'),
		delete: op('locales.delete'),
		download: op('locales.download'),
		get: op('locales.get'),
		list: op('locales.list'),
		update: op('locales.update'),
	},
	machineTranslationMappings: {
		create: op('machineTranslationMappings.create'),
		delete: op('machineTranslationMappings.delete'),
	},
	machineTranslationSettings: {
		get: op('machineTranslationSettings.get'),
		update: op('machineTranslationSettings.update'),
	},
	members: {
		delete: op('members.delete'),
		get: op('members.get'),
		list: op('members.list'),
		listForProject: op('members.listForProject'),
		update: op('members.update'),
		updateProjectSettings: op('members.updateProjectSettings'),
	},
	notificationGroups: {
		list: op('notificationGroups.list'),
		markAllRead: op('notificationGroups.markAllRead'),
		markRead: op('notificationGroups.markRead'),
	},
	notifications: {
		get: op('notifications.get'),
		list: op('notifications.list'),
		markAllRead: op('notifications.markAllRead'),
	},
	orders: {
		confirm: op('orders.confirm'),
		create: op('orders.create'),
		delete: op('orders.delete'),
		get: op('orders.get'),
		list: op('orders.list'),
	},
	organizationJobTemplateLocales: {
		create: op('organizationJobTemplateLocales.create'),
		delete: op('organizationJobTemplateLocales.delete'),
		get: op('organizationJobTemplateLocales.get'),
		list: op('organizationJobTemplateLocales.list'),
		update: op('organizationJobTemplateLocales.update'),
	},
	organizationJobTemplates: {
		create: op('organizationJobTemplates.create'),
		delete: op('organizationJobTemplates.delete'),
		get: op('organizationJobTemplates.get'),
		list: op('organizationJobTemplates.list'),
		update: op('organizationJobTemplates.update'),
	},
	preTranslations: {
		create: op('preTranslations.create'),
		get: op('preTranslations.get'),
		list: op('preTranslations.list'),
	},
	projectNotes: {
		delete: op('projectNotes.delete'),
		get: op('projectNotes.get'),
		update: op('projectNotes.update'),
	},
	projects: {
		create: op('projects.create'),
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
	releaseTriggers: {
		create: op('releaseTriggers.create'),
		delete: op('releaseTriggers.delete'),
		get: op('releaseTriggers.get'),
		list: op('releaseTriggers.list'),
		update: op('releaseTriggers.update'),
	},
	releases: {
		create: op('releases.create'),
		delete: op('releases.delete'),
		get: op('releases.get'),
		list: op('releases.list'),
		publish: op('releases.publish'),
		update: op('releases.update'),
	},
	repoSyncEvents: {
		get: op('repoSyncEvents.get'),
		list: op('repoSyncEvents.list'),
	},
	repoSyncs: {
		activate: op('repoSyncs.activate'),
		create: op('repoSyncs.create'),
		deactivate: op('repoSyncs.deactivate'),
		export: op('repoSyncs.export'),
		get: op('repoSyncs.get'),
		import: op('repoSyncs.import'),
		list: op('repoSyncs.list'),
		update: op('repoSyncs.update'),
	},
	reports: {
		get: op('reports.get'),
		locales: {
			list: op('reports.locales.list'),
		},
	},
	screenshotMarkers: {
		create: op('screenshotMarkers.create'),
		delete: op('screenshotMarkers.delete'),
		get: op('screenshotMarkers.get'),
		list: op('screenshotMarkers.list'),
		update: op('screenshotMarkers.update'),
	},
	screenshots: {
		create: op('screenshots.create'),
		delete: op('screenshots.delete'),
		get: op('screenshots.get'),
		list: op('screenshots.list'),
		update: op('screenshots.update'),
	},
	spaces: {
		create: op('spaces.create'),
		delete: op('spaces.delete'),
		get: op('spaces.get'),
		list: op('spaces.list'),
		projects: {
			add: op('spaces.projects.add'),
			list: op('spaces.projects.list'),
			remove: op('spaces.projects.remove'),
		},
		update: op('spaces.update'),
	},
	styleguides: {
		create: op('styleguides.create'),
		delete: op('styleguides.delete'),
		get: op('styleguides.get'),
		list: op('styleguides.list'),
		update: op('styleguides.update'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
		projects: {
			add: op('teams.projects.add'),
			remove: op('teams.projects.remove'),
		},
		spaces: {
			add: op('teams.spaces.add'),
			remove: op('teams.spaces.remove'),
		},
		update: op('teams.update'),
		users: {
			add: op('teams.users.add'),
			remove: op('teams.users.remove'),
		},
	},
	translationVersions: {
		get: op('translationVersions.get'),
		list: op('translationVersions.list'),
	},
	translations: {
		create: op('translations.create'),
		exclude: op('translations.exclude'),
		excludeMany: op('translations.excludeMany'),
		get: op('translations.get'),
		getQualityScores: op('translations.getQualityScores'),
		include: op('translations.include'),
		includeMany: op('translations.includeMany'),
		list: op('translations.list'),
		listForKey: op('translations.listForKey'),
		listForLocale: op('translations.listForLocale'),
		review: op('translations.review'),
		reviewMany: op('translations.reviewMany'),
		search: op('translations.search'),
		unreview: op('translations.unreview'),
		unreviewMany: op('translations.unreviewMany'),
		unverify: op('translations.unverify'),
		unverifyMany: op('translations.unverifyMany'),
		update: op('translations.update'),
		verify: op('translations.verify'),
		verifyMany: op('translations.verifyMany'),
	},
	uploadBatches: {
		create: op('uploadBatches.create'),
	},
	uploads: {
		create: op('uploads.create'),
		get: op('uploads.get'),
		list: op('uploads.list'),
	},
	user: {
		get: op('user.get'),
	},
	variables: {
		create: op('variables.create'),
		delete: op('variables.delete'),
		get: op('variables.get'),
		list: op('variables.list'),
		update: op('variables.update'),
	},
	webhookDeliveries: {
		get: op('webhookDeliveries.get'),
		list: op('webhookDeliveries.list'),
		redeliver: op('webhookDeliveries.redeliver'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		test: op('webhooks.test'),
		update: op('webhooks.update'),
	},
} as const;

export const phraseEndpointSchemas = {
	'accounts.get': phraseSchemaEntry('accounts.get'),
	'accounts.list': phraseSchemaEntry('accounts.list'),
	'accounts.locales.list': phraseSchemaEntry('accounts.locales.list'),
	'accounts.search': phraseSchemaEntry('accounts.search'),
	'automationEvents.list': phraseSchemaEntry('automationEvents.list'),
	'automations.activate': phraseSchemaEntry('automations.activate'),
	'automations.create': phraseSchemaEntry('automations.create'),
	'automations.deactivate': phraseSchemaEntry('automations.deactivate'),
	'automations.delete': phraseSchemaEntry('automations.delete'),
	'automations.get': phraseSchemaEntry('automations.get'),
	'automations.list': phraseSchemaEntry('automations.list'),
	'automations.listEvents': phraseSchemaEntry('automations.listEvents'),
	'automations.trigger': phraseSchemaEntry('automations.trigger'),
	'automations.update': phraseSchemaEntry('automations.update'),
	'blockedKeys.create': phraseSchemaEntry('blockedKeys.create'),
	'blockedKeys.delete': phraseSchemaEntry('blockedKeys.delete'),
	'blockedKeys.get': phraseSchemaEntry('blockedKeys.get'),
	'blockedKeys.list': phraseSchemaEntry('blockedKeys.list'),
	'blockedKeys.update': phraseSchemaEntry('blockedKeys.update'),
	'branches.create': phraseSchemaEntry('branches.create'),
	'branches.createComparison': phraseSchemaEntry('branches.createComparison'),
	'branches.delete': phraseSchemaEntry('branches.delete'),
	'branches.get': phraseSchemaEntry('branches.get'),
	'branches.getComparison': phraseSchemaEntry('branches.getComparison'),
	'branches.list': phraseSchemaEntry('branches.list'),
	'branches.merge': phraseSchemaEntry('branches.merge'),
	'branches.sync': phraseSchemaEntry('branches.sync'),
	'branches.update': phraseSchemaEntry('branches.update'),
	'checkIssues.dismiss': phraseSchemaEntry('checkIssues.dismiss'),
	'checkIssues.list': phraseSchemaEntry('checkIssues.list'),
	'commentReactions.create': phraseSchemaEntry('commentReactions.create'),
	'commentReactions.delete': phraseSchemaEntry('commentReactions.delete'),
	'commentReactions.get': phraseSchemaEntry('commentReactions.get'),
	'commentReactions.list': phraseSchemaEntry('commentReactions.list'),
	'commentReplies.create': phraseSchemaEntry('commentReplies.create'),
	'commentReplies.delete': phraseSchemaEntry('commentReplies.delete'),
	'commentReplies.get': phraseSchemaEntry('commentReplies.get'),
	'commentReplies.list': phraseSchemaEntry('commentReplies.list'),
	'commentReplies.markRead': phraseSchemaEntry('commentReplies.markRead'),
	'commentReplies.markUnread': phraseSchemaEntry('commentReplies.markUnread'),
	'comments.checkRead': phraseSchemaEntry('comments.checkRead'),
	'comments.create': phraseSchemaEntry('comments.create'),
	'comments.delete': phraseSchemaEntry('comments.delete'),
	'comments.get': phraseSchemaEntry('comments.get'),
	'comments.list': phraseSchemaEntry('comments.list'),
	'comments.markRead': phraseSchemaEntry('comments.markRead'),
	'comments.markUnread': phraseSchemaEntry('comments.markUnread'),
	'comments.update': phraseSchemaEntry('comments.update'),
	'customMetadataProperties.create': phraseSchemaEntry(
		'customMetadataProperties.create',
	),
	'customMetadataProperties.delete': phraseSchemaEntry(
		'customMetadataProperties.delete',
	),
	'customMetadataProperties.get': phraseSchemaEntry(
		'customMetadataProperties.get',
	),
	'customMetadataProperties.list': phraseSchemaEntry(
		'customMetadataProperties.list',
	),
	'customMetadataProperties.update': phraseSchemaEntry(
		'customMetadataProperties.update',
	),
	'distributions.create': phraseSchemaEntry('distributions.create'),
	'distributions.delete': phraseSchemaEntry('distributions.delete'),
	'distributions.get': phraseSchemaEntry('distributions.get'),
	'distributions.list': phraseSchemaEntry('distributions.list'),
	'distributions.update': phraseSchemaEntry('distributions.update'),
	'documents.delete': phraseSchemaEntry('documents.delete'),
	'documents.list': phraseSchemaEntry('documents.list'),
	'figmaAttachments.attachToKey': phraseSchemaEntry(
		'figmaAttachments.attachToKey',
	),
	'figmaAttachments.create': phraseSchemaEntry('figmaAttachments.create'),
	'figmaAttachments.delete': phraseSchemaEntry('figmaAttachments.delete'),
	'figmaAttachments.detachFromKey': phraseSchemaEntry(
		'figmaAttachments.detachFromKey',
	),
	'figmaAttachments.get': phraseSchemaEntry('figmaAttachments.get'),
	'figmaAttachments.list': phraseSchemaEntry('figmaAttachments.list'),
	'figmaAttachments.update': phraseSchemaEntry('figmaAttachments.update'),
	'formats.list': phraseSchemaEntry('formats.list'),
	'glossaries.create': phraseSchemaEntry('glossaries.create'),
	'glossaries.delete': phraseSchemaEntry('glossaries.delete'),
	'glossaries.get': phraseSchemaEntry('glossaries.get'),
	'glossaries.list': phraseSchemaEntry('glossaries.list'),
	'glossaries.update': phraseSchemaEntry('glossaries.update'),
	'glossaryTermTranslations.create': phraseSchemaEntry(
		'glossaryTermTranslations.create',
	),
	'glossaryTermTranslations.delete': phraseSchemaEntry(
		'glossaryTermTranslations.delete',
	),
	'glossaryTermTranslations.update': phraseSchemaEntry(
		'glossaryTermTranslations.update',
	),
	'glossaryTerms.create': phraseSchemaEntry('glossaryTerms.create'),
	'glossaryTerms.delete': phraseSchemaEntry('glossaryTerms.delete'),
	'glossaryTerms.get': phraseSchemaEntry('glossaryTerms.get'),
	'glossaryTerms.list': phraseSchemaEntry('glossaryTerms.list'),
	'glossaryTerms.update': phraseSchemaEntry('glossaryTerms.update'),
	'icu.buildSkeletons': phraseSchemaEntry('icu.buildSkeletons'),
	'invitations.create': phraseSchemaEntry('invitations.create'),
	'invitations.delete': phraseSchemaEntry('invitations.delete'),
	'invitations.get': phraseSchemaEntry('invitations.get'),
	'invitations.list': phraseSchemaEntry('invitations.list'),
	'invitations.resend': phraseSchemaEntry('invitations.resend'),
	'invitations.update': phraseSchemaEntry('invitations.update'),
	'invitations.updateProjectSettings': phraseSchemaEntry(
		'invitations.updateProjectSettings',
	),
	'jobAnnotations.delete': phraseSchemaEntry('jobAnnotations.delete'),
	'jobAnnotations.list': phraseSchemaEntry('jobAnnotations.list'),
	'jobAnnotations.update': phraseSchemaEntry('jobAnnotations.update'),
	'jobComments.create': phraseSchemaEntry('jobComments.create'),
	'jobComments.delete': phraseSchemaEntry('jobComments.delete'),
	'jobComments.get': phraseSchemaEntry('jobComments.get'),
	'jobComments.list': phraseSchemaEntry('jobComments.list'),
	'jobComments.update': phraseSchemaEntry('jobComments.update'),
	'jobLocaleAnnotations.delete': phraseSchemaEntry(
		'jobLocaleAnnotations.delete',
	),
	'jobLocaleAnnotations.list': phraseSchemaEntry('jobLocaleAnnotations.list'),
	'jobLocaleAnnotations.update': phraseSchemaEntry(
		'jobLocaleAnnotations.update',
	),
	'jobLocales.complete': phraseSchemaEntry('jobLocales.complete'),
	'jobLocales.completeReview': phraseSchemaEntry('jobLocales.completeReview'),
	'jobLocales.create': phraseSchemaEntry('jobLocales.create'),
	'jobLocales.delete': phraseSchemaEntry('jobLocales.delete'),
	'jobLocales.get': phraseSchemaEntry('jobLocales.get'),
	'jobLocales.list': phraseSchemaEntry('jobLocales.list'),
	'jobLocales.reopen': phraseSchemaEntry('jobLocales.reopen'),
	'jobLocales.update': phraseSchemaEntry('jobLocales.update'),
	'jobTemplateLocales.create': phraseSchemaEntry('jobTemplateLocales.create'),
	'jobTemplateLocales.delete': phraseSchemaEntry('jobTemplateLocales.delete'),
	'jobTemplateLocales.get': phraseSchemaEntry('jobTemplateLocales.get'),
	'jobTemplateLocales.list': phraseSchemaEntry('jobTemplateLocales.list'),
	'jobTemplateLocales.update': phraseSchemaEntry('jobTemplateLocales.update'),
	'jobTemplates.create': phraseSchemaEntry('jobTemplates.create'),
	'jobTemplates.delete': phraseSchemaEntry('jobTemplates.delete'),
	'jobTemplates.get': phraseSchemaEntry('jobTemplates.get'),
	'jobTemplates.list': phraseSchemaEntry('jobTemplates.list'),
	'jobTemplates.update': phraseSchemaEntry('jobTemplates.update'),
	'jobs.complete': phraseSchemaEntry('jobs.complete'),
	'jobs.create': phraseSchemaEntry('jobs.create'),
	'jobs.delete': phraseSchemaEntry('jobs.delete'),
	'jobs.get': phraseSchemaEntry('jobs.get'),
	'jobs.keys.add': phraseSchemaEntry('jobs.keys.add'),
	'jobs.keys.remove': phraseSchemaEntry('jobs.keys.remove'),
	'jobs.list': phraseSchemaEntry('jobs.list'),
	'jobs.listForAccount': phraseSchemaEntry('jobs.listForAccount'),
	'jobs.lock': phraseSchemaEntry('jobs.lock'),
	'jobs.reopen': phraseSchemaEntry('jobs.reopen'),
	'jobs.start': phraseSchemaEntry('jobs.start'),
	'jobs.unlock': phraseSchemaEntry('jobs.unlock'),
	'jobs.update': phraseSchemaEntry('jobs.update'),
	'keyFormatAnnotations.list': phraseSchemaEntry('keyFormatAnnotations.list'),
	'keyLinks.create': phraseSchemaEntry('keyLinks.create'),
	'keyLinks.delete': phraseSchemaEntry('keyLinks.delete'),
	'keyLinks.deleteMany': phraseSchemaEntry('keyLinks.deleteMany'),
	'keyLinks.list': phraseSchemaEntry('keyLinks.list'),
	'keys.create': phraseSchemaEntry('keys.create'),
	'keys.delete': phraseSchemaEntry('keys.delete'),
	'keys.deleteMany': phraseSchemaEntry('keys.deleteMany'),
	'keys.exclude': phraseSchemaEntry('keys.exclude'),
	'keys.get': phraseSchemaEntry('keys.get'),
	'keys.include': phraseSchemaEntry('keys.include'),
	'keys.list': phraseSchemaEntry('keys.list'),
	'keys.search': phraseSchemaEntry('keys.search'),
	'keys.tag': phraseSchemaEntry('keys.tag'),
	'keys.untag': phraseSchemaEntry('keys.untag'),
	'keys.update': phraseSchemaEntry('keys.update'),
	'languages.list': phraseSchemaEntry('languages.list'),
	'localeDownloads.create': phraseSchemaEntry('localeDownloads.create'),
	'localeDownloads.get': phraseSchemaEntry('localeDownloads.get'),
	'locales.create': phraseSchemaEntry('locales.create'),
	'locales.delete': phraseSchemaEntry('locales.delete'),
	'locales.download': phraseSchemaEntry('locales.download'),
	'locales.get': phraseSchemaEntry('locales.get'),
	'locales.list': phraseSchemaEntry('locales.list'),
	'locales.update': phraseSchemaEntry('locales.update'),
	'machineTranslationMappings.create': phraseSchemaEntry(
		'machineTranslationMappings.create',
	),
	'machineTranslationMappings.delete': phraseSchemaEntry(
		'machineTranslationMappings.delete',
	),
	'machineTranslationSettings.get': phraseSchemaEntry(
		'machineTranslationSettings.get',
	),
	'machineTranslationSettings.update': phraseSchemaEntry(
		'machineTranslationSettings.update',
	),
	'members.delete': phraseSchemaEntry('members.delete'),
	'members.get': phraseSchemaEntry('members.get'),
	'members.list': phraseSchemaEntry('members.list'),
	'members.listForProject': phraseSchemaEntry('members.listForProject'),
	'members.update': phraseSchemaEntry('members.update'),
	'members.updateProjectSettings': phraseSchemaEntry(
		'members.updateProjectSettings',
	),
	'notificationGroups.list': phraseSchemaEntry('notificationGroups.list'),
	'notificationGroups.markAllRead': phraseSchemaEntry(
		'notificationGroups.markAllRead',
	),
	'notificationGroups.markRead': phraseSchemaEntry(
		'notificationGroups.markRead',
	),
	'notifications.get': phraseSchemaEntry('notifications.get'),
	'notifications.list': phraseSchemaEntry('notifications.list'),
	'notifications.markAllRead': phraseSchemaEntry('notifications.markAllRead'),
	'orders.confirm': phraseSchemaEntry('orders.confirm'),
	'orders.create': phraseSchemaEntry('orders.create'),
	'orders.delete': phraseSchemaEntry('orders.delete'),
	'orders.get': phraseSchemaEntry('orders.get'),
	'orders.list': phraseSchemaEntry('orders.list'),
	'organizationJobTemplateLocales.create': phraseSchemaEntry(
		'organizationJobTemplateLocales.create',
	),
	'organizationJobTemplateLocales.delete': phraseSchemaEntry(
		'organizationJobTemplateLocales.delete',
	),
	'organizationJobTemplateLocales.get': phraseSchemaEntry(
		'organizationJobTemplateLocales.get',
	),
	'organizationJobTemplateLocales.list': phraseSchemaEntry(
		'organizationJobTemplateLocales.list',
	),
	'organizationJobTemplateLocales.update': phraseSchemaEntry(
		'organizationJobTemplateLocales.update',
	),
	'organizationJobTemplates.create': phraseSchemaEntry(
		'organizationJobTemplates.create',
	),
	'organizationJobTemplates.delete': phraseSchemaEntry(
		'organizationJobTemplates.delete',
	),
	'organizationJobTemplates.get': phraseSchemaEntry(
		'organizationJobTemplates.get',
	),
	'organizationJobTemplates.list': phraseSchemaEntry(
		'organizationJobTemplates.list',
	),
	'organizationJobTemplates.update': phraseSchemaEntry(
		'organizationJobTemplates.update',
	),
	'preTranslations.create': phraseSchemaEntry('preTranslations.create'),
	'preTranslations.get': phraseSchemaEntry('preTranslations.get'),
	'preTranslations.list': phraseSchemaEntry('preTranslations.list'),
	'projectNotes.delete': phraseSchemaEntry('projectNotes.delete'),
	'projectNotes.get': phraseSchemaEntry('projectNotes.get'),
	'projectNotes.update': phraseSchemaEntry('projectNotes.update'),
	'projects.create': phraseSchemaEntry('projects.create'),
	'projects.delete': phraseSchemaEntry('projects.delete'),
	'projects.get': phraseSchemaEntry('projects.get'),
	'projects.list': phraseSchemaEntry('projects.list'),
	'projects.update': phraseSchemaEntry('projects.update'),
	'releaseTriggers.create': phraseSchemaEntry('releaseTriggers.create'),
	'releaseTriggers.delete': phraseSchemaEntry('releaseTriggers.delete'),
	'releaseTriggers.get': phraseSchemaEntry('releaseTriggers.get'),
	'releaseTriggers.list': phraseSchemaEntry('releaseTriggers.list'),
	'releaseTriggers.update': phraseSchemaEntry('releaseTriggers.update'),
	'releases.create': phraseSchemaEntry('releases.create'),
	'releases.delete': phraseSchemaEntry('releases.delete'),
	'releases.get': phraseSchemaEntry('releases.get'),
	'releases.list': phraseSchemaEntry('releases.list'),
	'releases.publish': phraseSchemaEntry('releases.publish'),
	'releases.update': phraseSchemaEntry('releases.update'),
	'repoSyncEvents.get': phraseSchemaEntry('repoSyncEvents.get'),
	'repoSyncEvents.list': phraseSchemaEntry('repoSyncEvents.list'),
	'repoSyncs.activate': phraseSchemaEntry('repoSyncs.activate'),
	'repoSyncs.create': phraseSchemaEntry('repoSyncs.create'),
	'repoSyncs.deactivate': phraseSchemaEntry('repoSyncs.deactivate'),
	'repoSyncs.export': phraseSchemaEntry('repoSyncs.export'),
	'repoSyncs.get': phraseSchemaEntry('repoSyncs.get'),
	'repoSyncs.import': phraseSchemaEntry('repoSyncs.import'),
	'repoSyncs.list': phraseSchemaEntry('repoSyncs.list'),
	'repoSyncs.update': phraseSchemaEntry('repoSyncs.update'),
	'reports.get': phraseSchemaEntry('reports.get'),
	'reports.locales.list': phraseSchemaEntry('reports.locales.list'),
	'screenshotMarkers.create': phraseSchemaEntry('screenshotMarkers.create'),
	'screenshotMarkers.delete': phraseSchemaEntry('screenshotMarkers.delete'),
	'screenshotMarkers.get': phraseSchemaEntry('screenshotMarkers.get'),
	'screenshotMarkers.list': phraseSchemaEntry('screenshotMarkers.list'),
	'screenshotMarkers.update': phraseSchemaEntry('screenshotMarkers.update'),
	'screenshots.create': phraseSchemaEntry('screenshots.create'),
	'screenshots.delete': phraseSchemaEntry('screenshots.delete'),
	'screenshots.get': phraseSchemaEntry('screenshots.get'),
	'screenshots.list': phraseSchemaEntry('screenshots.list'),
	'screenshots.update': phraseSchemaEntry('screenshots.update'),
	'spaces.create': phraseSchemaEntry('spaces.create'),
	'spaces.delete': phraseSchemaEntry('spaces.delete'),
	'spaces.get': phraseSchemaEntry('spaces.get'),
	'spaces.list': phraseSchemaEntry('spaces.list'),
	'spaces.projects.add': phraseSchemaEntry('spaces.projects.add'),
	'spaces.projects.list': phraseSchemaEntry('spaces.projects.list'),
	'spaces.projects.remove': phraseSchemaEntry('spaces.projects.remove'),
	'spaces.update': phraseSchemaEntry('spaces.update'),
	'styleguides.create': phraseSchemaEntry('styleguides.create'),
	'styleguides.delete': phraseSchemaEntry('styleguides.delete'),
	'styleguides.get': phraseSchemaEntry('styleguides.get'),
	'styleguides.list': phraseSchemaEntry('styleguides.list'),
	'styleguides.update': phraseSchemaEntry('styleguides.update'),
	'tags.create': phraseSchemaEntry('tags.create'),
	'tags.delete': phraseSchemaEntry('tags.delete'),
	'tags.get': phraseSchemaEntry('tags.get'),
	'tags.list': phraseSchemaEntry('tags.list'),
	'teams.create': phraseSchemaEntry('teams.create'),
	'teams.delete': phraseSchemaEntry('teams.delete'),
	'teams.get': phraseSchemaEntry('teams.get'),
	'teams.list': phraseSchemaEntry('teams.list'),
	'teams.projects.add': phraseSchemaEntry('teams.projects.add'),
	'teams.projects.remove': phraseSchemaEntry('teams.projects.remove'),
	'teams.spaces.add': phraseSchemaEntry('teams.spaces.add'),
	'teams.spaces.remove': phraseSchemaEntry('teams.spaces.remove'),
	'teams.update': phraseSchemaEntry('teams.update'),
	'teams.users.add': phraseSchemaEntry('teams.users.add'),
	'teams.users.remove': phraseSchemaEntry('teams.users.remove'),
	'translationVersions.get': phraseSchemaEntry('translationVersions.get'),
	'translationVersions.list': phraseSchemaEntry('translationVersions.list'),
	'translations.create': phraseSchemaEntry('translations.create'),
	'translations.exclude': phraseSchemaEntry('translations.exclude'),
	'translations.excludeMany': phraseSchemaEntry('translations.excludeMany'),
	'translations.get': phraseSchemaEntry('translations.get'),
	'translations.getQualityScores': phraseSchemaEntry(
		'translations.getQualityScores',
	),
	'translations.include': phraseSchemaEntry('translations.include'),
	'translations.includeMany': phraseSchemaEntry('translations.includeMany'),
	'translations.list': phraseSchemaEntry('translations.list'),
	'translations.listForKey': phraseSchemaEntry('translations.listForKey'),
	'translations.listForLocale': phraseSchemaEntry('translations.listForLocale'),
	'translations.review': phraseSchemaEntry('translations.review'),
	'translations.reviewMany': phraseSchemaEntry('translations.reviewMany'),
	'translations.search': phraseSchemaEntry('translations.search'),
	'translations.unreview': phraseSchemaEntry('translations.unreview'),
	'translations.unreviewMany': phraseSchemaEntry('translations.unreviewMany'),
	'translations.unverify': phraseSchemaEntry('translations.unverify'),
	'translations.unverifyMany': phraseSchemaEntry('translations.unverifyMany'),
	'translations.update': phraseSchemaEntry('translations.update'),
	'translations.verify': phraseSchemaEntry('translations.verify'),
	'translations.verifyMany': phraseSchemaEntry('translations.verifyMany'),
	'uploadBatches.create': phraseSchemaEntry('uploadBatches.create'),
	'uploads.create': phraseSchemaEntry('uploads.create'),
	'uploads.get': phraseSchemaEntry('uploads.get'),
	'uploads.list': phraseSchemaEntry('uploads.list'),
	'user.get': phraseSchemaEntry('user.get'),
	'variables.create': phraseSchemaEntry('variables.create'),
	'variables.delete': phraseSchemaEntry('variables.delete'),
	'variables.get': phraseSchemaEntry('variables.get'),
	'variables.list': phraseSchemaEntry('variables.list'),
	'variables.update': phraseSchemaEntry('variables.update'),
	'webhookDeliveries.get': phraseSchemaEntry('webhookDeliveries.get'),
	'webhookDeliveries.list': phraseSchemaEntry('webhookDeliveries.list'),
	'webhookDeliveries.redeliver': phraseSchemaEntry(
		'webhookDeliveries.redeliver',
	),
	'webhooks.create': phraseSchemaEntry('webhooks.create'),
	'webhooks.delete': phraseSchemaEntry('webhooks.delete'),
	'webhooks.get': phraseSchemaEntry('webhooks.get'),
	'webhooks.list': phraseSchemaEntry('webhooks.list'),
	'webhooks.test': phraseSchemaEntry('webhooks.test'),
	'webhooks.update': phraseSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof phraseEndpointsNested>;

export const phraseEndpointMeta = {
	'accounts.get': {
		riskLevel: 'read',
		description: 'Get details on a single account.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description: 'List all accounts the current user has access to.',
	},
	'accounts.locales.list': {
		riskLevel: 'read',
		description:
			'List all locales unique by locale code used across all projects within an account.',
	},
	'accounts.search': {
		riskLevel: 'read',
		description:
			'Search for keys and translations in all account projects *Note: Search is limited to 10000 results and may not include recently updated data depending on the project sizes.*.',
	},
	'automationEvents.list': {
		riskLevel: 'read',
		description:
			'Returns the run history across all automations in the account, newest-first. Use `automation_id` to narrow results to a single automation. Use `project_id` or `project_ids` to narrow by project. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings).',
	},
	'automations.activate': {
		riskLevel: 'destructive',
		description:
			'Activate an automation. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings).',
	},
	'automations.create': {
		riskLevel: 'destructive',
		description:
			'Create a new automation. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings).',
	},
	'automations.deactivate': {
		riskLevel: 'write',
		description:
			'Deactivate an automation. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings).',
	},
	'automations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Destroy an automation of an account. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings).',
	},
	'automations.get': {
		riskLevel: 'read',
		description:
			'Get details of a single automation. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings).',
	},
	'automations.list': {
		riskLevel: 'read',
		description:
			'List all automations for an account. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings).',
	},
	'automations.listEvents': {
		riskLevel: 'read',
		description:
			'Returns the run history for a specific automation, newest-first. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings).',
	},
	'automations.trigger': {
		riskLevel: 'destructive',
		description:
			'Runs an automation now, outside its schedule (for example creating jobs for new untranslated keys). Needs an active automation.',
	},
	'automations.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing automation. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings).',
	},
	'blockedKeys.create': {
		riskLevel: 'write',
		description: 'Create a new rule for blocking keys.',
	},
	'blockedKeys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing rule for blocking keys.',
	},
	'blockedKeys.get': {
		riskLevel: 'read',
		description:
			'Get details on a single rule for blocking keys for a given project.',
	},
	'blockedKeys.list': {
		riskLevel: 'read',
		description: 'List all rules for blocking keys for the given project.',
	},
	'blockedKeys.update': {
		riskLevel: 'write',
		description: 'Update an existing rule for blocking keys.',
	},
	'branches.create': {
		riskLevel: 'write',
		description:
			'Create a new branch. Branch project provisioning runs asynchronously, so the newly created branch is returned in a transitional state (typically `creating_branch`) and only reaches `success` once the underlying project has been set up. Poll the branch resource until its `state` becomes `success` before performing further operations on it. Requires the Branching feature to be enabled on the account. *Note: Creating a new branch may take several minutes depending on the project size.*.',
	},
	'branches.createComparison': {
		riskLevel: 'write',
		description:
			'Starts building a comparison of a branch with the main branch in the background; read it with branches.getComparison once it is ready. direction is merge (the default) or sync (v2 branches only).',
	},
	'branches.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing branch. A branch cannot be deleted while it still has open jobs or open translation orders attached to its branch project — in that case the request is rejected with `409 Conflict`. A branch whose current `state` does not allow deletion (for example, while a merge or sync is in progress) is rejected with `422 Unprocessable Entity`. Requires the Branching feature to be enabled on the account.',
	},
	'branches.get': {
		riskLevel: 'read',
		description:
			'Get details on a single branch for a given project. Requires the Branching feature to be enabled on the account.',
	},
	'branches.getComparison': {
		riskLevel: 'read',
		description:
			"Returns the comparison of a branch with the main branch: keys and translations added, changed or deleted on either side. Build it first with branches.createComparison (Phrase builds it asynchronously, which can take minutes on large projects). Phrase answers 409 while a comparison is in progress and when the branch or main changed since the last one (seen live: 'The comparison for this branch is outdated, please create a new comparison.').",
	},
	'branches.list': {
		riskLevel: 'read',
		description:
			'List all branches of the current project. Requires the Branching feature to be enabled on the account.',
	},
	'branches.merge': {
		riskLevel: 'destructive',
		description:
			'Merge an existing branch back into its base branch. The merge runs asynchronously. The branch transitions to `merging_branch` and settles in `merged`, `merge_error`, or `merge_conflict` once the background job completes; the response body for this request is empty. Poll the branch resource to observe the final state. A branch cannot be merged while it still has open jobs or open translation orders attached to its branch project — in that case the request is rejected with `409 Conflict`. A branch whose current `state` does not allow a merge is rejected with `422 Unprocessable Entity`. Requires the Branching feature to be enabled on the account. *Note: Merging a branch may take several minutes depending on diff size.*.',
	},
	'branches.sync': {
		riskLevel: 'write',
		description:
			'Pull changes from the base branch into this branch, applying the chosen conflict-resolution strategy. The sync runs asynchronously. The branch transitions to `syncing_branch` and settles back into `success` (or `merge_conflict` / `branch_error`) once the background job completes; the response body for this request is empty. Poll the branch resource to observe the final state. Only branches created with the newer branching system can be synced. Requests against branches from the older system, or against branches whose current state does not allow a sync, are rejected with `422 Unprocessable Entity` and an empty body. Requires the Branching feature to be enabled on the account.',
	},
	'branches.update': {
		riskLevel: 'write',
		description:
			'Update an existing branch. Only the branch name can be changed. Requires the Branching feature to be enabled on the account.',
	},
	'checkIssues.dismiss': {
		riskLevel: 'write',
		description:
			'Note: The Checks API is still in development and might change in subsequent releases. Mark a check issue as dismissed so it no longer appears on the list of active check issues.',
	},
	'checkIssues.list': {
		riskLevel: 'read',
		description:
			'Note: The Checks API is still in development and might change in subsequent releases. List check issues for the given project. Results can be filtered by locale, check name, and state.',
	},
	'commentReactions.create': {
		riskLevel: 'write',
		description: 'Create a new reaction for a comment.',
	},
	'commentReactions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing reaction.',
	},
	'commentReactions.get': {
		riskLevel: 'read',
		description: 'Get details on a single reaction.',
	},
	'commentReactions.list': {
		riskLevel: 'read',
		description: 'List all reactions for a comment.',
	},
	'commentReplies.create': {
		riskLevel: 'write',
		description: 'Create a new reply for a comment.',
	},
	'commentReplies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing reply.',
	},
	'commentReplies.get': {
		riskLevel: 'read',
		description: 'Get details on a single reply.',
	},
	'commentReplies.list': {
		riskLevel: 'read',
		description: 'List all replies for a comment.',
	},
	'commentReplies.markRead': {
		riskLevel: 'write',
		description: 'Marks a reply to a comment as read for the current user.',
	},
	'commentReplies.markUnread': {
		riskLevel: 'write',
		description: 'Marks a reply to a comment as unread for the current user.',
	},
	'comments.checkRead': {
		riskLevel: 'read',
		description:
			'Checks whether the current user has read a comment on a key: returns read true or false (Phrase answers 204 when read, 404 when unread, so a comment id that does not exist also reads as unread).',
	},
	'comments.create': {
		riskLevel: 'write',
		description: 'Create a new comment for a key.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing comment.',
	},
	'comments.get': {
		riskLevel: 'read',
		description: 'Get details on a single comment.',
	},
	'comments.list': {
		riskLevel: 'read',
		description: 'List all comments for a key.',
	},
	'comments.markRead': {
		riskLevel: 'write',
		description: 'Marks a comment on a key as read for the current user.',
	},
	'comments.markUnread': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Mark a comment as unread.',
	},
	'comments.update': {
		riskLevel: 'write',
		description: 'Update an existing comment.',
	},
	'customMetadataProperties.create': {
		riskLevel: 'write',
		description: 'Create a new custom metadata property.',
	},
	'customMetadataProperties.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Destroy a custom metadata property of an account. This endpoint is only available to accounts with advanced plans or above.',
	},
	'customMetadataProperties.get': {
		riskLevel: 'read',
		description: 'Get details of a single custom property.',
	},
	'customMetadataProperties.list': {
		riskLevel: 'read',
		description:
			'List all custom metadata properties for an account. This endpoint is only available to accounts with advanced plans or above.',
	},
	'customMetadataProperties.update': {
		riskLevel: 'write',
		description: 'Update an existing custom metadata property.',
	},
	'distributions.create': {
		riskLevel: 'write',
		description: 'Create a new distribution.',
	},
	'distributions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing distribution.',
	},
	'distributions.get': {
		riskLevel: 'read',
		description: 'Get details on a single distribution.',
	},
	'distributions.list': {
		riskLevel: 'read',
		description: 'List all distributions for the given account.',
	},
	'distributions.update': {
		riskLevel: 'write',
		description: 'Update an existing distribution.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently deletes a document and all of its associated translation segments from the project. Use this when you want to remove a document that is no longer needed; the deletion cannot be reversed and all associated segments will be lost.',
	},
	'documents.list': {
		riskLevel: 'read',
		description:
			'Returns all documents in a project that the authenticated user has read access to. A Document is a source file — an HTML or DOCX file — that has been uploaded to Phrase Strings and whose content is segmented into translation keys for localization. Use this endpoint to enumerate documents before downloading, previewing, or triggering translation workflows for individual files. The q parameter performs a prefix match on the document name (case-insensitive). For example, passing q=invoice returns documents whose names begin with "invoice" but not documents containing "invoice" elsewhere in the name.',
	},
	'figmaAttachments.attachToKey': {
		riskLevel: 'write',
		description: 'Attach the Figma attachment to a key.',
	},
	'figmaAttachments.create': {
		riskLevel: 'write',
		description: 'Create a new Figma attachment.',
	},
	'figmaAttachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing Figma attachment.',
	},
	'figmaAttachments.detachFromKey': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Detach the Figma attachment from a key.',
	},
	'figmaAttachments.get': {
		riskLevel: 'read',
		description:
			'Get details on a single Figma attachment for a given project.',
	},
	'figmaAttachments.list': {
		riskLevel: 'read',
		description: 'List all Figma attachments for the given project.',
	},
	'figmaAttachments.update': {
		riskLevel: 'write',
		description: 'Update an existing Figma attachment.',
	},
	'formats.list': {
		riskLevel: 'read',
		description:
			'Returns all file formats that Phrase Strings supports. Use the api_name value from each format as the file_format parameter when uploading or downloading locale files. Not every format supports both directions: check the importable and exportable fields before using a format in a workflow. This endpoint does not require authentication and is not subject to rate limiting.',
	},
	'glossaries.create': {
		riskLevel: 'write',
		description: 'Create a new term base (previously: glossary).',
	},
	'glossaries.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing term base (previously: glossary).',
	},
	'glossaries.get': {
		riskLevel: 'read',
		description: 'Get details on a single term base (previously: glossary).',
	},
	'glossaries.list': {
		riskLevel: 'read',
		description:
			'List all term bases (previously: glossaries) the current user has access to.',
	},
	'glossaries.update': {
		riskLevel: 'write',
		description: 'Update an existing term base (previously: glossary).',
	},
	'glossaryTermTranslations.create': {
		riskLevel: 'write',
		description:
			'Create a new translation for a term in a term base (previously: glossary).',
	},
	'glossaryTermTranslations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing translation of a term in a term base (previously: glossary).',
	},
	'glossaryTermTranslations.update': {
		riskLevel: 'write',
		description:
			'Update an existing translation for a term in a term base (previously: glossary).',
	},
	'glossaryTerms.create': {
		riskLevel: 'write',
		description: 'Create a new term in a term base (previously: glossary).',
	},
	'glossaryTerms.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing term in a term base (previously: glossary).',
	},
	'glossaryTerms.get': {
		riskLevel: 'read',
		description:
			'Get details for a single term in the term base (previously: glossary).',
	},
	'glossaryTerms.list': {
		riskLevel: 'read',
		description:
			'List all terms in term bases (previously: glossary) that the current user has access to.',
	},
	'glossaryTerms.update': {
		riskLevel: 'write',
		description:
			'Update an existing term in a term base (previously: glossary).',
	},
	'icu.buildSkeletons': {
		riskLevel: 'read',
		description:
			'Generates ICU (International Components for Unicode) message format skeletons for a given source string across one or more locales. An ICU skeleton strips the literal text from a pluralized or select message while preserving its structural rules — argument names, plural categories, select cases, and ordinal forms — adjusted to the pluralization rules of each requested locale. Use this endpoint to normalize translation templates before importing them into locale files, or to validate that a source string carries the plural forms required by a target language. Either `content` or `id` must be provided — supplying both or neither returns 400. When `id` is used and the referenced translation does not exist, the endpoint returns 404. When the source string is not valid ICU message format syntax, the endpoint returns 422 with an `error` field describing the parse failure.',
	},
	'invitations.create': {
		riskLevel: 'destructive',
		description:
			'Invite a person to an account. Developers and translators need `project_ids` and `locale_ids` assigned to access them. Access token scope must include `team.manage`.',
	},
	'invitations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing invitation (must not be accepted yet). Access token scope must include `team.manage`.',
	},
	'invitations.get': {
		riskLevel: 'read',
		description:
			'Get details on a single invitation. Access token scope must include `team.manage`.',
	},
	'invitations.list': {
		riskLevel: 'read',
		description:
			'List invitations for an account. It will also list the accessible resources like projects and locales the invited user has access to. In case nothing is shown the default access from the role is used. Access token scope must include `team.manage`.',
	},
	'invitations.resend': {
		riskLevel: 'destructive',
		description:
			'Resend the invitation email (must not be accepted yet). Access token scope must include `team.manage`.',
	},
	'invitations.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing invitation (must not be accepted yet). The `email` cannot be updated. Developers and translators need `project_ids` and `locale_ids` assigned to access them. Access token scope must include `team.manage`.',
	},
	'invitations.updateProjectSettings': {
		riskLevel: 'destructive',
		description:
			"Update member's settings in the invitations. Access token scope must include `team.manage`.",
	},
	'jobAnnotations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an annotation for a job.',
	},
	'jobAnnotations.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of annotations for a job.',
	},
	'jobAnnotations.update': {
		riskLevel: 'write',
		description:
			'Create or update an annotation for a job. If the annotation already exists, it will be updated; otherwise, a new annotation will be created.',
	},
	'jobComments.create': {
		riskLevel: 'write',
		description: 'Create a new comment for a job.',
	},
	'jobComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing job comment.',
	},
	'jobComments.get': {
		riskLevel: 'read',
		description: 'Get details on a single job comment.',
	},
	'jobComments.list': {
		riskLevel: 'read',
		description: 'List all comments for a job.',
	},
	'jobComments.update': {
		riskLevel: 'write',
		description: 'Update an existing job comment.',
	},
	'jobLocaleAnnotations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an annotation for a job locale.',
	},
	'jobLocaleAnnotations.list': {
		riskLevel: 'read',
		description: 'Retrieve a list of annotations for a job locale.',
	},
	'jobLocaleAnnotations.update': {
		riskLevel: 'write',
		description:
			'Create or update an annotation for a job locale. If the annotation already exists, it will be updated; otherwise, a new annotation will be created.',
	},
	'jobLocales.complete': {
		riskLevel: 'write',
		description: 'Mark a job locale as completed.',
	},
	'jobLocales.completeReview': {
		riskLevel: 'write',
		description: 'Mark job locale as reviewed.',
	},
	'jobLocales.create': {
		riskLevel: 'write',
		description: 'Adds a target locale to a job.',
	},
	'jobLocales.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes a target locale from a job.',
	},
	'jobLocales.get': {
		riskLevel: 'read',
		description: 'Get a single target locale for a given job.',
	},
	'jobLocales.list': {
		riskLevel: 'read',
		description: 'List all target locales for a given job.',
	},
	'jobLocales.reopen': {
		riskLevel: 'destructive',
		description: 'Mark a job locale as uncompleted.',
	},
	'jobLocales.update': {
		riskLevel: 'write',
		description: 'Update an existing job target locale.',
	},
	'jobTemplateLocales.create': {
		riskLevel: 'write',
		description: 'Create a new job template locale.',
	},
	'jobTemplateLocales.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing job template locale.',
	},
	'jobTemplateLocales.get': {
		riskLevel: 'read',
		description: 'Get a single job template locale for a given job template.',
	},
	'jobTemplateLocales.list': {
		riskLevel: 'read',
		description: 'List all job template locales for a given job template.',
	},
	'jobTemplateLocales.update': {
		riskLevel: 'write',
		description: 'Update an existing job template locale.',
	},
	'jobTemplates.create': {
		riskLevel: 'write',
		description: 'Create a new job template.',
	},
	'jobTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing job template.',
	},
	'jobTemplates.get': {
		riskLevel: 'read',
		description: 'Get details on a single job template for a given project.',
	},
	'jobTemplates.list': {
		riskLevel: 'read',
		description: 'List all job templates for the given project.',
	},
	'jobTemplates.update': {
		riskLevel: 'write',
		description: 'Update an existing job template.',
	},
	'jobs.complete': {
		riskLevel: 'destructive',
		description:
			'Marks a job as completed (optionally on a branch) and returns it. With a Repo Sync whose export_triggers include job_completed, completing the job also exports translations to the connected repository. jobs.reopen marks it uncompleted again; it does not undo an export.',
	},
	'jobs.create': {
		riskLevel: 'destructive',
		description:
			"Creates a translation job in draft state: a name, the source locale, the keys (translation_key_ids, or every key carrying the given tags), target locales, briefing, due dates, a ticket URL or a job template to start from. autotranslate fills it with machine translation (it uses the account's machine translation allowance). Returns the job; jobs.start sends it to its translators.",
	},
	'jobs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a job and its job locales. The keys and translations it covered stay in the project.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Get details on a single job for a given project.',
	},
	'jobs.keys.add': {
		riskLevel: 'write',
		description: 'Add multiple keys to a existing job.',
	},
	'jobs.keys.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove multiple keys from existing job.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description: 'List all jobs for the given project.',
	},
	'jobs.listForAccount': {
		riskLevel: 'read',
		description: 'List all jobs for the given account.',
	},
	'jobs.lock': {
		riskLevel: 'write',
		description:
			'If you are the job owner, you may lock a job using this API request.',
	},
	'jobs.reopen': {
		riskLevel: 'destructive',
		description: 'Mark a job as uncompleted.',
	},
	'jobs.start': {
		riskLevel: 'destructive',
		description: 'Starts an existing job in state draft.',
	},
	'jobs.unlock': {
		riskLevel: 'write',
		description:
			'If you are the job owner, you may unlock a locked job using this API request.',
	},
	'jobs.update': {
		riskLevel: 'destructive',
		description:
			"Updates a job's name, briefing, due dates, ticket URL, target locales or linked-child-key setting. autotranslate fills it with machine translation. Returns the job.",
	},
	'keyFormatAnnotations.list': {
		riskLevel: 'read',
		description:
			'Returns the format annotations stored on a translation key. Format annotations capture file-format data recorded when the key was imported — for example, an ARB placeholder block or an XLIFF note. Results are limited to 1,000 entries.',
	},
	'keyLinks.create': {
		riskLevel: 'write',
		description:
			'Designates a translation key as a parent and links one or more child keys to it. Once linked, child keys receive a special reference marker as their translation content, signalling that their translations are derived from the parent. Use this when you want to group related keys — for example, a short label and its long-form variant — so translators see them in context together. Pass an empty child_key_ids array to mark the key as a parent without linking any children yet. Both the parent key and every child key must belong to the main project; branch keys cannot participate in key links. A child key can have at most one parent at a time; attempting to link a child that already has a parent returns a 422 error with code CHILD_IS_ALREADY_LINKED. Parent and child key plurality must match — linking a plural child to a non-plural parent (or vice versa) also returns a 422.',
	},
	'keyLinks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes a single child key from a parent key's link group. A link group is the relationship model that keeps child keys synchronized with a parent: while linked, a child key's translations are derived from the parent's content. When you call this endpoint, the child key leaves the group and becomes independent — its existing translations are updated with the parent's current content and then marked unverified, signalling that reviewers should confirm the content is still appropriate for the child's context. Use this endpoint when you need to detach one specific child key while keeping other children linked. To detach multiple children at once, use the batch unlink endpoint. This operation is only available on main projects. It returns 422 when the child key is not currently linked to the specified parent key, or when a translation update fails during the unlink process.",
	},
	'keyLinks.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes one or more child keys from a parent key's linked-key group, or dissolves the entire group by setting unlink_parent to true. Use this when you need to detach specific child keys from a shared translation source, or to fully break apart a linked-key group so each key manages its own translations independently. When child keys are unlinked, their translations are updated with a copy of the parent's current content (strategy keep_content, the default) or cleared (strategy remove_content). This operation is only available on main projects. It returns 422 when a child key in `child_key_ids` is not currently linked to the parent, or when a translation update fails while unlinking.",
	},
	'keyLinks.list': {
		riskLevel: 'read',
		description:
			'Returns the key link record for a parent key, including all child keys associated with it. Key linking lets translation keys share translations — a child key inherits content from its designated parent. Use this endpoint to inspect which keys are linked under a given parent before unlinking them or auditing translation consistency across related keys. The key identified by `id` must be designated as a parent key (it must have at least one child key linked to it). Listing the links of a key that is not a parent returns 400.',
	},
	'keys.create': {
		riskLevel: 'destructive',
		description:
			"Creates a translation key in a project: a name, and optionally a description for translators, plural forms, data type, tags, a character limit, a screenshot, custom metadata and a branch. default_translation_content also creates the default locale's translation, and autotranslate then fills the other locales with machine translation (it uses the account's machine translation allowance). Returns the key.",
	},
	'keys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a key and every translation of it (optionally on a branch).',
	},
	'keys.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes every key matching the query q, with its translations (optionally on a branch, or with locale_id for the locale whose translation state q filters on). Phrase asks to keep it to about 1,000 keys per call, or the request may time out. The plugin requires q: with an empty one Phrase deletes every key of the project. ids:<key_id>,<key_id> deletes given keys.',
	},
	'keys.exclude': {
		riskLevel: 'write',
		description:
			'Exclude a locale on keys matching query. Same constraints as list.',
	},
	'keys.get': {
		riskLevel: 'read',
		description: 'Get details on a single key for a given project.',
	},
	'keys.include': {
		riskLevel: 'write',
		description:
			'Include a locale on keys matching query. Same constraints as list.',
	},
	'keys.list': {
		riskLevel: 'read',
		description:
			'List all keys for the given project. Alternatively you can POST requests to /search.',
	},
	'keys.search': {
		riskLevel: 'read',
		description: 'Search keys for the given project matching query.',
	},
	'keys.tag': {
		riskLevel: 'write',
		description: 'Tags all keys matching query. Same constraints as list.',
	},
	'keys.untag': {
		riskLevel: 'write',
		description: 'Removes specified tags from keys matching query.',
	},
	'keys.update': {
		riskLevel: 'write',
		description:
			"Updates a key's name, description, plural forms, data type, tags, character limit, screenshot, custom metadata or excluded locales (optionally on a branch). Returns the key.",
	},
	'languages.list': {
		riskLevel: 'read',
		description:
			'Returns all languages/locale codes that Phrase Strings recognizes, mapped to their human-readable display name. This endpoint does not require authentication.',
	},
	'localeDownloads.create': {
		riskLevel: 'write',
		description: 'Prepare a locale for download in a specific file format.',
	},
	'localeDownloads.get': {
		riskLevel: 'read',
		description:
			'Show status of already started async locale download. If the download is finished, the download link will be returned.',
	},
	'locales.create': {
		riskLevel: 'destructive',
		description:
			"Creates a locale (language version) in a project: a name unique in the project, an ISO code, and whether it is the default or a main locale. Optional: source and fallback locale, branch, unverify rules for new and updated translations (Advanced Workflows) and autotranslate, which fills the locale with machine translation right after it is created (it uses the account's machine translation allowance). Returns the locale.",
	},
	'locales.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing locale.',
	},
	'locales.download': {
		riskLevel: 'read',
		description: 'Download a locale in a specific file format.',
	},
	'locales.get': {
		riskLevel: 'read',
		description: 'Get details on a single locale for a given project.',
	},
	'locales.list': {
		riskLevel: 'read',
		description: 'List all locales for the given project.',
	},
	'locales.update': {
		riskLevel: 'destructive',
		description: 'Update an existing locale.',
	},
	'machineTranslationMappings.create': {
		riskLevel: 'write',
		description:
			'Creates a locale-pair-specific machine translation provider override for the account. When a mapping exists for a given source/target locale pair, that provider is used instead of the account default. Only one mapping may exist per source/target locale pair; attempting to create a duplicate returns a validation error. The source and target locale codes must differ.',
	},
	'machineTranslationMappings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes the machine translation provider override for the specified source and target locale pair. The mapping is identified by locale codes supplied as query parameters rather than a path ID.',
	},
	'machineTranslationSettings.get': {
		riskLevel: 'read',
		description:
			'Returns the machine translation configuration for the account, including the default translation service, current machine translation unit usage, and any locale-pair-specific provider mappings.',
	},
	'machineTranslationSettings.update': {
		riskLevel: 'write',
		description:
			"Sets the default machine translation service for the account. Requires write access to the account's machine translation settings. Passing an empty or absent value for `default_service` resets the account to its plan default (Microsoft Translate).",
	},
	'members.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a user from the account. The user will be removed from the account but not deleted from Phrase. Access token scope must include `team.manage`.',
	},
	'members.get': {
		riskLevel: 'read',
		description:
			'Get details on a single user in the account. Access token scope must include `team.manage`.',
	},
	'members.list': {
		riskLevel: 'read',
		description:
			'Get all users active in the account. It also lists resources like projects and locales the member has access to. In case nothing is shown the default access from the role is used. Access token scope must include `team.manage`.',
	},
	'members.listForProject': {
		riskLevel: 'read',
		description:
			'Get all members active in the project. Access token scope must include `read`.',
	},
	'members.update': {
		riskLevel: 'destructive',
		description:
			'Update user permissions in the account. Developers and translators need `project_ids` and `locale_ids` assigned to access them. To grant account-wide language access instead of access scoped to specific projects, use `default_locale_codes`. Access token scope must include `team.manage`.',
	},
	'members.updateProjectSettings': {
		riskLevel: 'destructive',
		description:
			'Update user settings in the project. Access token scope must include `team.manage`.',
	},
	'notificationGroups.list': {
		riskLevel: 'read',
		description: 'List all notification groups from the current user.',
	},
	'notificationGroups.markAllRead': {
		riskLevel: 'write',
		description: 'Mark all notification groups of the current user as read.',
	},
	'notificationGroups.markRead': {
		riskLevel: 'write',
		description: 'Mark a notifications group of the current user as read.',
	},
	'notifications.get': {
		riskLevel: 'read',
		description: 'Get details on a single notification.',
	},
	'notifications.list': {
		riskLevel: 'read',
		description: 'List all notifications from the current user.',
	},
	'notifications.markAllRead': {
		riskLevel: 'write',
		description: 'Mark all notifications of the current user as read.',
	},
	'orders.confirm': {
		riskLevel: 'destructive',
		description:
			'Confirm an existing order and send it to the provider for translation. Same constraints as for create.',
	},
	'orders.create': {
		riskLevel: 'destructive',
		description:
			'Create a new order. Access token scope must include `orders.create`.',
	},
	'orders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel an existing order. Must not yet be confirmed.',
	},
	'orders.get': {
		riskLevel: 'read',
		description: 'Get details on a single order.',
	},
	'orders.list': {
		riskLevel: 'read',
		description: 'List all orders for the given project.',
	},
	'organizationJobTemplateLocales.create': {
		riskLevel: 'write',
		description: 'Create a new organization job template locale.',
	},
	'organizationJobTemplateLocales.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing organization job template locale.',
	},
	'organizationJobTemplateLocales.get': {
		riskLevel: 'read',
		description:
			'Get a single job template locale for a given organization job template.',
	},
	'organizationJobTemplateLocales.list': {
		riskLevel: 'read',
		description:
			'List all job template locales for a given organization job template.',
	},
	'organizationJobTemplateLocales.update': {
		riskLevel: 'write',
		description: 'Update an existing organization job template locale.',
	},
	'organizationJobTemplates.create': {
		riskLevel: 'write',
		description: 'Create a new organization job template.',
	},
	'organizationJobTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing organization job template.',
	},
	'organizationJobTemplates.get': {
		riskLevel: 'read',
		description:
			'Get details on a single organization job template for a given account.',
	},
	'organizationJobTemplates.list': {
		riskLevel: 'read',
		description: 'List all job templates for the given account.',
	},
	'organizationJobTemplates.update': {
		riskLevel: 'write',
		description: 'Update an existing organization job template.',
	},
	'preTranslations.create': {
		riskLevel: 'destructive',
		description:
			"Triggers a pre-translation job for a resource within a project, addressed by `translatable_type` (`locale`, `job`, `translation_key`, or `upload`) and `translatable_id` (its ID). Enqueues machine translation using the project's configured MT engine.",
	},
	'preTranslations.get': {
		riskLevel: 'read',
		description: 'Returns a single pre-translation job identified by its ID.',
	},
	'preTranslations.list': {
		riskLevel: 'read',
		description:
			'Returns all pre-translation jobs scoped to a project, ordered by creation date descending.',
	},
	'projectNotes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes the note associated with a project. This operation is idempotent — it succeeds silently even when no note exists. The note is resolved against the main project — branch projects delete the main project's note. Requires manage permissions on the project and the `write` OAuth scope.",
	},
	'projectNotes.get': {
		riskLevel: 'read',
		description:
			"Returns the Markdown-formatted note attached to a project. The note is resolved against the main project — branch projects return the main project's note. Returns 404 when no note has been created yet. Requires the `read` OAuth scope.",
	},
	'projectNotes.update': {
		riskLevel: 'write',
		description:
			"Creates or updates the Markdown-formatted note for a project. If a note already exists it is updated in place; otherwise a new note is created. The note is stored on the main project — branch projects write to the main project's note. `body` is required. Requires manage permissions on the project and the `write` OAuth scope.",
	},
	'projects.create': {
		riskLevel: 'write',
		description:
			'Create a new project in the given account. When `source_project_id` is supplied, the new project is created as a clone of that project. All locales, keys, and translations are copied asynchronously after the response is returned, so they may not be available immediately. Settings from the source project are inherited unless explicitly overridden in the request; in clone mode, the `shares_translation_memory` field is ignored and inherited from the source. `shares_translation_memory` defaults to `true` when omitted on a non-clone create.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an existing project. Associated repository syncs and OTA distributions are removed. A `project:delete` event is dispatched.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Get details on a single project.',
	},
	'projects.list': {
		riskLevel: 'read',
		description:
			'List all projects the current user has access to. When the `account_id` query parameter is omitted, the response includes projects across every account the user is a member of. Pass `account_id` to scope the results to a single account.',
	},
	'projects.update': {
		riskLevel: 'write',
		description:
			'Update an existing project, including its review workflow, pre-translation/autotranslate rules, and machine-translation configuration (see workflow, machine_translation_enabled, and the autotranslate_* fields below).',
	},
	'releaseTriggers.create': {
		riskLevel: 'destructive',
		description:
			'Create a new recurring release. New releases will be published automatically, based on the cron schedule provided. Currently, only one release trigger can exist per distribution.',
	},
	'releaseTriggers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a single release trigger.',
	},
	'releaseTriggers.get': {
		riskLevel: 'read',
		description: 'Get details of a single release trigger.',
	},
	'releaseTriggers.list': {
		riskLevel: 'read',
		description:
			'List all release triggers for the given distribution. Note: Currently only one release trigger can exist per distribution.',
	},
	'releaseTriggers.update': {
		riskLevel: 'destructive',
		description: 'Update a recurring release.',
	},
	'releases.create': {
		riskLevel: 'destructive',
		description:
			"Creates an over-the-air (OTA) release in a distribution: a snapshot of the distribution's locales (or locale_ids) for the given platforms, optionally only keys carrying all given tags, app version bounds and a branch. Apps using the OTA SDK with this distribution can fetch the new translations. Returns the release.",
	},
	'releases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing release.',
	},
	'releases.get': {
		riskLevel: 'read',
		description: 'Get details on a single release.',
	},
	'releases.list': {
		riskLevel: 'read',
		description: 'List all releases for the given distribution.',
	},
	'releases.publish': {
		riskLevel: 'destructive',
		description: 'Publish a release for production.',
	},
	'releases.update': {
		riskLevel: 'write',
		description: 'Update an existing release.',
	},
	'repoSyncEvents.get': {
		riskLevel: 'read',
		description: 'Shows a single Repo Sync event.',
	},
	'repoSyncEvents.list': {
		riskLevel: 'read',
		description:
			'Get the history of a single Repo Sync. The history includes all imports and exports performed by the Repo Sync.',
	},
	'repoSyncs.activate': {
		riskLevel: 'destructive',
		description:
			'Activate a deactivated Repo Sync. Active syncs can be used to import and export translations, and imports to Phrase are automatically triggered by pushes to the repository, if configured.',
	},
	'repoSyncs.create': {
		riskLevel: 'destructive',
		description:
			'Creates a Repo Sync between a project and a GitHub, GitLab or Bitbucket repository: the repository name, base branch, branch for pull requests, the git provider access token (a secret), automatic import on push and export triggers or schedule. Imports and exports follow the .phrase.yml file in the repository. Returns the Repo Sync.',
	},
	'repoSyncs.deactivate': {
		riskLevel: 'write',
		description:
			"Deactivate an active Repo Sync. Import and export can't be performed on deactivated syncs and the pushes to the repository won't trigger the import to Phrase.",
	},
	'repoSyncs.export': {
		riskLevel: 'destructive',
		description:
			'Export translations from Phrase Strings to repository provider according to the .phrase.yml file within the code repository. *Export is done asynchronously and may take several seconds depending on the project size.*.',
	},
	'repoSyncs.get': {
		riskLevel: 'read',
		description: 'Shows a single Repo Sync setting.',
	},
	'repoSyncs.import': {
		riskLevel: 'write',
		description:
			'Import translations from repository provider to Phrase Strings according to the .phrase.yml file within the code repository. _Import is done asynchronously and may take several seconds depending on the project size._.',
	},
	'repoSyncs.list': {
		riskLevel: 'read',
		description: 'Lists all Repo Syncs from an account.',
	},
	'repoSyncs.update': {
		riskLevel: 'destructive',
		description:
			'Update settings for an existing Repo Sync. Sending `owner_id`, `export_triggers`, or `export_schedule` requires the caller to have `manage_github_sync?` permission on the project (returns `403` otherwise). Sending `export_triggers` or `export_schedule` when the automatic export feature is not enabled for the account returns `422`.',
	},
	'reports.get': {
		riskLevel: 'read',
		description: 'Get report of a single project.',
	},
	'reports.locales.list': {
		riskLevel: 'read',
		description:
			'List all locale reports for the given project. Each report includes translation statistics per locale, including word count and character count fields (`source_word_count`, `word_count`, `word_count_unverified`, `word_count_missing`) as well as translation completion statistics (`keys_count`, `completed_translations_count`, `untranslated_keys_count`, `unverified_translations_count`, `reviewed_translations_count`, and their percentages). Use the `tag` parameter to scope the report to a specific job (e.g. its job tag) to get job-scoped word count statistics.',
	},
	'screenshotMarkers.create': {
		riskLevel: 'write',
		description: 'Create a new screenshot marker.',
	},
	'screenshotMarkers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing screenshot marker.',
	},
	'screenshotMarkers.get': {
		riskLevel: 'read',
		description:
			'Get details on a single screenshot marker for a given project.',
	},
	'screenshotMarkers.list': {
		riskLevel: 'read',
		description: 'List all screenshot markers for the given project.',
	},
	'screenshotMarkers.update': {
		riskLevel: 'write',
		description: 'Update an existing screenshot marker.',
	},
	'screenshots.create': {
		riskLevel: 'write',
		description:
			'Creates a screenshot in a project to provide visual context for in-context translation. Attach translation keys to regions of the uploaded image so translators can see where each string appears in your UI. This endpoint accepts a multipart/form-data request with a binary file upload, unlike most Phrase API endpoints that use JSON. Use a multipart form client or the -F flag in curl rather than a JSON body. The screenshot name must be unique within the project (case-insensitive). When name is omitted, it is derived from the uploaded filename. The account must have the Screenshots feature enabled; requests to projects on accounts without it return 403. Creating a screenshot requires a token with the write scope and manage access to the project.',
	},
	'screenshots.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently removes a screenshot and all its associated markers from the project. Use this when you need to fully remove a screenshot that is no longer relevant — for example, after a UI redesign renders the captured screen obsolete. This is a hard delete: the screenshot record and every key-to-region marker linked to it are destroyed together and cannot be recovered.',
	},
	'screenshots.get': {
		riskLevel: 'read',
		description:
			"Returns a single screenshot belonging to the specified project. Use this to retrieve the screenshot's name, description, hosted image URL, and marker count after uploading, or before creating, updating, or inspecting its markers. The response is a synchronous, idempotent read — repeated calls return the same record without side effects. The Attachable Screenshots feature must be enabled on the account.",
	},
	'screenshots.list': {
		riskLevel: 'read',
		description: 'List all screenshots for the given project.',
	},
	'screenshots.update': {
		riskLevel: 'write',
		description: 'Update an existing screenshot.',
	},
	'spaces.create': {
		riskLevel: 'write',
		description:
			'Creates a space (a group of projects in the account) with a name. Returns the space.',
	},
	'spaces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the specified Space.',
	},
	'spaces.get': {
		riskLevel: 'read',
		description: 'Show the specified Space.',
	},
	'spaces.list': {
		riskLevel: 'read',
		description: 'List all Spaces for the given account.',
	},
	'spaces.projects.add': {
		riskLevel: 'destructive',
		description: 'Adds an existing project to the space.',
	},
	'spaces.projects.list': {
		riskLevel: 'read',
		description: 'List all projects for the specified Space.',
	},
	'spaces.projects.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes a specified project from the specified space.',
	},
	'spaces.update': {
		riskLevel: 'write',
		description: 'Update the specified Space.',
	},
	'styleguides.create': {
		riskLevel: 'write',
		description: 'Create a new style guide.',
	},
	'styleguides.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing style guide.',
	},
	'styleguides.get': {
		riskLevel: 'read',
		description: 'Get details on a single style guide.',
	},
	'styleguides.list': {
		riskLevel: 'read',
		description: 'List all styleguides for the given project.',
	},
	'styleguides.update': {
		riskLevel: 'write',
		description: 'Update an existing style guide.',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Creates a tag in a project (optionally on a branch). Keys get tags through keys.create, keys.update or keys.tag. Returns the tag.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a tag by name from a project (optionally on a branch). The keys that carried it stay.',
	},
	'tags.get': {
		riskLevel: 'read',
		description:
			'Get details and progress information on a single tag for a given project.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'List all tags for the given project.',
	},
	'teams.create': {
		riskLevel: 'write',
		description:
			'Creates a team (a group of users that can be given access to projects and spaces) with a name. Returns the team.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the specified Team.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Returns a team by ID with its users, projects and spaces.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'List all Teams for the given account.',
	},
	'teams.projects.add': {
		riskLevel: 'destructive',
		description: 'Adds an existing project to the team.',
	},
	'teams.projects.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes a specified project from the specified team.',
	},
	'teams.spaces.add': {
		riskLevel: 'destructive',
		description: 'Adds an existing space to the team.',
	},
	'teams.spaces.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes a specified space from the specified team.',
	},
	'teams.update': {
		riskLevel: 'write',
		description: 'Update the specified Team.',
	},
	'teams.users.add': {
		riskLevel: 'destructive',
		description: 'Adds an existing user to the team.',
	},
	'teams.users.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removes a specified user from the specified team.',
	},
	'translationVersions.get': {
		riskLevel: 'read',
		description: 'Get details on a single version.',
	},
	'translationVersions.list': {
		riskLevel: 'read',
		description: 'List all changes done to a given translation.',
	},
	'translations.create': {
		riskLevel: 'destructive',
		description:
			'Creates the translation of a key in one locale: content (with plural_suffix for a plural key), and whether it is unverified, excluded from exports or reviewed. autotranslate (default locale only) machine-translates it into the other locales. Returns the translation.',
	},
	'translations.exclude': {
		riskLevel: 'write',
		description: 'Set exclude from export flag on an existing translation.',
	},
	'translations.excludeMany': {
		riskLevel: 'write',
		description: 'Exclude translations matching query from locale export.',
	},
	'translations.get': {
		riskLevel: 'read',
		description: 'Get details on a single translation.',
	},
	'translations.getQualityScores': {
		riskLevel: 'read',
		description:
			'Retrieves the quality scores for your Strings translations. Returns a score, measured by Phrase QPS.',
	},
	'translations.include': {
		riskLevel: 'write',
		description:
			'Remove exclude from export flag from an existing translation.',
	},
	'translations.includeMany': {
		riskLevel: 'write',
		description: 'Include translations matching query in locale export.',
	},
	'translations.list': {
		riskLevel: 'read',
		description:
			'List translations for the given project. If you want to download all translations for one locale we recommend to use the `locales#download` endpoint.',
	},
	'translations.listForKey': {
		riskLevel: 'read',
		description: 'List translations for a specific key.',
	},
	'translations.listForLocale': {
		riskLevel: 'read',
		description:
			'List translations for a specific locale. If you want to download all translations for one locale we recommend to use the `locales#download` endpoint.',
	},
	'translations.review': {
		riskLevel: 'write',
		description: 'Mark an existing translation as reviewed.',
	},
	'translations.reviewMany': {
		riskLevel: 'write',
		description: 'Review translations matching query.',
	},
	'translations.search': {
		riskLevel: 'read',
		description:
			'Search translations for the given project. Provides the same search interface as `translations#index` but allows POST requests to avoid limitations imposed by GET requests. If you want to download all translations for one locale we recommend to use the `locales#download` endpoint.',
	},
	'translations.unreview': {
		riskLevel: 'write',
		description: 'Mark a reviewed translation as translated.',
	},
	'translations.unreviewMany': {
		riskLevel: 'write',
		description: 'Unreview translations matching query.',
	},
	'translations.unverify': {
		riskLevel: 'write',
		description: 'Mark an existing translation as unverified.',
	},
	'translations.unverifyMany': {
		riskLevel: 'write',
		description:
			'Mark translations matching query as unverified. To unverify the translations of specific keys, filter by key id (and optionally locale) directly, for example `key.id:KEY_ID_1,KEY_ID_2 locale.id:LOCALE_ID`. There is no need to look up translation ids first.',
	},
	'translations.update': {
		riskLevel: 'write',
		description: 'Update an existing translation.',
	},
	'translations.verify': {
		riskLevel: 'write',
		description: 'Verify an existing translation.',
	},
	'translations.verifyMany': {
		riskLevel: 'write',
		description: 'Verify translations matching query.',
	},
	'uploadBatches.create': {
		riskLevel: 'write',
		description:
			'Groups multiple file uploads into a single batch. Optionally, launches the deletion of unmentioned translation keys after all uploads in the batch are completed.',
	},
	'uploads.create': {
		riskLevel: 'destructive',
		description:
			"Upload a new language file. Creates necessary resources in your project. The upload is processed asynchronously: this endpoint returns `201 Created` once the file has been accepted and enqueued, not once processing has finished. Poll `GET /projects/{project_id}/uploads/{id}` and check the `state` field — `error` means processing failed (for example, an unparseable file or a `file_format` that doesn't match the file's actual content). Note: be aware of upload limits (https://support.phrase.com/hc/en-us/articles/8548271212188-Phrase-Strings-Limits#file-size-upload-limits-0-0).",
	},
	'uploads.get': {
		riskLevel: 'read',
		description:
			'View details and summary for a single upload. Use this endpoint to poll for the outcome of an upload created via `POST /projects/{project_id}/uploads` — check the `state` field.',
	},
	'uploads.list': {
		riskLevel: 'read',
		description: 'List all uploads for the given project.',
	},
	'user.get': {
		riskLevel: 'read',
		description: 'Show details for current User.',
	},
	'variables.create': {
		riskLevel: 'write',
		description:
			'Creates a project variable (a name and a value) that translations can reference as a placeholder. Returns the variable.',
	},
	'variables.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing variable.',
	},
	'variables.get': {
		riskLevel: 'read',
		description: 'Get details on a single variable for a given project.',
	},
	'variables.list': {
		riskLevel: 'read',
		description: 'List all variables for the current project.',
	},
	'variables.update': {
		riskLevel: 'write',
		description: 'Update an existing variable.',
	},
	'webhookDeliveries.get': {
		riskLevel: 'read',
		description:
			'Get all information about a single webhook delivery for the given ID.',
	},
	'webhookDeliveries.list': {
		riskLevel: 'read',
		description: 'List all webhook deliveries for the given webhook_id.',
	},
	'webhookDeliveries.redeliver': {
		riskLevel: 'destructive',
		description: 'Trigger an individual webhook delivery to be redelivered.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description:
			"Creates a project webhook: Phrase POSTs a JSON payload to callback_url for each of the listed events (comma-separated, such as keys:create,translations:update), optionally also for branch events. Set secret to the signing secret stored on the connected account (webhook_signature): Phrase signs each request with it (X-PhraseApp-Signature), and without one it uses the project's default secret, which the API never returns. Returns the webhook with its callback URL in full.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an existing webhook.',
	},
	'webhooks.get': {
		riskLevel: 'destructive',
		description: 'Get details on a single webhook.',
	},
	'webhooks.list': {
		riskLevel: 'destructive',
		description: 'List all webhooks for the given project.',
	},
	'webhooks.test': {
		riskLevel: 'destructive',
		description:
			"Perform a test request for a webhook. Sends a synthetic `test:event` payload to the webhook's `callback_url` and returns the webhook resource.",
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		description: 'Update an existing webhook.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof phraseEndpointsNested>;
