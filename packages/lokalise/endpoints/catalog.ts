// Generated with endpoints/operation-types.ts from Lokalise's OpenAPI spec:
// one entry per operation in lokalise-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { lokaliseSchemaEntry } from './openapi-schema';
import { createLokaliseOperation as op } from './operations';

export const lokaliseEndpointsNested = {
	paymentCards: {
		create: op('paymentCards.create'),
		delete: op('paymentCards.delete'),
		get: op('paymentCards.get'),
		list: op('paymentCards.list'),
	},
	projects: {
		branches: {
			create: op('projects.branches.create'),
			delete: op('projects.branches.delete'),
			get: op('projects.branches.get'),
			list: op('projects.branches.list'),
			replace: op('projects.branches.replace'),
		},
		branchesMerge: {
			create: op('projects.branchesMerge.create'),
		},
		comments: {
			list: op('projects.comments.list'),
		},
		contributors: {
			create: op('projects.contributors.create'),
			delete: op('projects.contributors.delete'),
			get: op('projects.contributors.get'),
			list: op('projects.contributors.list'),
			replace: op('projects.contributors.replace'),
		},
		contributorsImport: {
			create: op('projects.contributorsImport.create'),
			deleteAll: op('projects.contributorsImport.deleteAll'),
		},
		contributorsJobs: {
			get: op('projects.contributorsJobs.get'),
		},
		contributorsMe: {
			get: op('projects.contributorsMe.get'),
		},
		create: op('projects.create'),
		customTranslationStatuses: {
			create: op('projects.customTranslationStatuses.create'),
			delete: op('projects.customTranslationStatuses.delete'),
			get: op('projects.customTranslationStatuses.get'),
			list: op('projects.customTranslationStatuses.list'),
			replace: op('projects.customTranslationStatuses.replace'),
		},
		customTranslationStatusesColors: {
			get: op('projects.customTranslationStatusesColors.get'),
		},
		delete: op('projects.delete'),
		empty: {
			replace: op('projects.empty.replace'),
		},
		files: {
			delete: op('projects.files.delete'),
			list: op('projects.files.list'),
		},
		filesAsyncDownload: {
			create: op('projects.filesAsyncDownload.create'),
		},
		filesDownload: {
			create: op('projects.filesDownload.create'),
		},
		filesUpload: {
			create: op('projects.filesUpload.create'),
		},
		get: op('projects.get'),
		glossaryTerms: {
			create: op('projects.glossaryTerms.create'),
			deleteMany: op('projects.glossaryTerms.deleteMany'),
			get: op('projects.glossaryTerms.get'),
			list: op('projects.glossaryTerms.list'),
			replace: op('projects.glossaryTerms.replace'),
		},
		keys: {
			create: op('projects.keys.create'),
			delete: op('projects.keys.delete'),
			deleteMany: op('projects.keys.deleteMany'),
			get: op('projects.keys.get'),
			list: op('projects.keys.list'),
			replace: op('projects.keys.replace'),
			updateMany: op('projects.keys.updateMany'),
		},
		keysComments: {
			create: op('projects.keysComments.create'),
			delete: op('projects.keysComments.delete'),
			get: op('projects.keysComments.get'),
			list: op('projects.keysComments.list'),
		},
		keysSegments: {
			get: op('projects.keysSegments.get'),
			list: op('projects.keysSegments.list'),
			replace: op('projects.keysSegments.replace'),
		},
		languages: {
			create: op('projects.languages.create'),
			delete: op('projects.languages.delete'),
			get: op('projects.languages.get'),
			list: op('projects.languages.list'),
			replace: op('projects.languages.replace'),
		},
		list: op('projects.list'),
		processes: {
			get: op('projects.processes.get'),
			list: op('projects.processes.list'),
		},
		replace: op('projects.replace'),
		screenshots: {
			create: op('projects.screenshots.create'),
			delete: op('projects.screenshots.delete'),
			get: op('projects.screenshots.get'),
			list: op('projects.screenshots.list'),
			replace: op('projects.screenshots.replace'),
		},
		snapshots: {
			create: op('projects.snapshots.create'),
			delete: op('projects.snapshots.delete'),
			list: op('projects.snapshots.list'),
			restore: op('projects.snapshots.restore'),
		},
		tasks: {
			create: op('projects.tasks.create'),
			delete: op('projects.tasks.delete'),
			get: op('projects.tasks.get'),
			list: op('projects.tasks.list'),
			replace: op('projects.tasks.replace'),
		},
		tasksEditMetrics: {
			get: op('projects.tasksEditMetrics.get'),
		},
		tasksEditMetricsKeys: {
			list: op('projects.tasksEditMetricsKeys.list'),
		},
		tasksUsageMetrics: {
			get: op('projects.tasksUsageMetrics.get'),
		},
		tokens: {
			create: op('projects.tokens.create'),
		},
		translations: {
			get: op('projects.translations.get'),
			list: op('projects.translations.list'),
			replace: op('projects.translations.replace'),
		},
		webhooks: {
			create: op('projects.webhooks.create'),
			delete: op('projects.webhooks.delete'),
			get: op('projects.webhooks.get'),
			list: op('projects.webhooks.list'),
			replace: op('projects.webhooks.replace'),
		},
		webhooksSecretRegenerate: {
			update: op('projects.webhooksSecretRegenerate.update'),
		},
	},
	system: {
		languages: {
			list: op('system.languages.list'),
		},
	},
	teams: {
		billingDetails: {
			create: op('teams.billingDetails.create'),
			get: op('teams.billingDetails.get'),
			replace: op('teams.billingDetails.replace'),
		},
		get: op('teams.get'),
		groups: {
			create: op('teams.groups.create'),
			delete: op('teams.groups.delete'),
			get: op('teams.groups.get'),
			list: op('teams.groups.list'),
			replace: op('teams.groups.replace'),
		},
		groupsMembersAdd: {
			replace: op('teams.groupsMembersAdd.replace'),
		},
		groupsMembersRemove: {
			replace: op('teams.groupsMembersRemove.replace'),
		},
		groupsProjectsAdd: {
			replace: op('teams.groupsProjectsAdd.replace'),
		},
		groupsProjectsRemove: {
			replace: op('teams.groupsProjectsRemove.replace'),
		},
		list: op('teams.list'),
		orders: {
			create: op('teams.orders.create'),
			get: op('teams.orders.get'),
			list: op('teams.orders.list'),
		},
		projectsWorkflowRuns: {
			get: op('teams.projectsWorkflowRuns.get'),
			list: op('teams.projectsWorkflowRuns.list'),
		},
		projectsWorkflows: {
			get: op('teams.projectsWorkflows.get'),
			list: op('teams.projectsWorkflows.list'),
		},
		projectsWorkflowsActions: {
			run: op('teams.projectsWorkflowsActions.run'),
		},
		roles: {
			list: op('teams.roles.list'),
		},
		translationProviders: {
			get: op('teams.translationProviders.get'),
			list: op('teams.translationProviders.list'),
		},
		users: {
			delete: op('teams.users.delete'),
			get: op('teams.users.get'),
			list: op('teams.users.list'),
			replace: op('teams.users.replace'),
		},
	},
	users: {
		get: op('users.get'),
	},
} as const;

