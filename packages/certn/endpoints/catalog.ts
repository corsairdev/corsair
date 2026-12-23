// Generated with endpoints/operation-types.ts from Certn's OpenAPI spec:
// one entry per operation in certn-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { certnSchemaEntry } from './openapi-schema';
import { createCertnOperation as op } from './operations';

export const certnEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	auditEvents: {
		list: op('auditEvents.list'),
	},
	cases: {
		cancel: op('cases.cancel'),
		generateReport: op('cases.generateReport'),
		get: op('cases.get'),
		list: op('cases.list'),
		order: op('cases.order'),
		orderPackage: op('cases.orderPackage'),
		respondToCheck: op('cases.respondToCheck'),
		setDecision: op('cases.setDecision'),
	},
	events: {
		list: op('events.list'),
	},
	files: {
		get: op('files.get'),
		list: op('files.list'),
	},
	groups: {
		create: op('groups.create'),
		deactivate: op('groups.deactivate'),
		get: op('groups.get'),
		list: op('groups.list'),
		listBundles: op('groups.listBundles'),
	},
	invoices: {
		get: op('invoices.get'),
		list: op('invoices.list'),
	},
	legacyCases: {
		get: op('legacyCases.get'),
		list: op('legacyCases.list'),
	},
	packages: {
		activate: op('packages.activate'),
		create: op('packages.create'),
		deactivate: op('packages.deactivate'),
		list: op('packages.list'),
	},
	questionnaires: {
		list: op('questionnaires.list'),
	},
	reports: {
		getStatus: op('reports.getStatus'),
	},
	tags: {
		create: op('tags.create'),
		list: op('tags.list'),
	},
	templates: {
		listCredentialVerifications: op('templates.listCredentialVerifications'),
		listCreditReports: op('templates.listCreditReports'),
		listCriminalRecords: op('templates.listCriminalRecords'),
		listEmploymentVerifications: op('templates.listEmploymentVerifications'),
		listReferences: op('templates.listReferences'),
	},
	users: {
		create: op('users.create'),
		get: op('users.get'),
		list: op('users.list'),
		update: op('users.update'),
	},
} as const;

export const certnEndpointSchemas = {
	'account.get': certnSchemaEntry('account.get'),
	'auditEvents.list': certnSchemaEntry('auditEvents.list'),
	'cases.cancel': certnSchemaEntry('cases.cancel'),
	'cases.generateReport': certnSchemaEntry('cases.generateReport'),
	'cases.get': certnSchemaEntry('cases.get'),
	'cases.list': certnSchemaEntry('cases.list'),
	'cases.order': certnSchemaEntry('cases.order'),
	'cases.orderPackage': certnSchemaEntry('cases.orderPackage'),
	'cases.respondToCheck': certnSchemaEntry('cases.respondToCheck'),
	'cases.setDecision': certnSchemaEntry('cases.setDecision'),
	'events.list': certnSchemaEntry('events.list'),
	'files.get': certnSchemaEntry('files.get'),
	'files.list': certnSchemaEntry('files.list'),
	'groups.create': certnSchemaEntry('groups.create'),
	'groups.deactivate': certnSchemaEntry('groups.deactivate'),
	'groups.get': certnSchemaEntry('groups.get'),
	'groups.list': certnSchemaEntry('groups.list'),
	'groups.listBundles': certnSchemaEntry('groups.listBundles'),
	'invoices.get': certnSchemaEntry('invoices.get'),
	'invoices.list': certnSchemaEntry('invoices.list'),
	'legacyCases.get': certnSchemaEntry('legacyCases.get'),
	'legacyCases.list': certnSchemaEntry('legacyCases.list'),
	'packages.activate': certnSchemaEntry('packages.activate'),
	'packages.create': certnSchemaEntry('packages.create'),
	'packages.deactivate': certnSchemaEntry('packages.deactivate'),
	'packages.list': certnSchemaEntry('packages.list'),
	'questionnaires.list': certnSchemaEntry('questionnaires.list'),
	'reports.getStatus': certnSchemaEntry('reports.getStatus'),
	'tags.create': certnSchemaEntry('tags.create'),
	'tags.list': certnSchemaEntry('tags.list'),
	'templates.listCredentialVerifications': certnSchemaEntry(
		'templates.listCredentialVerifications',
	),
	'templates.listCreditReports': certnSchemaEntry(
		'templates.listCreditReports',
	),
	'templates.listCriminalRecords': certnSchemaEntry(
		'templates.listCriminalRecords',
	),
	'templates.listEmploymentVerifications': certnSchemaEntry(
		'templates.listEmploymentVerifications',
	),
	'templates.listReferences': certnSchemaEntry('templates.listReferences'),
	'users.create': certnSchemaEntry('users.create'),
	'users.get': certnSchemaEntry('users.get'),
	'users.list': certnSchemaEntry('users.list'),
	'users.update': certnSchemaEntry('users.update'),
} satisfies RequiredPluginEndpointSchemas<typeof certnEndpointsNested>;

