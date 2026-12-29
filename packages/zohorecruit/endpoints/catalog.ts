// Generated with endpoints/operation-types.ts from the Zoho Recruit API reference:
// one entry per operation in zohorecruit-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohorecruitSchemaEntry } from './openapi-schema';
import { createZohoRecruitOperation as op } from './operations';

export const zohorecruitEndpointsNested = {
	attachments: {
		delete: op('attachments.delete'),
		download: op('attachments.download'),
		list: op('attachments.list'),
		upload: op('attachments.upload'),
	},
	customViews: {
		get: op('customViews.get'),
		list: op('customViews.list'),
	},
	fields: {
		list: op('fields.list'),
	},
	modules: {
		get: op('modules.get'),
	},
	noteTypes: {
		list: op('noteTypes.list'),
	},
	notes: {
		create: op('notes.create'),
		delete: op('notes.delete'),
		deleteMany: op('notes.deleteMany'),
		list: op('notes.list'),
		update: op('notes.update'),
		updateMany: op('notes.updateMany'),
	},
	organizations: {
		get: op('organizations.get'),
	},
	profiles: {
		get: op('profiles.get'),
		list: op('profiles.list'),
	},
	records: {
		create: op('records.create'),
		delete: op('records.delete'),
		deleteMany: op('records.deleteMany'),
		get: op('records.get'),
		list: op('records.list'),
		listDeleted: op('records.listDeleted'),
		listRelated: op('records.listRelated'),
		search: op('records.search'),
		update: op('records.update'),
		updateMany: op('records.updateMany'),
		upsert: op('records.upsert'),
	},
	relatedLists: {
		list: op('relatedLists.list'),
	},
	roles: {
		get: op('roles.get'),
		list: op('roles.list'),
	},
	submissions: {
		create: op('submissions.create'),
	},
	tags: {
		list: op('tags.list'),
	},
	users: {
		list: op('users.list'),
	},
} as const;

export const zohorecruitEndpointSchemas = {
	'attachments.delete': zohorecruitSchemaEntry('attachments.delete'),
	'attachments.download': zohorecruitSchemaEntry('attachments.download'),
	'attachments.list': zohorecruitSchemaEntry('attachments.list'),
	'attachments.upload': zohorecruitSchemaEntry('attachments.upload'),
	'customViews.get': zohorecruitSchemaEntry('customViews.get'),
	'customViews.list': zohorecruitSchemaEntry('customViews.list'),
	'fields.list': zohorecruitSchemaEntry('fields.list'),
	'modules.get': zohorecruitSchemaEntry('modules.get'),
	'noteTypes.list': zohorecruitSchemaEntry('noteTypes.list'),
	'notes.create': zohorecruitSchemaEntry('notes.create'),
	'notes.delete': zohorecruitSchemaEntry('notes.delete'),
	'notes.deleteMany': zohorecruitSchemaEntry('notes.deleteMany'),
	'notes.list': zohorecruitSchemaEntry('notes.list'),
	'notes.update': zohorecruitSchemaEntry('notes.update'),
	'notes.updateMany': zohorecruitSchemaEntry('notes.updateMany'),
	'organizations.get': zohorecruitSchemaEntry('organizations.get'),
	'profiles.get': zohorecruitSchemaEntry('profiles.get'),
	'profiles.list': zohorecruitSchemaEntry('profiles.list'),
	'records.create': zohorecruitSchemaEntry('records.create'),
	'records.delete': zohorecruitSchemaEntry('records.delete'),
	'records.deleteMany': zohorecruitSchemaEntry('records.deleteMany'),
	'records.get': zohorecruitSchemaEntry('records.get'),
	'records.list': zohorecruitSchemaEntry('records.list'),
	'records.listDeleted': zohorecruitSchemaEntry('records.listDeleted'),
	'records.listRelated': zohorecruitSchemaEntry('records.listRelated'),
	'records.search': zohorecruitSchemaEntry('records.search'),
	'records.update': zohorecruitSchemaEntry('records.update'),
	'records.updateMany': zohorecruitSchemaEntry('records.updateMany'),
	'records.upsert': zohorecruitSchemaEntry('records.upsert'),
	'relatedLists.list': zohorecruitSchemaEntry('relatedLists.list'),
	'roles.get': zohorecruitSchemaEntry('roles.get'),
	'roles.list': zohorecruitSchemaEntry('roles.list'),
	'submissions.create': zohorecruitSchemaEntry('submissions.create'),
	'tags.list': zohorecruitSchemaEntry('tags.list'),
	'users.list': zohorecruitSchemaEntry('users.list'),
} satisfies RequiredPluginEndpointSchemas<typeof zohorecruitEndpointsNested>;