export const lokaliseEndpointSchemas = {
	'paymentCards.create': lokaliseSchemaEntry('paymentCards.create'),
	'paymentCards.delete': lokaliseSchemaEntry('paymentCards.delete'),
	'paymentCards.get': lokaliseSchemaEntry('paymentCards.get'),
	'paymentCards.list': lokaliseSchemaEntry('paymentCards.list'),
	'projects.branches.create': lokaliseSchemaEntry('projects.branches.create'),
	'projects.branches.delete': lokaliseSchemaEntry('projects.branches.delete'),
	'projects.branches.get': lokaliseSchemaEntry('projects.branches.get'),
	'projects.branches.list': lokaliseSchemaEntry('projects.branches.list'),
	'projects.branches.replace': lokaliseSchemaEntry('projects.branches.replace'),
	'projects.branchesMerge.create': lokaliseSchemaEntry(
		'projects.branchesMerge.create',
	),
	'projects.comments.list': lokaliseSchemaEntry('projects.comments.list'),
	'projects.contributors.create': lokaliseSchemaEntry(
		'projects.contributors.create',
	),
	'projects.contributors.delete': lokaliseSchemaEntry(
		'projects.contributors.delete',
	),
	'projects.contributors.get': lokaliseSchemaEntry('projects.contributors.get'),
	'projects.contributors.list': lokaliseSchemaEntry(
		'projects.contributors.list',
	),
	'projects.contributors.replace': lokaliseSchemaEntry(
		'projects.contributors.replace',
	),
	'projects.contributorsImport.create': lokaliseSchemaEntry(
		'projects.contributorsImport.create',
	),
	'projects.contributorsImport.deleteAll': lokaliseSchemaEntry(
		'projects.contributorsImport.deleteAll',
	),
	'projects.contributorsJobs.get': lokaliseSchemaEntry(
		'projects.contributorsJobs.get',
	),
	'projects.contributorsMe.get': lokaliseSchemaEntry(
		'projects.contributorsMe.get',
	),
	'projects.create': lokaliseSchemaEntry('projects.create'),
	'projects.customTranslationStatuses.create': lokaliseSchemaEntry(
		'projects.customTranslationStatuses.create',
	),
	'projects.customTranslationStatuses.delete': lokaliseSchemaEntry(
		'projects.customTranslationStatuses.delete',
	),
	'projects.customTranslationStatuses.get': lokaliseSchemaEntry(
		'projects.customTranslationStatuses.get',
	),
	'projects.customTranslationStatuses.list': lokaliseSchemaEntry(
		'projects.customTranslationStatuses.list',
	),
	'projects.customTranslationStatuses.replace': lokaliseSchemaEntry(
		'projects.customTranslationStatuses.replace',
	),
	'projects.customTranslationStatusesColors.get': lokaliseSchemaEntry(
		'projects.customTranslationStatusesColors.get',
	),
	'projects.delete': lokaliseSchemaEntry('projects.delete'),
	'projects.empty.replace': lokaliseSchemaEntry('projects.empty.replace'),
	'projects.files.delete': lokaliseSchemaEntry('projects.files.delete'),
	'projects.files.list': lokaliseSchemaEntry('projects.files.list'),
	'projects.filesAsyncDownload.create': lokaliseSchemaEntry(
		'projects.filesAsyncDownload.create',
	),
	'projects.filesDownload.create': lokaliseSchemaEntry(
		'projects.filesDownload.create',
	),
	'projects.filesUpload.create': lokaliseSchemaEntry(
		'projects.filesUpload.create',
	),
	'projects.get': lokaliseSchemaEntry('projects.get'),
	'projects.glossaryTerms.create': lokaliseSchemaEntry(
		'projects.glossaryTerms.create',
	),
	'projects.glossaryTerms.deleteMany': lokaliseSchemaEntry(
		'projects.glossaryTerms.deleteMany',
	),
	'projects.glossaryTerms.get': lokaliseSchemaEntry(
		'projects.glossaryTerms.get',
	),
	'projects.glossaryTerms.list': lokaliseSchemaEntry(
		'projects.glossaryTerms.list',
	),
	'projects.glossaryTerms.replace': lokaliseSchemaEntry(
		'projects.glossaryTerms.replace',
	),
	'projects.keys.create': lokaliseSchemaEntry('projects.keys.create'),
	'projects.keys.delete': lokaliseSchemaEntry('projects.keys.delete'),
	'projects.keys.deleteMany': lokaliseSchemaEntry('projects.keys.deleteMany'),
	'projects.keys.get': lokaliseSchemaEntry('projects.keys.get'),
	'projects.keys.list': lokaliseSchemaEntry('projects.keys.list'),
	'projects.keys.replace': lokaliseSchemaEntry('projects.keys.replace'),
	'projects.keys.updateMany': lokaliseSchemaEntry('projects.keys.updateMany'),
	'projects.keysComments.create': lokaliseSchemaEntry(
		'projects.keysComments.create',
	),
	'projects.keysComments.delete': lokaliseSchemaEntry(
		'projects.keysComments.delete',
	),
	'projects.keysComments.get': lokaliseSchemaEntry('projects.keysComments.get'),
	'projects.keysComments.list': lokaliseSchemaEntry(
		'projects.keysComments.list',
	),
	'projects.keysSegments.get': lokaliseSchemaEntry('projects.keysSegments.get'),
	'projects.keysSegments.list': lokaliseSchemaEntry(
		'projects.keysSegments.list',
	),
	'projects.keysSegments.replace': lokaliseSchemaEntry(
		'projects.keysSegments.replace',
	),
	'projects.languages.create': lokaliseSchemaEntry('projects.languages.create'),
	'projects.languages.delete': lokaliseSchemaEntry('projects.languages.delete'),
	'projects.languages.get': lokaliseSchemaEntry('projects.languages.get'),
	'projects.languages.list': lokaliseSchemaEntry('projects.languages.list'),
	'projects.languages.replace': lokaliseSchemaEntry(
		'projects.languages.replace',
	),
	'projects.list': lokaliseSchemaEntry('projects.list'),
	'projects.processes.get': lokaliseSchemaEntry('projects.processes.get'),
	'projects.processes.list': lokaliseSchemaEntry('projects.processes.list'),
	'projects.replace': lokaliseSchemaEntry('projects.replace'),
	'projects.screenshots.create': lokaliseSchemaEntry(
		'projects.screenshots.create',
	),
	'projects.screenshots.delete': lokaliseSchemaEntry(
		'projects.screenshots.delete',
	),
	'projects.screenshots.get': lokaliseSchemaEntry('projects.screenshots.get'),
	'projects.screenshots.list': lokaliseSchemaEntry('projects.screenshots.list'),
	'projects.screenshots.replace': lokaliseSchemaEntry(
		'projects.screenshots.replace',
	),
	'projects.snapshots.create': lokaliseSchemaEntry('projects.snapshots.create'),
	'projects.snapshots.delete': lokaliseSchemaEntry('projects.snapshots.delete'),
	'projects.snapshots.list': lokaliseSchemaEntry('projects.snapshots.list'),
	'projects.snapshots.restore': lokaliseSchemaEntry(
		'projects.snapshots.restore',
	),
	'projects.tasks.create': lokaliseSchemaEntry('projects.tasks.create'),
	'projects.tasks.delete': lokaliseSchemaEntry('projects.tasks.delete'),
	'projects.tasks.get': lokaliseSchemaEntry('projects.tasks.get'),
	'projects.tasks.list': lokaliseSchemaEntry('projects.tasks.list'),
	'projects.tasks.replace': lokaliseSchemaEntry('projects.tasks.replace'),
	'projects.tasksEditMetrics.get': lokaliseSchemaEntry(
		'projects.tasksEditMetrics.get',
	),
	'projects.tasksEditMetricsKeys.list': lokaliseSchemaEntry(
		'projects.tasksEditMetricsKeys.list',
	),
	'projects.tasksUsageMetrics.get': lokaliseSchemaEntry(
		'projects.tasksUsageMetrics.get',
	),
	'projects.tokens.create': lokaliseSchemaEntry('projects.tokens.create'),
	'projects.translations.get': lokaliseSchemaEntry('projects.translations.get'),
	'projects.translations.list': lokaliseSchemaEntry(
		'projects.translations.list',
	),
	'projects.translations.replace': lokaliseSchemaEntry(
		'projects.translations.replace',
	),
	'projects.webhooks.create': lokaliseSchemaEntry('projects.webhooks.create'),
	'projects.webhooks.delete': lokaliseSchemaEntry('projects.webhooks.delete'),
	'projects.webhooks.get': lokaliseSchemaEntry('projects.webhooks.get'),
	'projects.webhooks.list': lokaliseSchemaEntry('projects.webhooks.list'),
	'projects.webhooks.replace': lokaliseSchemaEntry('projects.webhooks.replace'),
	'projects.webhooksSecretRegenerate.update': lokaliseSchemaEntry(
		'projects.webhooksSecretRegenerate.update',
	),
	'system.languages.list': lokaliseSchemaEntry('system.languages.list'),
	'teams.billingDetails.create': lokaliseSchemaEntry(
		'teams.billingDetails.create',
	),
	'teams.billingDetails.get': lokaliseSchemaEntry('teams.billingDetails.get'),
	'teams.billingDetails.replace': lokaliseSchemaEntry(
		'teams.billingDetails.replace',
	),
	'teams.get': lokaliseSchemaEntry('teams.get'),
	'teams.groups.create': lokaliseSchemaEntry('teams.groups.create'),
	'teams.groups.delete': lokaliseSchemaEntry('teams.groups.delete'),
	'teams.groups.get': lokaliseSchemaEntry('teams.groups.get'),
	'teams.groups.list': lokaliseSchemaEntry('teams.groups.list'),
	'teams.groups.replace': lokaliseSchemaEntry('teams.groups.replace'),
	'teams.groupsMembersAdd.replace': lokaliseSchemaEntry(
		'teams.groupsMembersAdd.replace',
	),
	'teams.groupsMembersRemove.replace': lokaliseSchemaEntry(
		'teams.groupsMembersRemove.replace',
	),
	'teams.groupsProjectsAdd.replace': lokaliseSchemaEntry(
		'teams.groupsProjectsAdd.replace',
	),
	'teams.groupsProjectsRemove.replace': lokaliseSchemaEntry(
		'teams.groupsProjectsRemove.replace',
	),
	'teams.list': lokaliseSchemaEntry('teams.list'),
	'teams.orders.create': lokaliseSchemaEntry('teams.orders.create'),
	'teams.orders.get': lokaliseSchemaEntry('teams.orders.get'),
	'teams.orders.list': lokaliseSchemaEntry('teams.orders.list'),
	'teams.projectsWorkflowRuns.get': lokaliseSchemaEntry(
		'teams.projectsWorkflowRuns.get',
	),
	'teams.projectsWorkflowRuns.list': lokaliseSchemaEntry(
		'teams.projectsWorkflowRuns.list',
	),
	'teams.projectsWorkflows.get': lokaliseSchemaEntry(
		'teams.projectsWorkflows.get',
	),
	'teams.projectsWorkflows.list': lokaliseSchemaEntry(
		'teams.projectsWorkflows.list',
	),
	'teams.projectsWorkflowsActions.run': lokaliseSchemaEntry(
		'teams.projectsWorkflowsActions.run',
	),
	'teams.roles.list': lokaliseSchemaEntry('teams.roles.list'),
	'teams.translationProviders.get': lokaliseSchemaEntry(
		'teams.translationProviders.get',
	),
	'teams.translationProviders.list': lokaliseSchemaEntry(
		'teams.translationProviders.list',
	),
	'teams.users.delete': lokaliseSchemaEntry('teams.users.delete'),
	'teams.users.get': lokaliseSchemaEntry('teams.users.get'),
	'teams.users.list': lokaliseSchemaEntry('teams.users.list'),
	'teams.users.replace': lokaliseSchemaEntry('teams.users.replace'),
	'users.get': lokaliseSchemaEntry('users.get'),
} satisfies RequiredPluginEndpointSchemas<typeof lokaliseEndpointsNested>;