export const certnEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Get the connected Certn account and its primary data region.',
	},
	'auditEvents.list': {
		riskLevel: 'read',
		description:
			'Read audit events after lastProcessedEventId. Save the last event ID to resume.',
	},
	'cases.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel a screening case. Checks already in progress may have incurred charges.',
	},
	'cases.generateReport': {
		riskLevel: 'write',
		description:
			'Generate a case report and return its report file ID. Track progress with reports.getStatus.',
	},
	'cases.get': {
		riskLevel: 'read',
		description:
			'Get a screening case by its ID, including decisions, check status and billing metadata. Raw input and result claims are omitted.',
	},
	'cases.list': {
		riskLevel: 'read',
		description:
			'List screening cases and check status. Filter by group, applicant email, tag, check type or time window.',
	},
	'cases.order': {
		riskLevel: 'destructive',
		description:
			'Order billable checks for one applicant. Send an invitation with send_invite_email, or supply the claims and documented applicant consents required for a quickscreen. Use versioned check types from the Certn check reference.',
	},
	'cases.orderPackage': {
		riskLevel: 'destructive',
		description:
			'Order a billable screening package for one applicant using a package ID from packages.list. Certn handles the invitation.',
	},
	'cases.respondToCheck': {
		riskLevel: 'destructive',
		description:
			'Submit the documented UK manual identity verification response to a check requiring client action. Use the case and check IDs from cases.get or the webhook.',
	},
	'cases.setDecision': {
		riskLevel: 'destructive',
		description:
			'Record a screening decision on a case. Supply the decision already made by your organization.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'Read case and check events. Pass lastProcessedEventId to continue after a saved event.',
	},
	'files.get': {
		riskLevel: 'read',
		description: 'Get file metadata by ID.',
	},
	'files.list': {
		riskLevel: 'read',
		description: 'List uploaded file metadata and file IDs.',
	},
	'groups.create': {
		riskLevel: 'destructive',
		description: 'Create a group, optionally under a parent group.',
	},
	'groups.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate a group, changing its availability for future orders.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Get a group and its account settings.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'List account groups and filter by ID, parent, name or activity.',
	},
	'groups.listBundles': {
		riskLevel: 'read',
		description: 'List screening bundles available to a group.',
	},
	'invoices.get': {
		riskLevel: 'read',
		description: 'Read one invoice using an ID from invoices.list.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description:
			'List invoices and filter by billing profile, issue date or status.',
	},
	'legacyCases.get': {
		riskLevel: 'read',
		description: 'Get status and metadata for one imported screening case.',
	},
	'legacyCases.list': {
		riskLevel: 'read',
		description:
			'Find imported screening cases in CertnCentric with filters and pagination.',
	},
	'packages.activate': {
		riskLevel: 'destructive',
		description: 'Make a screening package available for future orders.',
	},
	'packages.create': {
		riskLevel: 'destructive',
		description:
			'Create a screening package from defined checks, bundles and tags. Applicant-pay changes who is billed when that package is ordered.',
	},
	'packages.deactivate': {
		riskLevel: 'destructive',
		description: 'Disable a screening package for future orders.',
	},
	'packages.list': {
		riskLevel: 'read',
		description:
			'List screening packages and filter by activity or permissible purpose.',
	},
	'questionnaires.list': {
		riskLevel: 'read',
		description: 'List the available questionnaire templates.',
	},
	'reports.getStatus': {
		riskLevel: 'read',
		description:
			'Read the status of a generated report using case_report_file_id. View completed reports in Certn.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create a case tag.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'List case tags and filter by ID or name.',
	},
	'templates.listCredentialVerifications': {
		riskLevel: 'read',
		description: 'List credential verification templates for screening orders.',
	},
	'templates.listCreditReports': {
		riskLevel: 'read',
		description: 'List credit report templates for screening orders.',
	},
	'templates.listCriminalRecords': {
		riskLevel: 'read',
		description: 'List criminal record templates for screening orders.',
	},
	'templates.listEmploymentVerifications': {
		riskLevel: 'read',
		description: 'List employment verification templates for screening orders.',
	},
	'templates.listReferences': {
		riskLevel: 'read',
		description: 'List reference check templates for screening orders.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			'Create a user or attach an existing user to account groups. Certn sends an invitation by default.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get a Certn user and their account role.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'List Certn users and filter by role, email, group or activity.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			'Update a user’s sign-in address, role, group access or activation. Groups replace the existing memberships when supplied.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof certnEndpointsNested>;
