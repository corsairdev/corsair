// Generated with endpoints/operation-types.ts from DocsAutomator's OpenAPI spec:
// one entry per operation in docsautomator-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { docsautomatorSchemaEntry } from './openapi-schema';
import { createDocsAutomatorOperation as op } from './operations';

export const docsautomatorEndpointsNested = {
	automations: {
		create: op('automations.create'),
		delete: op('automations.delete'),
		duplicate: op('automations.duplicate'),
		get: op('automations.get'),
		list: op('automations.list'),
		update: op('automations.update'),
	},
	documents: {
		create: op('documents.create'),
		getJob: op('documents.getJob'),
		getQueueStats: op('documents.getQueueStats'),
	},
	email: {
		sendTest: op('email.sendTest'),
	},
	signing: {
		cancel: op('signing.cancel'),
		get: op('signing.get'),
		getAudit: op('signing.getAudit'),
		list: op('signing.list'),
		resend: op('signing.resend'),
	},
	templates: {
		duplicate: op('templates.duplicate'),
		listPlaceholders: op('templates.listPlaceholders'),
	},
} as const;

export const docsautomatorEndpointSchemas = {
	'automations.create': docsautomatorSchemaEntry('automations.create'),
	'automations.delete': docsautomatorSchemaEntry('automations.delete'),
	'automations.duplicate': docsautomatorSchemaEntry('automations.duplicate'),
	'automations.get': docsautomatorSchemaEntry('automations.get'),
	'automations.list': docsautomatorSchemaEntry('automations.list'),
	'automations.update': docsautomatorSchemaEntry('automations.update'),
	'documents.create': docsautomatorSchemaEntry('documents.create'),
	'documents.getJob': docsautomatorSchemaEntry('documents.getJob'),
	'documents.getQueueStats': docsautomatorSchemaEntry(
		'documents.getQueueStats',
	),
	'email.sendTest': docsautomatorSchemaEntry('email.sendTest'),
	'signing.cancel': docsautomatorSchemaEntry('signing.cancel'),
	'signing.get': docsautomatorSchemaEntry('signing.get'),
	'signing.getAudit': docsautomatorSchemaEntry('signing.getAudit'),
	'signing.list': docsautomatorSchemaEntry('signing.list'),
	'signing.resend': docsautomatorSchemaEntry('signing.resend'),
	'templates.duplicate': docsautomatorSchemaEntry('templates.duplicate'),
	'templates.listPlaceholders': docsautomatorSchemaEntry(
		'templates.listPlaceholders',
	),
} satisfies RequiredPluginEndpointSchemas<typeof docsautomatorEndpointsNested>;

export const docsautomatorEndpointMeta = {
	'automations.create': {
		riskLevel: 'write',
		description:
			'Creates a new automation with the specified data source and optional Google Doc template. PDF templates are uploaded through the DocsAutomator app. A new automation starts in test mode (`isPreview: true`): its documents are watermarked and free. To make live documents, switch it to live with `updateAutomation` and `{"isPreview": false}`.',
	},
	'automations.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes an automation and all its settings. This action cannot be undone.',
	},
	'automations.duplicate': {
		riskLevel: 'write',
		description:
			"Creates a copy of an existing automation with ' COPY' appended to the title. The copy starts in test mode (`isPreview: true`).",
	},
	'automations.get': {
		riskLevel: 'read',
		description:
			'Retrieves a single automation by ID with full configuration details.',
	},
	'automations.list': {
		riskLevel: 'read',
		description:
			'Retrieves all automations in the workspace with their configuration details.',
	},
	'automations.update': {
		riskLevel: 'destructive',
		description:
			"Updates an existing automation's settings. Send only the settings you want to change. Settings you leave out keep their values. A text, number, true-or-false or list setting is replaced by the value you send. An object setting is merged: keys you send change, and keys you leave out stay. Some settings inside an object are always replaced whole; their descriptions say so. `GET /automation` returns every setting with its current value.",
	},
	'documents.create': {
		riskLevel: 'destructive',
		description:
			'Triggers document generation from an automation template (Google Doc or PDF). Supports sync mode (waits for result) and async mode (returns a job ID for polling). The response includes PDF and optional Google Doc URLs. When the automation has e-signatures enabled and the template contains e-sign placeholders, a signing session is automatically created and included in the response.',
	},
	'documents.getJob': {
		riskLevel: 'read',
		description:
			'Check the status of an async document creation job. Poll this endpoint after receiving a `jobId` from `POST /createDocument` with `async: true`. Progress values: 10% (queued) → 20% (fetching data) → 30% (processing template) → 40% (generating PDF) → 100% (complete).',
	},
	'documents.getQueueStats': {
		riskLevel: 'read',
		description:
			"Returns the number of your workspace's document generation jobs in each state. Every count covers your workspace only. The queue keeps completed jobs for a few hours and failed jobs for 7 days, so older jobs are not counted.",
	},
	'email.sendTest': {
		riskLevel: 'destructive',
		description:
			'Sends a test email with a sample PDF attachment to verify your email configuration. Rate limited to 25 emails per hour per automation.',
	},
	'signing.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancels an active signing session. Cannot cancel sessions that are already completed.',
	},
	'signing.get': {
		riskLevel: 'read',
		description:
			'Returns comprehensive signing session information including signer statuses, e-sign fields with positions, document hashes, and completion timestamps.',
	},
	'signing.getAudit': {
		riskLevel: 'read',
		description:
			'Returns the complete chronological audit trail for a signing session, including all events like invitations, views, signatures, and completions.',
	},
	'signing.list': {
		riskLevel: 'read',
		description:
			'Retrieves signing sessions with optional filtering by status or signer email. Returns paginated results.',
	},
	'signing.resend': {
		riskLevel: 'destructive',
		description:
			'Resends the signing invitation email to a specific signer. Useful when the original email was missed or expired.',
	},
	'templates.duplicate': {
		riskLevel: 'write',
		description:
			'Creates a copy of the Google Doc template associated with an automation. The new template is saved to your Google Drive.',
	},
	'templates.listPlaceholders': {
		riskLevel: 'read',
		description:
			"Extracts and returns all placeholders from the automation's Google Doc template. Placeholders are grouped into `main` (top-level) and line item groups (`line_items_1`, `line_items_2`, etc.).",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof docsautomatorEndpointsNested
>;
