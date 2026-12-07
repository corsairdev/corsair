// Generated with endpoints/operation-types.ts from ZohoSign's OpenAPI spec:
// one entry per operation in zohosign-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohosignSchemaEntry } from './openapi-schema';
import { createZohoSignOperation as op } from './operations';

export const zohosignEndpointsNested = {
	accounts: {
		get: op('accounts.get'),
	},
	documentTypes: {
		create: op('documentTypes.create'),
		list: op('documentTypes.list'),
		update: op('documentTypes.update'),
	},
	documents: {
		create: op('documents.create'),
		createSendingLink: op('documents.createSendingLink'),
		createSigningLink: op('documents.createSigningLink'),
		delete: op('documents.delete'),
		download: op('documents.download'),
		downloadCertificate: op('documents.downloadCertificate'),
		downloadFile: op('documents.downloadFile'),
		extend: op('documents.extend'),
		get: op('documents.get'),
		getFieldData: op('documents.getFieldData'),
		list: op('documents.list'),
		markForCorrection: op('documents.markForCorrection'),
		recall: op('documents.recall'),
		remind: op('documents.remind'),
		send: op('documents.send'),
		update: op('documents.update'),
	},
	fieldTypes: {
		list: op('fieldTypes.list'),
	},
	folders: {
		create: op('folders.create'),
		list: op('folders.list'),
	},
	signerGroups: {
		create: op('signerGroups.create'),
		list: op('signerGroups.list'),
		listRecipients: op('signerGroups.listRecipients'),
		update: op('signerGroups.update'),
	},
	templates: {
		create: op('templates.create'),
		createEditingLink: op('templates.createEditingLink'),
		delete: op('templates.delete'),
		get: op('templates.get'),
		list: op('templates.list'),
		send: op('templates.send'),
		update: op('templates.update'),
	},
	users: {
		list: op('users.list'),
	},
} as const;

export const zohosignEndpointSchemas = {
	'accounts.get': zohosignSchemaEntry('accounts.get'),
	'documentTypes.create': zohosignSchemaEntry('documentTypes.create'),
	'documentTypes.list': zohosignSchemaEntry('documentTypes.list'),
	'documentTypes.update': zohosignSchemaEntry('documentTypes.update'),
	'documents.create': zohosignSchemaEntry('documents.create'),
	'documents.createSendingLink': zohosignSchemaEntry(
		'documents.createSendingLink',
	),
	'documents.createSigningLink': zohosignSchemaEntry(
		'documents.createSigningLink',
	),
	'documents.delete': zohosignSchemaEntry('documents.delete'),
	'documents.download': zohosignSchemaEntry('documents.download'),
	'documents.downloadCertificate': zohosignSchemaEntry(
		'documents.downloadCertificate',
	),
	'documents.downloadFile': zohosignSchemaEntry('documents.downloadFile'),
	'documents.extend': zohosignSchemaEntry('documents.extend'),
	'documents.get': zohosignSchemaEntry('documents.get'),
	'documents.getFieldData': zohosignSchemaEntry('documents.getFieldData'),
	'documents.list': zohosignSchemaEntry('documents.list'),
	'documents.markForCorrection': zohosignSchemaEntry(
		'documents.markForCorrection',
	),
	'documents.recall': zohosignSchemaEntry('documents.recall'),
	'documents.remind': zohosignSchemaEntry('documents.remind'),
	'documents.send': zohosignSchemaEntry('documents.send'),
	'documents.update': zohosignSchemaEntry('documents.update'),
	'fieldTypes.list': zohosignSchemaEntry('fieldTypes.list'),
	'folders.create': zohosignSchemaEntry('folders.create'),
	'folders.list': zohosignSchemaEntry('folders.list'),
	'signerGroups.create': zohosignSchemaEntry('signerGroups.create'),
	'signerGroups.list': zohosignSchemaEntry('signerGroups.list'),
	'signerGroups.listRecipients': zohosignSchemaEntry(
		'signerGroups.listRecipients',
	),
	'signerGroups.update': zohosignSchemaEntry('signerGroups.update'),
	'templates.create': zohosignSchemaEntry('templates.create'),
	'templates.createEditingLink': zohosignSchemaEntry(
		'templates.createEditingLink',
	),
	'templates.delete': zohosignSchemaEntry('templates.delete'),
	'templates.get': zohosignSchemaEntry('templates.get'),
	'templates.list': zohosignSchemaEntry('templates.list'),
	'templates.send': zohosignSchemaEntry('templates.send'),
	'templates.update': zohosignSchemaEntry('templates.update'),
	'users.list': zohosignSchemaEntry('users.list'),
} satisfies RequiredPluginEndpointSchemas<typeof zohosignEndpointsNested>;