export const lokaliseEndpointMeta = {
	'paymentCards.create': {
		riskLevel: 'write',
		description: 'Create a card (POST /payment_cards).',
	},
	'paymentCards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a card (DELETE /payment_cards/{card_id}).',
	},
	'paymentCards.get': {
		riskLevel: 'read',
		description: 'Retrieve a card (GET /payment_cards/{card_id}).',
	},
	'paymentCards.list': {
		riskLevel: 'read',
		description: 'List all cards (GET /payment_cards).',
	},
	'projects.branches.create': {
		riskLevel: 'write',
		description: 'Create a branch (POST /projects/{project_id}/branches).',
	},
	'projects.branches.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a branch (DELETE /projects/{project_id}/branches/{branch_id}).',
	},
	'projects.branches.get': {
		riskLevel: 'read',
		description:
			'Retrieve a branch (GET /projects/{project_id}/branches/{branch_id}).',
	},
	'projects.branches.list': {
		riskLevel: 'read',
		description: 'List all branches (GET /projects/{project_id}/branches).',
	},
	'projects.branches.replace': {
		riskLevel: 'write',
		description:
			'Update a branch (PUT /projects/{project_id}/branches/{branch_id}).',
	},
	'projects.branchesMerge.create': {
		riskLevel: 'destructive',
		description:
			'Merge a branch (POST /projects/{project_id}/branches/{branch_id}/merge).',
	},
	'projects.comments.list': {
		riskLevel: 'read',
		description: 'List project comments.',
	},
	'projects.contributors.create': {
		riskLevel: 'write',
		description:
			'Create contributors (POST /projects/{project_id}/contributors).',
	},
	'projects.contributors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contributor.',
	},
	'projects.contributors.get': {
		riskLevel: 'read',
		description: 'Retrieve a contributor.',
	},
	'projects.contributors.list': {
		riskLevel: 'read',
		description: 'List all contributors.',
	},
	'projects.contributors.replace': {
		riskLevel: 'write',
		description: 'Update a contributor.',
	},
	'projects.contributorsImport.create': {
		riskLevel: 'write',
		description:
			'Import contributors (POST /projects/{project_id}/contributors/import).',
	},
	'projects.contributorsImport.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete all contributors.',
	},
	'projects.contributorsJobs.get': {
		riskLevel: 'read',
		description: 'Get bulk deletion job status.',
	},
	'projects.contributorsMe.get': {
		riskLevel: 'read',
		description: 'Retrieve a contributor representing user sending a query.',
	},
	'projects.create': {
		riskLevel: 'write',
		description: 'Create a project (POST /projects).',
	},
	'projects.customTranslationStatuses.create': {
		riskLevel: 'write',
		description:
			'Create a status (POST /projects/{project_id}/custom_translation_statuses).',
	},
	'projects.customTranslationStatuses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a status (DELETE /projects/{project_id}/custom_translation_statuses/{status_id}).',
	},
	'projects.customTranslationStatuses.get': {
		riskLevel: 'read',
		description:
			'Retrieve a status (GET /projects/{project_id}/custom_translation_statuses/{status_id}).',
	},
	'projects.customTranslationStatuses.list': {
		riskLevel: 'read',
		description:
			'List all statuses (GET /projects/{project_id}/custom_translation_statuses).',
	},
	'projects.customTranslationStatuses.replace': {
		riskLevel: 'write',
		description:
			'Update a status (PUT /projects/{project_id}/custom_translation_statuses/{status_id}).',
	},
	'projects.customTranslationStatusesColors.get': {
		riskLevel: 'read',
		description: 'Retrieve available colors.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a project (DELETE /projects/{project_id}).',
	},
	'projects.empty.replace': {
		riskLevel: 'destructive',
		description: 'Empty a project (PUT /projects/{project_id}/empty).',
	},
	'projects.files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a file (DELETE /projects/{project_id}/files/{file_id}).',
	},
	'projects.files.list': {
		riskLevel: 'read',
		description: 'List all files (GET /projects/{project_id}/files).',
	},
	'projects.filesAsyncDownload.create': {
		riskLevel: 'write',
		description: 'Download files (Async).',
	},
	'projects.filesDownload.create': {
		riskLevel: 'write',
		description: 'Download files (POST /projects/{project_id}/files/download).',
	},
	'projects.filesUpload.create': {
		riskLevel: 'destructive',
		description: 'Upload a file (POST /projects/{project_id}/files/upload).',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Retrieve a project (GET /projects/{project_id}).',
	},
	'projects.glossaryTerms.create': {
		riskLevel: 'write',
		description: 'Create glossary terms.',
	},
	'projects.glossaryTerms.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete glossary terms.',
	},
	'projects.glossaryTerms.get': {
		riskLevel: 'read',
		description: 'Retrieve a glossary term.',
	},
	'projects.glossaryTerms.list': {
		riskLevel: 'read',
		description:
			'List glossary terms (GET /projects/{project_id}/glossary-terms).',
	},
	'projects.glossaryTerms.replace': {
		riskLevel: 'write',
		description: 'Update glossary terms.',
	},
	'projects.keys.create': {
		riskLevel: 'write',
		description: 'Create keys (POST /projects/{project_id}/keys).',
	},
	'projects.keys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a key (DELETE /projects/{project_id}/keys/{key_id}).',
	},
	'projects.keys.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete multiple keys.',
	},
	'projects.keys.get': {
		riskLevel: 'read',
		description: 'Retrieve a key (GET /projects/{project_id}/keys/{key_id}).',
	},
	'projects.keys.list': {
		riskLevel: 'read',
		description: 'List all keys (GET /projects/{project_id}/keys).',
	},
	'projects.keys.replace': {
		riskLevel: 'write',
		description: 'Update a key (PUT /projects/{project_id}/keys/{key_id}).',
	},
	'projects.keys.updateMany': {
		riskLevel: 'write',
		description: 'Multi-update (PUT /projects/{project_id}/keys).',
	},
	'projects.keysComments.create': {
		riskLevel: 'write',
		description:
			'Create comments (POST /projects/{project_id}/keys/{key_id}/comments).',
	},
	'projects.keysComments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a comment (DELETE /projects/{project_id}/keys/{key_id}/comments/{comment_id}).',
	},
	'projects.keysComments.get': {
		riskLevel: 'read',
		description:
			'Retrieve a comment (GET /projects/{project_id}/keys/{key_id}/comments/{comment_id}).',
	},
	'projects.keysComments.list': {
		riskLevel: 'read',
		description:
			'List key comments (GET /projects/{project_id}/keys/{key_id}/comments).',
	},
	'projects.keysSegments.get': {
		riskLevel: 'read',
		description: 'Retrieve a segment for key language.',
	},
	'projects.keysSegments.list': {
		riskLevel: 'read',
		description: 'List all segments for key language.',
	},
	'projects.keysSegments.replace': {
		riskLevel: 'write',
		description:
			'Update a segment (PUT /projects/{project_id}/keys/{key_id}/segments/{language_iso}/{segment_number}).',
	},
	'projects.languages.create': {
		riskLevel: 'write',
		description: 'Create languages (POST /projects/{project_id}/languages).',
	},
	'projects.languages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a language (DELETE /projects/{project_id}/languages/{lang_id}).',
	},
	'projects.languages.get': {
		riskLevel: 'read',
		description:
			'Retrieve a language (GET /projects/{project_id}/languages/{lang_id}).',
	},
	'projects.languages.list': {
		riskLevel: 'read',
		description: 'List project languages.',
	},
	'projects.languages.replace': {
		riskLevel: 'write',
		description:
			'Update a language (PUT /projects/{project_id}/languages/{lang_id}).',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'List all projects (GET /projects).',
	},
	'projects.processes.get': {
		riskLevel: 'read',
		description:
			'Retrieve a process (GET /projects/{project_id}/processes/{process_id}).',
	},
	'projects.processes.list': {
		riskLevel: 'read',
		description: 'List all processes (GET /projects/{project_id}/processes).',
	},
	'projects.replace': {
		riskLevel: 'write',
		description: 'Update a project (PUT /projects/{project_id}).',
	},
	'projects.screenshots.create': {
		riskLevel: 'write',
		description:
			'Create screenshots (POST /projects/{project_id}/screenshots).',
	},
	'projects.screenshots.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a screenshot (DELETE /projects/{project_id}/screenshots/{screenshot_id}).',
	},
	'projects.screenshots.get': {
		riskLevel: 'read',
		description: 'Retrieve a screenshot.',
	},
	'projects.screenshots.list': {
		riskLevel: 'read',
		description: 'List all screenshots.',
	},
	'projects.screenshots.replace': {
		riskLevel: 'write',
		description:
			'Update a screenshot (PUT /projects/{project_id}/screenshots/{screenshot_id}).',
	},
	'projects.snapshots.create': {
		riskLevel: 'write',
		description: 'Create a snapshot (POST /projects/{project_id}/snapshots).',
	},
	'projects.snapshots.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a snapshot (DELETE /projects/{project_id}/snapshots/{snapshot_id}).',
	},
	'projects.snapshots.list': {
		riskLevel: 'read',
		description: 'List all snapshots (GET /projects/{project_id}/snapshots).',
	},
	'projects.snapshots.restore': {
		riskLevel: 'destructive',
		description:
			'Restore a snapshot (POST /projects/{project_id}/snapshots/{snapshot_id}).',
	},
	'projects.tasks.create': {
		riskLevel: 'destructive',
		description: 'Create a task (POST /projects/{project_id}/tasks).',
	},
	'projects.tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a task (DELETE /projects/{project_id}/tasks/{task_id}).',
	},
	'projects.tasks.get': {
		riskLevel: 'read',
		description:
			'Retrieve a task (GET /projects/{project_id}/tasks/{task_id}).',
	},
	'projects.tasks.list': {
		riskLevel: 'read',
		description: 'List all tasks (GET /projects/{project_id}/tasks).',
	},
	'projects.tasks.replace': {
		riskLevel: 'destructive',
		description: 'Update a task (PUT /projects/{project_id}/tasks/{task_id}).',
	},
	'projects.tasksEditMetrics.get': {
		riskLevel: 'read',
		description: 'Retrieve task edit metrics.',
	},
	'projects.tasksEditMetricsKeys.list': {
		riskLevel: 'read',
		description: 'Retrieve task edit metrics by key.',
	},
	'projects.tasksUsageMetrics.get': {
		riskLevel: 'read',
		description: 'Retrieve task usage metrics.',
	},
	'projects.tokens.create': {
		riskLevel: 'write',
		description: 'Create a service JWT token.',
	},
	'projects.translations.get': {
		riskLevel: 'read',
		description: 'Retrieve a translation.',
	},
	'projects.translations.list': {
		riskLevel: 'read',
		description: 'List all translations.',
	},
	'projects.translations.replace': {
		riskLevel: 'write',
		description: 'Update a translation.',
	},
	'projects.webhooks.create': {
		riskLevel: 'write',
		description: 'Create a webhook (POST /projects/{project_id}/webhooks).',
	},
	'projects.webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a webhook (DELETE /projects/{project_id}/webhooks/{webhook_id}).',
	},
	'projects.webhooks.get': {
		riskLevel: 'read',
		description:
			'Retrieve a webhook (GET /projects/{project_id}/webhooks/{webhook_id}).',
	},
	'projects.webhooks.list': {
		riskLevel: 'read',
		description: 'List all webhooks (GET /projects/{project_id}/webhooks).',
	},
	'projects.webhooks.replace': {
		riskLevel: 'write',
		description:
			'Update a webhook (PUT /projects/{project_id}/webhooks/{webhook_id}).',
	},
	'projects.webhooksSecretRegenerate.update': {
		riskLevel: 'destructive',
		description: 'Regenerate a webhook secret.',
	},
	'system.languages.list': {
		riskLevel: 'read',
		description: 'List system languages.',
	},
	'teams.billingDetails.create': {
		riskLevel: 'write',
		description: 'Create team user billing details.',
	},
	'teams.billingDetails.get': {
		riskLevel: 'read',
		description: 'Retrieve team user billing details.',
	},
	'teams.billingDetails.replace': {
		riskLevel: 'write',
		description: 'Update team user billing details.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Get team details (GET /teams/{team_id}).',
	},
	'teams.groups.create': {
		riskLevel: 'write',
		description: 'Create a group (POST /teams/{team_id}/groups).',
	},
	'teams.groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a group (DELETE /teams/{team_id}/groups/{group_id}).',
	},
	'teams.groups.get': {
		riskLevel: 'read',
		description: 'Retrieve a group (GET /teams/{team_id}/groups/{group_id}).',
	},
	'teams.groups.list': {
		riskLevel: 'read',
		description: 'List all groups (GET /teams/{team_id}/groups).',
	},
	'teams.groups.replace': {
		riskLevel: 'write',
		description: 'Update a group (PUT /teams/{team_id}/groups/{group_id}).',
	},
	'teams.groupsMembersAdd.replace': {
		riskLevel: 'write',
		description: 'Add members to group.',
	},
	'teams.groupsMembersRemove.replace': {
		riskLevel: 'write',
		description: 'Remove members from group.',
	},
	'teams.groupsProjectsAdd.replace': {
		riskLevel: 'write',
		description: 'Add projects to group.',
	},
	'teams.groupsProjectsRemove.replace': {
		riskLevel: 'write',
		description: 'Remove projects from group.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'List all teams (GET /teams).',
	},
	'teams.orders.create': {
		riskLevel: 'destructive',
		description: 'Create an order (POST /teams/{team_id}/orders).',
	},
	'teams.orders.get': {
		riskLevel: 'read',
		description: 'Retrieve an order (GET /teams/{team_id}/orders/{order_id}).',
	},
	'teams.orders.list': {
		riskLevel: 'read',
		description: 'List all orders (GET /teams/{team_id}/orders).',
	},
	'teams.projectsWorkflowRuns.get': {
		riskLevel: 'read',
		description:
			'Get workflow run (GET /v1/teams/{teamId}/projects/{projectId}/workflow-runs/{runId}).',
	},
	'teams.projectsWorkflowRuns.list': {
		riskLevel: 'read',
		description:
			'List workflow runs (GET /v1/teams/{teamId}/projects/{projectId}/workflow-runs).',
	},
	'teams.projectsWorkflows.get': {
		riskLevel: 'read',
		description:
			'Get workflow (GET /v1/teams/{teamId}/projects/{projectId}/workflows/{workflowId}).',
	},
	'teams.projectsWorkflows.list': {
		riskLevel: 'read',
		description:
			'List workflows (GET /v1/teams/{teamId}/projects/{projectId}/workflows).',
	},
	'teams.projectsWorkflowsActions.run': {
		riskLevel: 'destructive',
		description: 'Start a workflow run.',
	},
	'teams.roles.list': {
		riskLevel: 'read',
		description: 'List all permission templates for particular team.',
	},
	'teams.translationProviders.get': {
		riskLevel: 'read',
		description:
			'Retrieve a provider (GET /teams/{team_id}/translation_providers/{provider_id}).',
	},
	'teams.translationProviders.list': {
		riskLevel: 'read',
		description:
			'List all providers (GET /teams/{team_id}/translation_providers).',
	},
	'teams.users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a team user (DELETE /teams/{team_id}/users/{user_id}).',
	},
	'teams.users.get': {
		riskLevel: 'read',
		description: 'Retrieve a team user.',
	},
	'teams.users.list': {
		riskLevel: 'read',
		description: 'List all team users (GET /teams/{team_id}/users).',
	},
	'teams.users.replace': {
		riskLevel: 'write',
		description: 'Update a team user (PUT /teams/{team_id}/users/{user_id}).',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieve a basic user data.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof lokaliseEndpointsNested>;
