// Generated with endpoints/operation-types.ts from Feathery's OpenAPI spec:
// one entry per operation in feathery-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { featherySchemaEntry } from './openapi-schema';
import { createFeatheryOperation as op } from './operations';

export const featheryEndpointsNested = {
	accounts: {
		get: op('accounts.get'),
		invite: op('accounts.invite'),
		removeMany: op('accounts.removeMany'),
		updateMany: op('accounts.updateMany'),
	},
	computerAgents: {
		getRun: op('computerAgents.getRun'),
		listRuns: op('computerAgents.listRuns'),
	},
	dataHubEntries: {
		act: op('dataHubEntries.act'),
		list: op('dataHubEntries.list'),
	},
	documents: {
		fill: op('documents.fill'),
		list: op('documents.list'),
		uploadMany: op('documents.uploadMany'),
	},
	envelopes: {
		delete: op('envelopes.delete'),
		list: op('envelopes.list'),
	},
	extractionRuns: {
		list: op('extractionRuns.list'),
	},
	extractions: {
		get: op('extractions.get'),
		list: op('extractions.list'),
		run: op('extractions.run'),
	},
	formDefaults: {
		get: op('formDefaults.get'),
		update: op('formDefaults.update'),
	},
	forms: {
		copy: op('forms.copy'),
		create: op('forms.create'),
		delete: op('forms.delete'),
		get: op('forms.get'),
		list: op('forms.list'),
		update: op('forms.update'),
	},
	hiddenFields: {
		create: op('hiddenFields.create'),
		deleteMany: op('hiddenFields.deleteMany'),
		list: op('hiddenFields.list'),
		updateMany: op('hiddenFields.updateMany'),
	},
	logs: {
		listAudit: op('logs.listAudit'),
		listConnectorErrors: op('logs.listConnectorErrors'),
		listEmailIssues: op('logs.listEmailIssues'),
		listExtractionEmails: op('logs.listExtractionEmails'),
		listFormEmails: op('logs.listFormEmails'),
		listQuikRequests: op('logs.listQuikRequests'),
		listWebhookErrors: op('logs.listWebhookErrors'),
	},
	oneTimeLinks: {
		create: op('oneTimeLinks.create'),
		list: op('oneTimeLinks.list'),
		revoke: op('oneTimeLinks.revoke'),
	},
	submissions: {
		exportPdf: op('submissions.exportPdf'),
		list: op('submissions.list'),
		upsert: op('submissions.upsert'),
	},
	users: {
		delete: op('users.delete'),
		ensure: op('users.ensure'),
		getSession: op('users.getSession'),
		list: op('users.list'),
		listEvents: op('users.listEvents'),
		listFields: op('users.listFields'),
	},
	workspaces: {
		create: op('workspaces.create'),
		createForm: op('workspaces.createForm'),
		delete: op('workspaces.delete'),
		get: op('workspaces.get'),
		list: op('workspaces.list'),
		listFormReport: op('workspaces.listFormReport'),
		listSubmissionReport: op('workspaces.listSubmissionReport'),
		update: op('workspaces.update'),
	},
} as const;