export const zohosignEndpointMeta = {
	'accounts.get': {
		riskLevel: 'read',
		description: 'Get the connected Zoho Sign account.',
	},
	'documentTypes.create': {
		riskLevel: 'write',
		description: 'Create a new document type.',
	},
	'documentTypes.list': {
		riskLevel: 'read',
		description: 'Find the document type.',
	},
	'documentTypes.update': {
		riskLevel: 'write',
		description: 'Update the existing document type.',
	},
	'documents.create': {
		riskLevel: 'write',
		description: 'Create a new document.',
	},
	'documents.createSendingLink': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Generate an embedded sending URL for a draft document.',
	},
	'documents.createSigningLink': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Generate a short-lived embedded signing URL.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deleting a document moves it to trash.',
	},
	'documents.download': {
		riskLevel: 'read',
		description: 'Retrieve the downloadable PDF content.',
	},
	'documents.downloadCertificate': {
		riskLevel: 'read',
		description: 'Retrieves the completion certificate.',
	},
	'documents.downloadFile': {
		riskLevel: 'read',
		description: 'Retrieve the PDF content of a particular file.',
	},
	'documents.extend': {
		riskLevel: 'write',
		description: 'Extend document validity.',
	},
	'documents.get': {
		riskLevel: 'read',
		description: 'Get details of particular document.',
	},
	'documents.getFieldData': {
		riskLevel: 'read',
		description: 'Retrieve the filled field data for a particular document.',
	},
	'documents.list': {
		riskLevel: 'read',
		description: 'Get the list of all the documents in your account.',
	},
	'documents.markForCorrection': {
		riskLevel: 'write',
		description: 'Correct document in Zoho Sign.',
	},
	'documents.recall': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Recall a document to cancel the signing process.',
	},
	'documents.remind': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Reminder is sent to the person who needs to sign.',
	},
	'documents.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Send an existing document for signature.',
	},
	'documents.update': {
		riskLevel: 'write',
		description: 'Update an existing document.',
	},
	'fieldTypes.list': {
		riskLevel: 'read',
		description: 'Retrieve all field types.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Create a new folder.',
	},
	'folders.list': {
		riskLevel: 'read',
		description: 'Fetch the list of folders in your account.',
	},
	'signerGroups.create': {
		riskLevel: 'write',
		description: 'Create a group of eligible signers.',
	},
	'signerGroups.list': {
		riskLevel: 'read',
		description: 'List signer groups, with an optional name filter.',
	},
	'signerGroups.listRecipients': {
		riskLevel: 'read',
		description: 'List the recipients in a signer group.',
	},
	'signerGroups.update': {
		riskLevel: 'write',
		description: 'Update a group of eligible signers.',
	},
	'templates.create': {
		riskLevel: 'write',
		description: 'Create a template in Zoho Sign.',
	},
	'templates.createEditingLink': {
		riskLevel: 'write',
		description: 'Generate an embedded editing URL for a template.',
	},
	'templates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a particular template.',
	},
	'templates.get': {
		riskLevel: 'read',
		description: 'Get the details of particular template.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'Get the list of templates.',
	},
	'templates.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Send an existing template for signing.',
	},
	'templates.update': {
		riskLevel: 'write',
		description: 'Update an existing template.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users in the connected Zoho Sign account.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof zohosignEndpointsNested>;
