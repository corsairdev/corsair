// Generated with endpoints/operation-types.ts from OpnForm's OpenAPI spec:
// one entry per operation in opnform-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { opnformSchemaEntry } from './openapi-schema';
import { createOpnFormOperation as op } from './operations';

export const opnformEndpointsNested = {
	forms: {
		create: op('forms.create'),
		delete: op('forms.delete'),
		get: op('forms.get'),
		listByWorkspace: op('forms.listByWorkspace'),
		update: op('forms.update'),
	},
	integrationEvents: {
		list: op('integrationEvents.list'),
		retry: op('integrationEvents.retry'),
	},
	integrations: {
		createWebhook: op('integrations.createWebhook'),
		delete: op('integrations.delete'),
		list: op('integrations.list'),
		updateWebhook: op('integrations.updateWebhook'),
	},
	invites: {
		cancel: op('invites.cancel'),
		list: op('invites.list'),
		resend: op('invites.resend'),
	},
	members: {
		add: op('members.add'),
		leave: op('members.leave'),
		list: op('members.list'),
		remove: op('members.remove'),
		updateRole: op('members.updateRole'),
	},
	submissions: {
		create: op('submissions.create'),
		delete: op('submissions.delete'),
		export: op('submissions.export'),
		get: op('submissions.get'),
		getExport: op('submissions.getExport'),
		list: op('submissions.list'),
		update: op('submissions.update'),
	},
	workspaces: {
		create: op('workspaces.create'),
		delete: op('workspaces.delete'),
		list: op('workspaces.list'),
		update: op('workspaces.update'),
	},
} as const;

export const opnformEndpointSchemas = {
	'forms.create': opnformSchemaEntry('forms.create'),
	'forms.delete': opnformSchemaEntry('forms.delete'),
	'forms.get': opnformSchemaEntry('forms.get'),
	'forms.listByWorkspace': opnformSchemaEntry('forms.listByWorkspace'),
	'forms.update': opnformSchemaEntry('forms.update'),
	'integrationEvents.list': opnformSchemaEntry('integrationEvents.list'),
	'integrationEvents.retry': opnformSchemaEntry('integrationEvents.retry'),
	'integrations.createWebhook': opnformSchemaEntry(
		'integrations.createWebhook',
	),
	'integrations.delete': opnformSchemaEntry('integrations.delete'),
	'integrations.list': opnformSchemaEntry('integrations.list'),
	'integrations.updateWebhook': opnformSchemaEntry(
		'integrations.updateWebhook',
	),
	'invites.cancel': opnformSchemaEntry('invites.cancel'),
	'invites.list': opnformSchemaEntry('invites.list'),
	'invites.resend': opnformSchemaEntry('invites.resend'),
	'members.add': opnformSchemaEntry('members.add'),
	'members.leave': opnformSchemaEntry('members.leave'),
	'members.list': opnformSchemaEntry('members.list'),
	'members.remove': opnformSchemaEntry('members.remove'),
	'members.updateRole': opnformSchemaEntry('members.updateRole'),
	'submissions.create': opnformSchemaEntry('submissions.create'),
	'submissions.delete': opnformSchemaEntry('submissions.delete'),
	'submissions.export': opnformSchemaEntry('submissions.export'),
	'submissions.get': opnformSchemaEntry('submissions.get'),
	'submissions.getExport': opnformSchemaEntry('submissions.getExport'),
	'submissions.list': opnformSchemaEntry('submissions.list'),
	'submissions.update': opnformSchemaEntry('submissions.update'),
	'workspaces.create': opnformSchemaEntry('workspaces.create'),
	'workspaces.delete': opnformSchemaEntry('workspaces.delete'),
	'workspaces.list': opnformSchemaEntry('workspaces.list'),
	'workspaces.update': opnformSchemaEntry('workspaces.update'),
} satisfies RequiredPluginEndpointSchemas<typeof opnformEndpointsNested>;