export const featheryEndpointSchemas = {
	'accounts.get': featherySchemaEntry('accounts.get'),
	'accounts.invite': featherySchemaEntry('accounts.invite'),
	'accounts.removeMany': featherySchemaEntry('accounts.removeMany'),
	'accounts.updateMany': featherySchemaEntry('accounts.updateMany'),
	'computerAgents.getRun': featherySchemaEntry('computerAgents.getRun'),
	'computerAgents.listRuns': featherySchemaEntry('computerAgents.listRuns'),
	'dataHubEntries.act': featherySchemaEntry('dataHubEntries.act'),
	'dataHubEntries.list': featherySchemaEntry('dataHubEntries.list'),
	'documents.fill': featherySchemaEntry('documents.fill'),
	'documents.list': featherySchemaEntry('documents.list'),
	'documents.uploadMany': featherySchemaEntry('documents.uploadMany'),
	'envelopes.delete': featherySchemaEntry('envelopes.delete'),
	'envelopes.list': featherySchemaEntry('envelopes.list'),
	'extractionRuns.list': featherySchemaEntry('extractionRuns.list'),
	'extractions.get': featherySchemaEntry('extractions.get'),
	'extractions.list': featherySchemaEntry('extractions.list'),
	'extractions.run': featherySchemaEntry('extractions.run'),
	'formDefaults.get': featherySchemaEntry('formDefaults.get'),
	'formDefaults.update': featherySchemaEntry('formDefaults.update'),
	'forms.copy': featherySchemaEntry('forms.copy'),
	'forms.create': featherySchemaEntry('forms.create'),
	'forms.delete': featherySchemaEntry('forms.delete'),
	'forms.get': featherySchemaEntry('forms.get'),
	'forms.list': featherySchemaEntry('forms.list'),
	'forms.update': featherySchemaEntry('forms.update'),
	'hiddenFields.create': featherySchemaEntry('hiddenFields.create'),
	'hiddenFields.deleteMany': featherySchemaEntry('hiddenFields.deleteMany'),
	'hiddenFields.list': featherySchemaEntry('hiddenFields.list'),
	'hiddenFields.updateMany': featherySchemaEntry('hiddenFields.updateMany'),
	'logs.listAudit': featherySchemaEntry('logs.listAudit'),
	'logs.listConnectorErrors': featherySchemaEntry('logs.listConnectorErrors'),
	'logs.listEmailIssues': featherySchemaEntry('logs.listEmailIssues'),
	'logs.listExtractionEmails': featherySchemaEntry('logs.listExtractionEmails'),
	'logs.listFormEmails': featherySchemaEntry('logs.listFormEmails'),
	'logs.listQuikRequests': featherySchemaEntry('logs.listQuikRequests'),
	'logs.listWebhookErrors': featherySchemaEntry('logs.listWebhookErrors'),
	'oneTimeLinks.create': featherySchemaEntry('oneTimeLinks.create'),
	'oneTimeLinks.list': featherySchemaEntry('oneTimeLinks.list'),
	'oneTimeLinks.revoke': featherySchemaEntry('oneTimeLinks.revoke'),
	'submissions.exportPdf': featherySchemaEntry('submissions.exportPdf'),
	'submissions.list': featherySchemaEntry('submissions.list'),
	'submissions.upsert': featherySchemaEntry('submissions.upsert'),
	'users.delete': featherySchemaEntry('users.delete'),
	'users.ensure': featherySchemaEntry('users.ensure'),
	'users.getSession': featherySchemaEntry('users.getSession'),
	'users.list': featherySchemaEntry('users.list'),
	'users.listEvents': featherySchemaEntry('users.listEvents'),
	'users.listFields': featherySchemaEntry('users.listFields'),
	'workspaces.create': featherySchemaEntry('workspaces.create'),
	'workspaces.createForm': featherySchemaEntry('workspaces.createForm'),
	'workspaces.delete': featherySchemaEntry('workspaces.delete'),
	'workspaces.get': featherySchemaEntry('workspaces.get'),
	'workspaces.list': featherySchemaEntry('workspaces.list'),
	'workspaces.listFormReport': featherySchemaEntry('workspaces.listFormReport'),
	'workspaces.listSubmissionReport': featherySchemaEntry(
		'workspaces.listSubmissionReport',
	),
	'workspaces.update': featherySchemaEntry('workspaces.update'),
} satisfies RequiredPluginEndpointSchemas<typeof featheryEndpointsNested>;