export const zohorecruitEndpointMeta = {
	'attachments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a file attached to a Recruit record.',
	},
	'attachments.download': {
		riskLevel: 'read',
		description: 'Download a file attached to a Recruit record.',
	},
	'attachments.list': {
		riskLevel: 'read',
		description: 'List attachments for a Recruit record.',
	},
	'attachments.upload': {
		riskLevel: 'write',
		description:
			'Attach a file or URL to a record. Provide attachments_category or attachments_category_id.',
	},
	'customViews.get': {
		riskLevel: 'read',
		description: 'Get a custom view for a Recruit module.',
	},
	'customViews.list': {
		riskLevel: 'read',
		description: 'List custom views for a Recruit module.',
	},
	'fields.list': {
		riskLevel: 'read',
		description: 'List fields for a Recruit module.',
	},
	'modules.get': {
		riskLevel: 'read',
		description: 'Get the metadata for a Recruit module.',
	},
	'noteTypes.list': {
		riskLevel: 'read',
		description: 'List note types available in Recruit.',
	},
	'notes.create': {
		riskLevel: 'write',
		description: 'Create notes linked to Recruit records.',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one note by its record ID.',
	},
	'notes.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete notes by a comma-separated list of record IDs.',
	},
	'notes.list': {
		riskLevel: 'read',
		description: 'List notes in the connected Recruit account.',
	},
	'notes.update': {
		riskLevel: 'write',
		description: 'Update a note by its record ID.',
	},
	'notes.updateMany': {
		riskLevel: 'write',
		description: 'Update multiple notes in Recruit.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description: 'Get the connected Recruit organization.',
	},
	'profiles.get': {
		riskLevel: 'read',
		description: 'Get one of the profiles in the Recruit organization.',
	},
	'profiles.list': {
		riskLevel: 'read',
		description: 'List profiles in the Recruit organization.',
	},
	'records.create': {
		riskLevel: 'destructive',
		description: 'Create records and run the enabled Recruit workflows.',
	},
	'records.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one record from a Recruit module.',
	},
	'records.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete multiple records from a Recruit module.',
	},
	'records.get': {
		riskLevel: 'read',
		description: 'Get a record from a Recruit module.',
	},
	'records.list': {
		riskLevel: 'read',
		description: 'List records from a Recruit module.',
	},
	'records.listDeleted': {
		riskLevel: 'read',
		description: 'List record IDs deleted from a Recruit module.',
	},
	'records.listRelated': {
		riskLevel: 'read',
		description: 'List records linked to an existing record.',
	},
	'records.search': {
		riskLevel: 'read',
		description: 'Search for records in a Recruit module.',
	},
	'records.update': {
		riskLevel: 'destructive',
		description: 'Update records and run the enabled Recruit workflows.',
	},
	'records.updateMany': {
		riskLevel: 'destructive',
		description: 'Update records and run the enabled Recruit workflows.',
	},
	'records.upsert': {
		riskLevel: 'destructive',
		description: 'Insert or update records by a duplicate-check field.',
	},
	'relatedLists.list': {
		riskLevel: 'read',
		description: 'List related lists for a Recruit module.',
	},
	'roles.get': {
		riskLevel: 'read',
		description: 'Get one of the roles in the Recruit organization.',
	},
	'roles.list': {
		riskLevel: 'read',
		description: 'List roles in the Recruit organization.',
	},
	'submissions.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Submit candidates to a client or hiring manager.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'List tags for a Recruit module.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users in the connected Recruit organization.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohorecruitEndpointsNested
>;