export const opnformEndpointMeta = {
	'forms.create': {
		riskLevel: 'destructive',
		description:
			'Create a form with the supplied properties. Public visibility publishes the form immediately.',
	},
	'forms.delete': {
		riskLevel: 'destructive',
		description: 'Delete a form so it is no longer available to respondents.',
	},
	'forms.get': {
		riskLevel: 'read',
		description: 'Fetch the form definition and field IDs by its slug.',
	},
	'forms.listByWorkspace': {
		riskLevel: 'read',
		description:
			'List form summaries in one workspace. Use page and per_page to retrieve additional results.',
	},
	'forms.update': {
		riskLevel: 'destructive',
		description:
			'Replace the form definition and its settings. Updates to a public form are immediately visible to respondents.',
	},
	'integrationEvents.list': {
		riskLevel: 'read',
		description:
			'List recent attempts and retry eligibility for the specified form integration.',
	},
	'integrationEvents.retry': {
		riskLevel: 'destructive',
		description:
			'Retry an eligible failed delivery, sending its submission to the integration destination again.',
	},
	'integrations.createWebhook': {
		riskLevel: 'destructive',
		description:
			'Register a destination for form submissions. The signing secret and optional custom headers come from the account’s stored form configuration.',
	},
	'integrations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the integration from the form and stop further deliveries.',
	},
	'integrations.list': {
		riskLevel: 'read',
		description:
			'List integration IDs, types and statuses for a form without returning webhook credentials.',
	},
	'integrations.updateWebhook': {
		riskLevel: 'destructive',
		description:
			'Replace a webhook’s destination, status and signing settings for future submissions.',
	},
	'invites.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel the pending workspace invitation so it can no longer be accepted.',
	},
	'invites.list': {
		riskLevel: 'read',
		description:
			'List pending and accepted invitations for a workspace where you are an administrator.',
	},
	'invites.resend': {
		riskLevel: 'destructive',
		description:
			'Send another invitation email for a pending workspace invite.',
	},
	'members.add': {
		riskLevel: 'destructive',
		description:
			'Add an existing user or send a workspace invite to the specified email address.',
	},
	'members.leave': {
		riskLevel: 'destructive',
		description:
			'Remove the current user’s membership and access to the workspace.',
	},
	'members.list': {
		riskLevel: 'read',
		description:
			'List the users who belong to the workspace and their current roles.',
	},
	'members.remove': {
		riskLevel: 'destructive',
		description: 'Remove the specified member’s access to the workspace.',
	},
	'members.updateRole': {
		riskLevel: 'destructive',
		description: 'Change the workspace access level of the selected member.',
	},
	'submissions.create': {
		riskLevel: 'destructive',
		description:
			'Send answers to a public form by slug. A completed submission can trigger the form’s integrations.',
	},
	'submissions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an individual form response and the data attached to it.',
	},
	'submissions.export': {
		riskLevel: 'write',
		description:
			'Export selected columns of form responses as CSV. Large exports return a job ID for submissions.getExport.',
	},
	'submissions.get': {
		riskLevel: 'read',
		description:
			'Fetch one response by form and submission ID. Supply attachment_field to retrieve a submitted file without exposing its signed link.',
	},
	'submissions.getExport': {
		riskLevel: 'read',
		description:
			'Check an asynchronous export and optionally download its completed file as data. The private file URL is kept inside the plugin.',
	},
	'submissions.list': {
		riskLevel: 'read',
		description:
			'Page through submissions for a form and optionally filter by search text and completion status.',
	},
	'submissions.update': {
		riskLevel: 'destructive',
		description:
			'Update the answers and timing of a submission. Completed updates can send the form’s configured webhooks.',
	},
	'workspaces.create': {
		riskLevel: 'write',
		description: 'Create a named workspace and optionally set its icon.',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete a workspace, including its forms and their submissions.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description: 'List the workspaces accessible to the personal access token.',
	},
	'workspaces.update': {
		riskLevel: 'write',
		description:
			'Set the workspace name and icon. Omitting the emoji clears the existing icon.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof opnformEndpointsNested>;