export const featheryEndpointMeta = {
	'accounts.get': {
		riskLevel: 'read',
		description: 'Retrieve your Feathery account information.',
	},
	'accounts.invite': {
		riskLevel: 'destructive',
		description: 'Invite new users to your Feathery team.',
	},
	'accounts.removeMany': {
		riskLevel: 'destructive',
		description: 'Remove user from your Feathery team.',
	},
	'accounts.updateMany': {
		riskLevel: 'destructive',
		description: 'Edit a Feathery account.',
	},
	'computerAgents.getRun': {
		riskLevel: 'read',
		description:
			'Retrieve the status and result of a computer agent run, along with the data stored on its user / submission. Poll this endpoint until status is succeeded, failed, or cancelled.',
	},
	'computerAgents.listRuns': {
		riskLevel: 'read',
		description: "List a computer agent's runs, newest first.",
	},
	'dataHubEntries.act': {
		riskLevel: 'destructive',
		description:
			'Create, fetch, update, or delete data hub entries with typed filters and optional relation changes.',
	},
	'dataHubEntries.list': {
		riskLevel: 'read',
		description:
			"List a page of a data hub's entries in the mode (Live/Test) of your API key.",
	},
	'documents.fill': {
		riskLevel: 'destructive',
		description:
			'Fill a document template and optionally send the result to a specified signer.',
	},
	'documents.list': {
		riskLevel: 'read',
		description: 'List document templates uploaded by your team.',
	},
	'documents.uploadMany': {
		riskLevel: 'destructive',
		description:
			'Upload document template files with optional metadata keyed by filename.',
	},
	'envelopes.delete': {
		riskLevel: 'destructive',
		description: 'Delete a specific Feathery document envelope.',
	},
	'envelopes.list': {
		riskLevel: 'read',
		description:
			'List document envelopes that your users have filled out in Feathery. You can find the envelopes corresponding to either a particular document template or a particular submission.',
	},
	'extractionRuns.list': {
		riskLevel: 'read',
		description: 'List runs for a specific AI document extraction.',
	},
	'extractions.get': {
		riskLevel: 'read',
		description:
			'Retrieve full configuration details for a single extraction, including all queries, variants, and active integrations.',
	},
	'extractions.list': {
		riskLevel: 'read',
		description:
			'List all extractions for your organization. Requires the Document Intelligence feature to be enabled on your account.',
	},
	'extractions.run': {
		riskLevel: 'destructive',
		description:
			'Extract data from documents you send to Feathery via API. The extraction must already be defined in your Feathery account, and you must have document intelligence enabled.',
	},
	'formDefaults.get': {
		riskLevel: 'read',
		description:
			'Fetch the form settings your team applies to newly created forms.',
	},
	'formDefaults.update': {
		riskLevel: 'destructive',
		description:
			"Set the form settings your team applies to newly created forms, so you don't have to configure them one form at a time.",
	},
	'forms.copy': {
		riskLevel: 'destructive',
		description: 'Copy a form by its identifier into a form with a new name.',
	},
	'forms.create': {
		riskLevel: 'destructive',
		description:
			'Create a form by copying a template and its integrations, with custom steps, navigation and logic.',
	},
	'forms.delete': {
		riskLevel: 'destructive',
		description: 'Delete a specific form.',
	},
	'forms.get': {
		riskLevel: 'read',
		description: 'Retrieve the schema of a form created in Feathery.',
	},
	'forms.list': {
		riskLevel: 'read',
		description: 'List your Feathery forms.',
	},
	'forms.update': {
		riskLevel: 'destructive',
		description:
			'Change form settings, including publication, webhook destinations, and replacement of code or logic rules.',
	},
	'hiddenFields.create': {
		riskLevel: 'write',
		description:
			'Create multiple hidden fields in your Feathery account by passing an array of field objects. Bulk creation is limited to 100 fields per request.',
	},
	'hiddenFields.deleteMany': {
		riskLevel: 'destructive',
		description: 'Delete one or more hidden fields from your Feathery account.',
	},
	'hiddenFields.list': {
		riskLevel: 'read',
		description: 'List all hidden fields in your Feathery account.',
	},
	'hiddenFields.updateMany': {
		riskLevel: 'destructive',
		description:
			'Edit one or more hidden fields in your Feathery account by passing an array of field objects. Bulk edits are limited to 100 fields per request.',
	},
	'logs.listAudit': {
		riskLevel: 'read',
		description:
			'List audit events. Reuse next_cursor to fetch another page or poll a pending response after the returned retry delay.',
	},
	'logs.listConnectorErrors': {
		riskLevel: 'read',
		description:
			'List all recent response errors from API connector requests triggered from Feathery forms, up to the last week of data.',
	},
	'logs.listEmailIssues': {
		riskLevel: 'read',
		description:
			'List all Bounce and Complaint events that occured when sending emails using Feathery.',
	},
	'logs.listExtractionEmails': {
		riskLevel: 'read',
		description:
			'List emails that triggered an AI extraction and were then forwarded.',
	},
	'logs.listFormEmails': {
		riskLevel: 'read',
		description:
			"List all recent emails sent via Feathery's email integration, up to the last week of data.",
	},
	'logs.listQuikRequests': {
		riskLevel: 'read',
		description:
			'List all recent Quik integration requests and responses triggered from Feathery forms, up to the last week of data.',
	},
	'logs.listWebhookErrors': {
		riskLevel: 'read',
		description:
			'List webhook delivery failures and status metadata without logged request and response contents.',
	},
	'oneTimeLinks.create': {
		riskLevel: 'destructive',
		description:
			'Create a restricted access link for a form submission. The output contains the access URL.',
	},
	'oneTimeLinks.list': {
		riskLevel: 'read',
		description:
			'List one-time link statuses for a form, omitting the credential and URL.',
	},
	'oneTimeLinks.revoke': {
		riskLevel: 'destructive',
		description:
			'Revoke a specific one-time link. The link stops opening its form immediately, and the response returns the link in its final state rather than an empty body. Revoking a link that is already revoked leaves it unchanged.',
	},
	'submissions.exportPdf': {
		riskLevel: 'destructive',
		description:
			'Start a single or bulk PDF export. The approved call returns download URLs that may take time to become available.',
	},
	'submissions.list': {
		riskLevel: 'read',
		description: 'List submission data for a particular form.',
	},
	'submissions.upsert': {
		riskLevel: 'destructive',
		description:
			'Write field data to a submission and optionally mark it complete or generate documents.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		description: 'Delete a specific user.',
	},
	'users.ensure': {
		riskLevel: 'write',
		description:
			'Create, update, or retrieve the information of a specific user.',
	},
	'users.getSession': {
		riskLevel: 'read',
		description:
			'Get form session data for a user, including all forms and their progress.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'List all of your users in Feathery. A user is equivalent to their form submissions across all forms.',
	},
	'users.listEvents': {
		riskLevel: 'read',
		description:
			'Get the form events for a user, including when they loaded, completed, or skipped a given step.',
	},
	'users.listFields': {
		riskLevel: 'read',
		description:
			'For a specific user, list all of the field data they submitted.',
	},
	'workspaces.create': {
		riskLevel: 'write',
		description:
			'Create a new workspace connected to your main account. If querying with the test API key, will create a test workspace.',
	},
	'workspaces.createForm': {
		riskLevel: 'destructive',
		description:
			'Create a form in your workspace from one of your admin account forms or custom templates.',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		description: 'Delete a workspace connected to your main Feathery account.',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description:
			"Retrieve a specific Feathery workspace connected to your main account, including its API keys. This is only available for Feathery's white label product. If querying with the test API key, will only return test API keys.",
	},
	'workspaces.list': {
		riskLevel: 'read',
		description:
			"List all of the Feathery workspaces connected to your main account. This is only available for Feathery's white label product. If querying with the test API key, will only return test workspaces.",
	},
	'workspaces.listFormReport': {
		riskLevel: 'read',
		description:
			"Paginated report of all child workspaces, each with a list of their forms and per-field-type usage stats. Also returns field_types, the full list of standard field type values. This is only available for Feathery's white label product. If querying with the test API key, only test workspaces are returned.",
	},
	'workspaces.listSubmissionReport': {
		riskLevel: 'read',
		description:
			"For each workspace, returns the number of completed submissions within a billing cycle, optionally broken down by hidden field id. This is only available for Feathery's white label product. If querying with the test API key, only test workspaces are returned.",
	},
	'workspaces.update': {
		riskLevel: 'destructive',
		description: 'Update an existing workspace connected to your main account.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof featheryEndpointsNested>;
