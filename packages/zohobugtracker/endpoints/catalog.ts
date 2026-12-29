// Generated with endpoints/operation-types.ts from the ZohoBugTracker API reference:
// one entry per operation in zohobugtracker-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohobugtrackerSchemaEntry } from './openapi-schema';
import { createZohoBugTrackerOperation as op } from './operations';

export const zohobugtrackerEndpointsNested = {
	bugs: {
		activities: {
			list: op('bugs.activities.list'),
		},
		attachments: {
			list: op('bugs.attachments.list'),
		},
		comments: {
			create: op('bugs.comments.create'),
			delete: op('bugs.comments.delete'),
			list: op('bugs.comments.list'),
			listMany: op('bugs.comments.listMany'),
		},
		create: op('bugs.create'),
		customFields: {
			list: op('bugs.customFields.list'),
		},
		customViews: {
			list: op('bugs.customViews.list'),
		},
		defaultFields: {
			list: op('bugs.defaultFields.list'),
		},
		delete: op('bugs.delete'),
		followers: {
			create: op('bugs.followers.create'),
			delete: op('bugs.followers.delete'),
			list: op('bugs.followers.list'),
		},
		get: op('bugs.get'),
		list: op('bugs.list'),
		renamedFields: {
			list: op('bugs.renamedFields.list'),
		},
		resolution: {
			get: op('bugs.resolution.get'),
		},
		timer: {
			get: op('bugs.timer.get'),
		},
		update: op('bugs.update'),
	},
	portals: {
		list: op('portals.list'),
	},
	projects: {
		create: op('projects.create'),
		customFields: {
			list: op('projects.customFields.list'),
		},
		delete: op('projects.delete'),
		get: op('projects.get'),
		list: op('projects.list'),
		update: op('projects.update'),
	},
} as const;

export const zohobugtrackerEndpointSchemas = {
	'bugs.activities.list': zohobugtrackerSchemaEntry('bugs.activities.list'),
	'bugs.attachments.list': zohobugtrackerSchemaEntry('bugs.attachments.list'),
	'bugs.comments.create': zohobugtrackerSchemaEntry('bugs.comments.create'),
	'bugs.comments.delete': zohobugtrackerSchemaEntry('bugs.comments.delete'),
	'bugs.comments.list': zohobugtrackerSchemaEntry('bugs.comments.list'),
	'bugs.comments.listMany': zohobugtrackerSchemaEntry('bugs.comments.listMany'),
	'bugs.create': zohobugtrackerSchemaEntry('bugs.create'),
	'bugs.customFields.list': zohobugtrackerSchemaEntry('bugs.customFields.list'),
	'bugs.customViews.list': zohobugtrackerSchemaEntry('bugs.customViews.list'),
	'bugs.defaultFields.list': zohobugtrackerSchemaEntry(
		'bugs.defaultFields.list',
	),
	'bugs.delete': zohobugtrackerSchemaEntry('bugs.delete'),
	'bugs.followers.create': zohobugtrackerSchemaEntry('bugs.followers.create'),
	'bugs.followers.delete': zohobugtrackerSchemaEntry('bugs.followers.delete'),
	'bugs.followers.list': zohobugtrackerSchemaEntry('bugs.followers.list'),
	'bugs.get': zohobugtrackerSchemaEntry('bugs.get'),
	'bugs.list': zohobugtrackerSchemaEntry('bugs.list'),
	'bugs.renamedFields.list': zohobugtrackerSchemaEntry(
		'bugs.renamedFields.list',
	),
	'bugs.resolution.get': zohobugtrackerSchemaEntry('bugs.resolution.get'),
	'bugs.timer.get': zohobugtrackerSchemaEntry('bugs.timer.get'),
	'bugs.update': zohobugtrackerSchemaEntry('bugs.update'),
	'portals.list': zohobugtrackerSchemaEntry('portals.list'),
	'projects.create': zohobugtrackerSchemaEntry('projects.create'),
	'projects.customFields.list': zohobugtrackerSchemaEntry(
		'projects.customFields.list',
	),
	'projects.delete': zohobugtrackerSchemaEntry('projects.delete'),
	'projects.get': zohobugtrackerSchemaEntry('projects.get'),
	'projects.list': zohobugtrackerSchemaEntry('projects.list'),
	'projects.update': zohobugtrackerSchemaEntry('projects.update'),
} satisfies RequiredPluginEndpointSchemas<typeof zohobugtrackerEndpointsNested>;

export const zohobugtrackerEndpointMeta = {
	'bugs.activities.list': {
		riskLevel: 'read',
		description: 'Bugs Activities.',
	},
	'bugs.attachments.list': {
		riskLevel: 'read',
		description: 'Get Bug Attachments.',
	},
	'bugs.comments.create': {
		riskLevel: 'destructive',
		description: 'Add Comment.',
	},
	'bugs.comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Comment.',
	},
	'bugs.comments.list': {
		riskLevel: 'read',
		description: 'Get Comment.',
	},
	'bugs.comments.listMany': {
		riskLevel: 'read',
		description: 'Get Comments for Multiple Bugs.',
	},
	'bugs.create': {
		riskLevel: 'destructive',
		description: 'Create a Bug.',
	},
	'bugs.customFields.list': {
		riskLevel: 'read',
		description: 'Bugs Custom Fields.',
	},
	'bugs.customViews.list': {
		riskLevel: 'read',
		description: 'Get Bug Custom Views.',
	},
	'bugs.defaultFields.list': {
		riskLevel: 'read',
		description: 'Bugs Default Fields.',
	},
	'bugs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Bug.',
	},
	'bugs.followers.create': {
		riskLevel: 'destructive',
		description: 'Add Bug Follower.',
	},
	'bugs.followers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Bug Follower.',
	},
	'bugs.followers.list': {
		riskLevel: 'read',
		description: 'Get Bug Followers.',
	},
	'bugs.get': {
		riskLevel: 'read',
		description: 'Bug Details.',
	},
	'bugs.list': {
		riskLevel: 'read',
		description: 'All Bugs.',
	},
	'bugs.renamedFields.list': {
		riskLevel: 'read',
		description: 'Get Renamed Value.',
	},
	'bugs.resolution.get': {
		riskLevel: 'read',
		description: 'Get Bug Resolution.',
	},
	'bugs.timer.get': {
		riskLevel: 'read',
		description: 'Get Bug Timer.',
	},
	'bugs.update': {
		riskLevel: 'destructive',
		description: 'Update a Bug.',
	},
	'portals.list': {
		riskLevel: 'read',
		description: 'All Portals.',
	},
	'projects.create': {
		riskLevel: 'destructive',
		description: 'Create a Project.',
	},
	'projects.customFields.list': {
		riskLevel: 'read',
		description: 'Get Project Custom Fields.',
	},
	'projects.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Project.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Project Details.',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'All Projects.',
	},
	'projects.update': {
		riskLevel: 'write',
		description: 'Update a Project.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohobugtrackerEndpointsNested
>;
