// Generated with endpoints/operation-types.ts from EagleDoc's OpenAPI spec:
// one entry per operation in eagledoc-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { eagledocSchemaEntry } from './openapi-schema';
import { createEagleDocOperation as op } from './operations';

export const eagledocEndpointsNested = {
	businessKeys: {
		list: op('businessKeys.list'),
		rename: op('businessKeys.rename'),
		revoke: op('businessKeys.revoke'),
	},
	businessUsage: {
		getBreakdown: op('businessUsage.getBreakdown'),
		getCurrent: op('businessUsage.getCurrent'),
		listMonths: op('businessUsage.listMonths'),
		listRequests: op('businessUsage.listRequests'),
	},
	businesses: {
		list: op('businesses.list'),
	},
	clients: {
		create: op('clients.create'),
		delete: op('clients.delete'),
		list: op('clients.list'),
		update: op('clients.update'),
	},
	documents: {
		classify: op('documents.classify'),
		extract: op('documents.extract'),
		extractSignatures: op('documents.extractSignatures'),
		extractWithConfidence: op('documents.extractWithConfidence'),
		split: op('documents.split'),
	},
	finance: {
		extract: op('finance.extract'),
	},
	invoices: {
		extract: op('invoices.extract'),
		extractBase64: op('invoices.extractBase64'),
	},
	learning: {
		addInstructions: op('learning.addInstructions'),
		submitCorrection: op('learning.submitCorrection'),
	},
	receipts: {
		extract: op('receipts.extract'),
	},
	tasks: {
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		startDocuments: op('tasks.startDocuments'),
		startFinance: op('tasks.startFinance'),
	},
	usage: {
		getCurrent: op('usage.getCurrent'),
		listMonths: op('usage.listMonths'),
		listRequests: op('usage.listRequests'),
	},
} as const;

export const eagledocEndpointSchemas = {
	'businessKeys.list': eagledocSchemaEntry('businessKeys.list'),
	'businessKeys.rename': eagledocSchemaEntry('businessKeys.rename'),
	'businessKeys.revoke': eagledocSchemaEntry('businessKeys.revoke'),
	'businessUsage.getBreakdown': eagledocSchemaEntry(
		'businessUsage.getBreakdown',
	),
	'businessUsage.getCurrent': eagledocSchemaEntry('businessUsage.getCurrent'),
	'businessUsage.listMonths': eagledocSchemaEntry('businessUsage.listMonths'),
	'businessUsage.listRequests': eagledocSchemaEntry(
		'businessUsage.listRequests',
	),
	'businesses.list': eagledocSchemaEntry('businesses.list'),
	'clients.create': eagledocSchemaEntry('clients.create'),
	'clients.delete': eagledocSchemaEntry('clients.delete'),
	'clients.list': eagledocSchemaEntry('clients.list'),
	'clients.update': eagledocSchemaEntry('clients.update'),
	'documents.classify': eagledocSchemaEntry('documents.classify'),
	'documents.extract': eagledocSchemaEntry('documents.extract'),
	'documents.extractSignatures': eagledocSchemaEntry(
		'documents.extractSignatures',
	),
	'documents.extractWithConfidence': eagledocSchemaEntry(
		'documents.extractWithConfidence',
	),
	'documents.split': eagledocSchemaEntry('documents.split'),
	'finance.extract': eagledocSchemaEntry('finance.extract'),
	'invoices.extract': eagledocSchemaEntry('invoices.extract'),
	'invoices.extractBase64': eagledocSchemaEntry('invoices.extractBase64'),
	'learning.addInstructions': eagledocSchemaEntry('learning.addInstructions'),
	'learning.submitCorrection': eagledocSchemaEntry('learning.submitCorrection'),
	'receipts.extract': eagledocSchemaEntry('receipts.extract'),
	'tasks.delete': eagledocSchemaEntry('tasks.delete'),
	'tasks.get': eagledocSchemaEntry('tasks.get'),
	'tasks.startDocuments': eagledocSchemaEntry('tasks.startDocuments'),
	'tasks.startFinance': eagledocSchemaEntry('tasks.startFinance'),
	'usage.getCurrent': eagledocSchemaEntry('usage.getCurrent'),
	'usage.listMonths': eagledocSchemaEntry('usage.listMonths'),
	'usage.listRequests': eagledocSchemaEntry('usage.listRequests'),
} satisfies RequiredPluginEndpointSchemas<typeof eagledocEndpointsNested>;

