// Generated with endpoints/operation-types.ts from the Bullhorn REST and entity references:
// one entry per operation in bullhorn-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { bullhornSchemaEntry } from './openapi-schema';
import { createBullhornOperation as op } from './operations';

export const bullhornEndpointsNested = {
	candidates: {
		create: op('candidates.create'),
		delete: op('candidates.delete'),
		get: op('candidates.get'),
		list: op('candidates.list'),
		update: op('candidates.update'),
	},
	clientContacts: {
		create: op('clientContacts.create'),
		delete: op('clientContacts.delete'),
		get: op('clientContacts.get'),
		list: op('clientContacts.list'),
		update: op('clientContacts.update'),
	},
	clientCorporations: {
		create: op('clientCorporations.create'),
		get: op('clientCorporations.get'),
		list: op('clientCorporations.list'),
		update: op('clientCorporations.update'),
	},
	jobOrders: {
		create: op('jobOrders.create'),
		delete: op('jobOrders.delete'),
		get: op('jobOrders.get'),
		list: op('jobOrders.list'),
		update: op('jobOrders.update'),
	},
	jobSubmissions: {
		create: op('jobSubmissions.create'),
		delete: op('jobSubmissions.delete'),
		get: op('jobSubmissions.get'),
		list: op('jobSubmissions.list'),
		update: op('jobSubmissions.update'),
	},
	notes: {
		create: op('notes.create'),
		delete: op('notes.delete'),
		get: op('notes.get'),
		list: op('notes.list'),
		update: op('notes.update'),
	},
	placements: {
		create: op('placements.create'),
		delete: op('placements.delete'),
		get: op('placements.get'),
		list: op('placements.list'),
		update: op('placements.update'),
	},
} as const;

export const bullhornEndpointSchemas = {
	'candidates.create': bullhornSchemaEntry('candidates.create'),
	'candidates.delete': bullhornSchemaEntry('candidates.delete'),
	'candidates.get': bullhornSchemaEntry('candidates.get'),
	'candidates.list': bullhornSchemaEntry('candidates.list'),
	'candidates.update': bullhornSchemaEntry('candidates.update'),
	'clientContacts.create': bullhornSchemaEntry('clientContacts.create'),
	'clientContacts.delete': bullhornSchemaEntry('clientContacts.delete'),
	'clientContacts.get': bullhornSchemaEntry('clientContacts.get'),
	'clientContacts.list': bullhornSchemaEntry('clientContacts.list'),
	'clientContacts.update': bullhornSchemaEntry('clientContacts.update'),
	'clientCorporations.create': bullhornSchemaEntry('clientCorporations.create'),
	'clientCorporations.get': bullhornSchemaEntry('clientCorporations.get'),
	'clientCorporations.list': bullhornSchemaEntry('clientCorporations.list'),
	'clientCorporations.update': bullhornSchemaEntry('clientCorporations.update'),
	'jobOrders.create': bullhornSchemaEntry('jobOrders.create'),
	'jobOrders.delete': bullhornSchemaEntry('jobOrders.delete'),
	'jobOrders.get': bullhornSchemaEntry('jobOrders.get'),
	'jobOrders.list': bullhornSchemaEntry('jobOrders.list'),
	'jobOrders.update': bullhornSchemaEntry('jobOrders.update'),
	'jobSubmissions.create': bullhornSchemaEntry('jobSubmissions.create'),
	'jobSubmissions.delete': bullhornSchemaEntry('jobSubmissions.delete'),
	'jobSubmissions.get': bullhornSchemaEntry('jobSubmissions.get'),
	'jobSubmissions.list': bullhornSchemaEntry('jobSubmissions.list'),
	'jobSubmissions.update': bullhornSchemaEntry('jobSubmissions.update'),
	'notes.create': bullhornSchemaEntry('notes.create'),
	'notes.delete': bullhornSchemaEntry('notes.delete'),
	'notes.get': bullhornSchemaEntry('notes.get'),
	'notes.list': bullhornSchemaEntry('notes.list'),
	'notes.update': bullhornSchemaEntry('notes.update'),
	'placements.create': bullhornSchemaEntry('placements.create'),
	'placements.delete': bullhornSchemaEntry('placements.delete'),
	'placements.get': bullhornSchemaEntry('placements.get'),
	'placements.list': bullhornSchemaEntry('placements.list'),
	'placements.update': bullhornSchemaEntry('placements.update'),
} satisfies RequiredPluginEndpointSchemas<typeof bullhornEndpointsNested>;

