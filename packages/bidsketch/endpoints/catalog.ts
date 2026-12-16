// Generated with endpoints/operation-types.ts from Bidsketch's OpenAPI spec:
// one entry per operation in bidsketch-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { bidsketchSchemaEntry } from './openapi-schema';
import { createBidsketchOperation as op } from './operations';

export const bidsketchEndpointsNested = {
	clients: {
		create: op('clients.create'),
		delete: op('clients.delete'),
		get: op('clients.get'),
		list: op('clients.list'),
		update: op('clients.update'),
	},
	fees: {
		create: op('fees.create'),
		delete: op('fees.delete'),
		get: op('fees.get'),
		list: op('fees.list'),
		update: op('fees.update'),
	},
	proposalFees: {
		create: op('proposalFees.create'),
		delete: op('proposalFees.delete'),
		get: op('proposalFees.get'),
		list: op('proposalFees.list'),
		update: op('proposalFees.update'),
	},
	proposalSections: {
		create: op('proposalSections.create'),
		delete: op('proposalSections.delete'),
		get: op('proposalSections.get'),
		list: op('proposalSections.list'),
		listClosing: op('proposalSections.listClosing'),
		listOpening: op('proposalSections.listOpening'),
		update: op('proposalSections.update'),
	},
	proposals: {
		create: op('proposals.create'),
		createFromTemplate: op('proposals.createFromTemplate'),
		delete: op('proposals.delete'),
		get: op('proposals.get'),
		getContent: op('proposals.getContent'),
		getStats: op('proposals.getStats'),
		list: op('proposals.list'),
		listForClient: op('proposals.listForClient'),
		update: op('proposals.update'),
	},
	sections: {
		create: op('sections.create'),
		delete: op('sections.delete'),
		get: op('sections.get'),
		list: op('sections.list'),
		update: op('sections.update'),
	},
	templates: {
		get: op('templates.get'),
		list: op('templates.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
	},
} as const;

export const bidsketchEndpointSchemas = {
	'clients.create': bidsketchSchemaEntry('clients.create'),
	'clients.delete': bidsketchSchemaEntry('clients.delete'),
	'clients.get': bidsketchSchemaEntry('clients.get'),
	'clients.list': bidsketchSchemaEntry('clients.list'),
	'clients.update': bidsketchSchemaEntry('clients.update'),
	'fees.create': bidsketchSchemaEntry('fees.create'),
	'fees.delete': bidsketchSchemaEntry('fees.delete'),
	'fees.get': bidsketchSchemaEntry('fees.get'),
	'fees.list': bidsketchSchemaEntry('fees.list'),
	'fees.update': bidsketchSchemaEntry('fees.update'),
	'proposalFees.create': bidsketchSchemaEntry('proposalFees.create'),
	'proposalFees.delete': bidsketchSchemaEntry('proposalFees.delete'),
	'proposalFees.get': bidsketchSchemaEntry('proposalFees.get'),
	'proposalFees.list': bidsketchSchemaEntry('proposalFees.list'),
	'proposalFees.update': bidsketchSchemaEntry('proposalFees.update'),
	'proposalSections.create': bidsketchSchemaEntry('proposalSections.create'),
	'proposalSections.delete': bidsketchSchemaEntry('proposalSections.delete'),
	'proposalSections.get': bidsketchSchemaEntry('proposalSections.get'),
	'proposalSections.list': bidsketchSchemaEntry('proposalSections.list'),
	'proposalSections.listClosing': bidsketchSchemaEntry(
		'proposalSections.listClosing',
	),
	'proposalSections.listOpening': bidsketchSchemaEntry(
		'proposalSections.listOpening',
	),
	'proposalSections.update': bidsketchSchemaEntry('proposalSections.update'),
	'proposals.create': bidsketchSchemaEntry('proposals.create'),
	'proposals.createFromTemplate': bidsketchSchemaEntry(
		'proposals.createFromTemplate',
	),
	'proposals.delete': bidsketchSchemaEntry('proposals.delete'),
	'proposals.get': bidsketchSchemaEntry('proposals.get'),
	'proposals.getContent': bidsketchSchemaEntry('proposals.getContent'),
	'proposals.getStats': bidsketchSchemaEntry('proposals.getStats'),
	'proposals.list': bidsketchSchemaEntry('proposals.list'),
	'proposals.listForClient': bidsketchSchemaEntry('proposals.listForClient'),
	'proposals.update': bidsketchSchemaEntry('proposals.update'),
	'sections.create': bidsketchSchemaEntry('sections.create'),
	'sections.delete': bidsketchSchemaEntry('sections.delete'),
	'sections.get': bidsketchSchemaEntry('sections.get'),
	'sections.list': bidsketchSchemaEntry('sections.list'),
	'sections.update': bidsketchSchemaEntry('sections.update'),
	'templates.get': bidsketchSchemaEntry('templates.get'),
	'templates.list': bidsketchSchemaEntry('templates.list'),
	'webhooks.create': bidsketchSchemaEntry('webhooks.create'),
	'webhooks.delete': bidsketchSchemaEntry('webhooks.delete'),
} satisfies RequiredPluginEndpointSchemas<typeof bidsketchEndpointsNested>;

export const bidsketchEndpointMeta = {
	'clients.create': {
		riskLevel: 'write',
		description: 'Will create a client using the provided data.',
	},
	'clients.delete': {
		riskLevel: 'destructive',
		description: 'Will delete a client and return 204 No Content.',
	},
	'clients.get': {
		riskLevel: 'read',
		description: 'Will get the client whose id is 1.',
	},
	'clients.list': {
		riskLevel: 'read',
		description: 'Will return all the clients on the account.',
	},
	'clients.update': {
		riskLevel: 'write',
		description: 'Will update a client using the provided data.',
	},
	'fees.create': {
		riskLevel: 'write',
		description: 'Will create a fee with the provided data.',
	},
	'fees.delete': {
		riskLevel: 'destructive',
		description: 'Will delete that fee for the selected Bidsketch fees.',
	},
	'fees.get': {
		riskLevel: 'read',
		description: 'To get a single fee for the selected Bidsketch fees.',
	},
	'fees.list': {
		riskLevel: 'read',
		description: 'Will list all the fees saved to the account.',
	},
	'fees.update': {
		riskLevel: 'write',
		description: 'Will update a fee with the provided data.',
	},
	'proposalFees.create': {
		riskLevel: 'write',
		description: 'Will create a proposal fee with the provided data.',
	},
	'proposalFees.delete': {
		riskLevel: 'destructive',
		description: 'Will delete that proposal fee.',
	},
	'proposalFees.get': {
		riskLevel: 'read',
		description: 'To get a single fee for a proposal.',
	},
	'proposalFees.list': {
		riskLevel: 'read',
		description: 'Will list all the fees for a proposal.',
	},
	'proposalFees.update': {
		riskLevel: 'write',
		description: 'Will update a proposal fee with the provided data.',
	},
	'proposalSections.create': {
		riskLevel: 'write',
		description: 'Will create a proposal section with the provided data.',
	},
	'proposalSections.delete': {
		riskLevel: 'destructive',
		description: 'Will delete that proposal section.',
	},
	'proposalSections.get': {
		riskLevel: 'read',
		description: 'Will fetch a single proposal section.',
	},
	'proposalSections.list': {
		riskLevel: 'read',
		description: 'Will get a collection of sections for a proposal.',
	},
	'proposalSections.listClosing': {
		riskLevel: 'read',
		description: 'Will list closing sections.',
	},
	'proposalSections.listOpening': {
		riskLevel: 'read',
		description: 'Will list opening sections.',
	},
	'proposalSections.update': {
		riskLevel: 'write',
		description: 'Will update a proposal section with the provided data.',
	},
	'proposals.create': {
		riskLevel: 'write',
		description: 'Will create a proposal with the provided data.',
	},
	'proposals.createFromTemplate': {
		riskLevel: 'write',
		description:
			'Will create a proposal using an existing template with the provided data.',
	},
	'proposals.delete': {
		riskLevel: 'destructive',
		description:
			"Will delete a proposal, all it's content, and return 204 No Content.",
	},
	'proposals.get': {
		riskLevel: 'read',
		description: 'Will get the proposal that has an id of 1.',
	},
	'proposals.getContent': {
		riskLevel: 'read',
		description: 'Will get a proposal with all its content.',
	},
	'proposals.getStats': {
		riskLevel: 'read',
		description: 'Will return proposal statistics for the account.',
	},
	'proposals.list': {
		riskLevel: 'read',
		description: 'Will return all the proposals for the account.',
	},
	'proposals.listForClient': {
		riskLevel: 'read',
		description:
			'Will get a collection of all the proposals for a single client.',
	},
	'proposals.update': {
		riskLevel: 'write',
		description: 'Will update a specific proposal with the provided data.',
	},
	'sections.create': {
		riskLevel: 'write',
		description: 'Will create a new section with the provided data.',
	},
	'sections.delete': {
		riskLevel: 'destructive',
		description: 'Will delete a section for the selected Bidsketch sections.',
	},
	'sections.get': {
		riskLevel: 'read',
		description: 'Will fetch a section for the selected Bidsketch sections.',
	},
	'sections.list': {
		riskLevel: 'read',
		description: 'Will list all the sections saved to the account.',
	},
	'sections.update': {
		riskLevel: 'write',
		description: 'Will update a section with the provided data.',
	},
	'templates.get': {
		riskLevel: 'read',
		description: 'Will get a single template.',
	},
	'templates.list': {
		riskLevel: 'read',
		description: 'Will list all the templates saved for the account.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: 'Will create a webhook using the provided data.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Will delete a webhook and return 204 No Content.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof bidsketchEndpointsNested
>;