export const eagledocEndpointMeta = {
	'businessKeys.list': {
		riskLevel: 'read',
		description:
			'List business API key metadata. Requires a personal administrator key.',
	},
	'businessKeys.rename': {
		riskLevel: 'write',
		description:
			'Rename an existing business key without retrieving the credential.',
	},
	'businessKeys.revoke': {
		riskLevel: 'destructive',
		description: 'Revoke the selected business API key.',
	},
	'businessUsage.getBreakdown': {
		riskLevel: 'read',
		description:
			'Read pages, requests and billed credits by client for a billing period.',
	},
	'businessUsage.getCurrent': {
		riskLevel: 'read',
		description:
			'Read the business-wide current usage using the personal key and business ID.',
	},
	'businessUsage.listMonths': {
		riskLevel: 'read',
		description:
			'Read the business-wide monthly usage using the personal key and business ID.',
	},
	'businessUsage.listRequests': {
		riskLevel: 'read',
		description:
			'Read the business-wide logs usage using the personal key and business ID.',
	},
	'businesses.list': {
		riskLevel: 'read',
		description:
			'List businesses the personal key can access and the holder’s role.',
	},
	'clients.create': {
		riskLevel: 'write',
		description: 'Create a client under the business for usage attribution.',
	},
	'clients.delete': {
		riskLevel: 'destructive',
		description:
			'Soft-delete the client while retaining its historical usage records.',
	},
	'clients.list': {
		riskLevel: 'read',
		description:
			'List active client businesses. Requires a personal key with the member role or higher.',
	},
	'clients.update': {
		riskLevel: 'destructive',
		description:
			'Change the client name, description or attribution reference.',
	},
	'documents.classify': {
		riskLevel: 'destructive',
		description:
			'Classify an uploaded document without requesting field extraction. Eagle Doc bills by page.',
	},
	'documents.extract': {
		riskLevel: 'destructive',
		description:
			'Classify the document and extract its fields using the v1 response. Eagle Doc bills by page.',
	},
	'documents.extractSignatures': {
		riskLevel: 'destructive',
		description:
			'Extract signature images from the supplied document. This uploads personally identifying material.',
	},
	'documents.extractWithConfidence': {
		riskLevel: 'destructive',
		description:
			'Extract structured fields and page coordinates with confidence scores. Eagle Doc bills by page.',
	},
	'documents.split': {
		riskLevel: 'destructive',
		description:
			'Find document page ranges inside a multi-page upload, using one-based inclusive boundaries.',
	},
	'finance.extract': {
		riskLevel: 'destructive',
		description:
			'Classify and extract one receipt or invoice. Eagle Doc bills by page.',
	},
	'invoices.extract': {
		riskLevel: 'destructive',
		description:
			'Extract invoice parties, dates, amounts, tax and lines. Eagle Doc bills by page.',
	},
	'invoices.extractBase64': {
		riskLevel: 'destructive',
		description:
			'Extract invoice fields from a base64-encoded request body. Eagle Doc bills by page.',
	},
	'learning.addInstructions': {
		riskLevel: 'destructive',
		description:
			'Train future extraction using instructions and a corrected result. The overwrite flag replaces earlier learning.',
	},
	'learning.submitCorrection': {
		riskLevel: 'destructive',
		description:
			'Submit a document with its original and corrected extraction JSON to teach Eagle Doc.',
	},
	'receipts.extract': {
		riskLevel: 'destructive',
		description:
			'Extract shop, totals, tax, and line items from a receipt. Eagle Doc bills by page.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a document processing task and its saved results.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Read the state and results of a submitted document processing task.',
	},
	'tasks.startDocuments': {
		riskLevel: 'destructive',
		description:
			'Start an extraction task for a batch of documents. Each submitted page can count against the subscription quota.',
	},
	'tasks.startFinance': {
		riskLevel: 'destructive',
		description:
			'Start a receipt or invoice extraction task. Each submitted page can count against the subscription quota.',
	},
	'usage.getCurrent': {
		riskLevel: 'read',
		description:
			'Read quota and billed overage for the current subscription month.',
	},
	'usage.listMonths': {
		riskLevel: 'read',
		description: 'Read usage and contract quota for past billing months.',
	},
	'usage.listRequests': {
		riskLevel: 'read',
		description: 'Read the per-request page usage log in reverse time order.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof eagledocEndpointsNested>;
