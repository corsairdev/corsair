// Generated with endpoints/operation-types.ts from Expensify's OpenAPI spec:
// one entry per operation in expensify-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { expensifySchemaEntry } from './openapi-schema';
import { createExpensifyOperation as op } from './operations';

export const expensifyEndpointsNested = {
	cards: {
		listDomain: op('cards.listDomain'),
	},
	employees: {
		update: op('employees.update'),
	},
	expenses: {
		create: op('expenses.create'),
	},
	exports: {
		createReconciliation: op('exports.createReconciliation'),
		createReport: op('exports.createReport'),
		download: op('exports.download'),
	},
	policies: {
		create: op('policies.create'),
		get: op('policies.get'),
		list: op('policies.list'),
		update: op('policies.update'),
		updateTagApprovers: op('policies.updateTagApprovers'),
	},
	reports: {
		create: op('reports.create'),
		markReimbursed: op('reports.markReimbursed'),
	},
	rules: {
		create: op('rules.create'),
		update: op('rules.update'),
	},
} as const;

export const expensifyEndpointSchemas = {
	'cards.listDomain': expensifySchemaEntry('cards.listDomain'),
	'employees.update': expensifySchemaEntry('employees.update'),
	'expenses.create': expensifySchemaEntry('expenses.create'),
	'exports.createReconciliation': expensifySchemaEntry(
		'exports.createReconciliation',
	),
	'exports.createReport': expensifySchemaEntry('exports.createReport'),
	'exports.download': expensifySchemaEntry('exports.download'),
	'policies.create': expensifySchemaEntry('policies.create'),
	'policies.get': expensifySchemaEntry('policies.get'),
	'policies.list': expensifySchemaEntry('policies.list'),
	'policies.update': expensifySchemaEntry('policies.update'),
	'policies.updateTagApprovers': expensifySchemaEntry(
		'policies.updateTagApprovers',
	),
	'reports.create': expensifySchemaEntry('reports.create'),
	'reports.markReimbursed': expensifySchemaEntry('reports.markReimbursed'),
	'rules.create': expensifySchemaEntry('rules.create'),
	'rules.update': expensifySchemaEntry('rules.update'),
} satisfies RequiredPluginEndpointSchemas<typeof expensifyEndpointsNested>;

export const expensifyEndpointMeta = {
	'cards.listDomain': {
		riskLevel: 'write',
		description:
			'List the cards assigned to a domain. The credential holder must be authorized to access that domain.',
	},
	'employees.update': {
		riskLevel: 'destructive',
		description:
			'Apply an employee feed directly from the request. Use dry-run to preview updates and pass isPartialData for a subset of employees.',
	},
	'expenses.create': {
		riskLevel: 'destructive',
		description:
			'Create expenses for the account or an approved employee. Amounts are minor currency units.',
	},
	'exports.createReconciliation': {
		riskLevel: 'destructive',
		description:
			'Create a reconciliation report for corporate card transactions in a date range. Requires access to the domain.',
	},
	'exports.createReport': {
		riskLevel: 'destructive',
		description:
			'Generate a report file using a FreeMarker template. Optionally mark reports as exported or email recipients after generation.',
	},
	'exports.download': {
		riskLevel: 'write',
		description:
			'Retrieve the exact contents of a report export by the file name returned by Expensify.',
	},
	'policies.create': {
		riskLevel: 'destructive',
		description: 'Create a new expense policy with an optional plan.',
	},
	'policies.get': {
		riskLevel: 'write',
		description:
			'Retrieve specified settings for the provided policy IDs. Choose categories, report fields, tags, taxes or employees.',
	},
	'policies.list': {
		riskLevel: 'write',
		description:
			'List the policies the current credentials can read, optionally filtering by administrator role or account email.',
	},
	'policies.update': {
		riskLevel: 'destructive',
		description:
			'Merge or replace categories, tags and report fields on one or more policies. Supply either policyID or policyIDList.',
	},
	'policies.updateTagApprovers': {
		riskLevel: 'destructive',
		description:
			'Update approvers for named policy tags. Send an empty approver value to clear its assignment.',
	},
	'reports.create': {
		riskLevel: 'destructive',
		description:
			'Create a report with itemized expenses on behalf of an authorized employee. Domain and policy permissions apply.',
	},
	'reports.markReimbursed': {
		riskLevel: 'destructive',
		description:
			'Mark the selected approved reports as reimbursed. This operation records a reimbursement status and can partially succeed.',
	},
	'rules.create': {
		riskLevel: 'destructive',
		description:
			'Create a rule for an employee on an expense policy, including its default tag or billable setting.',
	},
	'rules.update': {
		riskLevel: 'destructive',
		description:
			'Update a rule for an employee on an expense policy, including its default tag or billable setting.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof expensifyEndpointsNested
>;