export const bullhornEndpointMeta = {
	'candidates.create': {
		riskLevel: 'write',
		description: 'Create a Candidate and return the changed entity ID.',
	},
	'candidates.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected Candidate record. Bullhorn decides whether this entity is soft- or hard-deleted.',
	},
	'candidates.get': {
		riskLevel: 'read',
		description:
			"Fetch a Candidate by ID, selecting fields listed in Bullhorn's entity reference.",
	},
	'candidates.list': {
		riskLevel: 'read',
		description:
			"Find candidates using Bullhorn's Lucene query filter. Use count and start for additional pages.",
	},
	'candidates.update': {
		riskLevel: 'write',
		description: 'Update supplied fields on an existing Candidate.',
	},
	'clientContacts.create': {
		riskLevel: 'write',
		description: 'Create a ClientContact and return the changed entity ID.',
	},
	'clientContacts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected ClientContact record. Bullhorn decides whether this entity is soft- or hard-deleted.',
	},
	'clientContacts.get': {
		riskLevel: 'read',
		description:
			"Fetch a ClientContact by ID, selecting fields listed in Bullhorn's entity reference.",
	},
	'clientContacts.list': {
		riskLevel: 'read',
		description:
			"Find clientContacts using Bullhorn's Lucene query filter. Use count and start for additional pages.",
	},
	'clientContacts.update': {
		riskLevel: 'write',
		description: 'Update supplied fields on an existing ClientContact.',
	},
	'clientCorporations.create': {
		riskLevel: 'write',
		description: 'Create a ClientCorporation and return the changed entity ID.',
	},
	'clientCorporations.get': {
		riskLevel: 'read',
		description:
			"Fetch a ClientCorporation by ID, selecting fields listed in Bullhorn's entity reference.",
	},
	'clientCorporations.list': {
		riskLevel: 'read',
		description:
			"Find clientCorporations using Bullhorn's Lucene query filter. Use count and start for additional pages.",
	},
	'clientCorporations.update': {
		riskLevel: 'write',
		description: 'Update supplied fields on an existing ClientCorporation.',
	},
	'jobOrders.create': {
		riskLevel: 'write',
		description: 'Create a JobOrder and return the changed entity ID.',
	},
	'jobOrders.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected JobOrder record. Bullhorn decides whether this entity is soft- or hard-deleted.',
	},
	'jobOrders.get': {
		riskLevel: 'read',
		description:
			"Fetch a JobOrder by ID, selecting fields listed in Bullhorn's entity reference.",
	},
	'jobOrders.list': {
		riskLevel: 'read',
		description:
			"Find jobOrders using Bullhorn's Lucene query filter. Use count and start for additional pages.",
	},
	'jobOrders.update': {
		riskLevel: 'write',
		description: 'Update supplied fields on an existing JobOrder.',
	},
	'jobSubmissions.create': {
		riskLevel: 'destructive',
		description: 'Create a JobSubmission and return the changed entity ID.',
	},
	'jobSubmissions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected JobSubmission record. Bullhorn decides whether this entity is soft- or hard-deleted.',
	},
	'jobSubmissions.get': {
		riskLevel: 'read',
		description:
			"Fetch a JobSubmission by ID, selecting fields listed in Bullhorn's entity reference.",
	},
	'jobSubmissions.list': {
		riskLevel: 'read',
		description:
			"Find jobSubmissions using Bullhorn's JPQL where filter. Use count and start for additional pages.",
	},
	'jobSubmissions.update': {
		riskLevel: 'destructive',
		description: 'Update supplied fields on an existing JobSubmission.',
	},
	'notes.create': {
		riskLevel: 'write',
		description: 'Create a Note and return the changed entity ID.',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected Note record. Bullhorn decides whether this entity is soft- or hard-deleted.',
	},
	'notes.get': {
		riskLevel: 'read',
		description:
			"Fetch a Note by ID, selecting fields listed in Bullhorn's entity reference.",
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			"Find notes using Bullhorn's Lucene query filter. Use count and start for additional pages.",
	},
	'notes.update': {
		riskLevel: 'write',
		description: 'Update supplied fields on an existing Note.',
	},
	'placements.create': {
		riskLevel: 'destructive',
		description: 'Create a Placement and return the changed entity ID.',
	},
	'placements.delete': {
		riskLevel: 'destructive',
		description:
			'Delete the selected Placement record. Bullhorn decides whether this entity is soft- or hard-deleted.',
	},
	'placements.get': {
		riskLevel: 'read',
		description:
			"Fetch a Placement by ID, selecting fields listed in Bullhorn's entity reference.",
	},
	'placements.list': {
		riskLevel: 'read',
		description:
			"Find placements using Bullhorn's Lucene query filter. Use count and start for additional pages.",
	},
	'placements.update': {
		riskLevel: 'destructive',
		description: 'Update supplied fields on an existing Placement.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof bullhornEndpointsNested>;
