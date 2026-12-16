// Generated with endpoints/operation-types.ts from the Zoho People API reference:
// one entry per operation in zohopeople-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohopeopleSchemaEntry } from './openapi-schema';
import { createZohoPeopleOperation as op } from './operations';

export const zohopeopleEndpointsNested = {
	attendance: {
		createMany: op('attendance.createMany'),
		delete: op('attendance.delete'),
		deleteMany: op('attendance.deleteMany'),
		get: op('attendance.get'),
		list: op('attendance.list'),
		update: op('attendance.update'),
	},
	clients: {
		deleteMany: op('clients.deleteMany'),
		get: op('clients.get'),
		list: op('clients.list'),
	},
	holidays: {
		create: op('holidays.create'),
		delete: op('holidays.delete'),
		get: op('holidays.get'),
		list: op('holidays.list'),
		update: op('holidays.update'),
	},
	jobs: {
		deleteMany: op('jobs.deleteMany'),
		get: op('jobs.get'),
		list: op('jobs.list'),
		updateStatus: op('jobs.updateStatus'),
	},
	leaveGrants: {
		cancel: op('leaveGrants.cancel'),
		create: op('leaveGrants.create'),
		delete: op('leaveGrants.delete'),
		get: op('leaveGrants.get'),
		list: op('leaveGrants.list'),
		update: op('leaveGrants.update'),
	},
	leaves: {
		cancel: op('leaves.cancel'),
		create: op('leaves.create'),
		delete: op('leaves.delete'),
		get: op('leaves.get'),
		list: op('leaves.list'),
		update: op('leaves.update'),
	},
	projects: {
		deleteMany: op('projects.deleteMany'),
		get: op('projects.get'),
		list: op('projects.list'),
		updateStatus: op('projects.updateStatus'),
	},
	shiftMappings: {
		create: op('shiftMappings.create'),
		delete: op('shiftMappings.delete'),
		get: op('shiftMappings.get'),
		list: op('shiftMappings.list'),
	},
	shifts: {
		listSchedules: op('shifts.listSchedules'),
	},
} as const;

export const zohopeopleEndpointSchemas = {
	'attendance.createMany': zohopeopleSchemaEntry('attendance.createMany'),
	'attendance.delete': zohopeopleSchemaEntry('attendance.delete'),
	'attendance.deleteMany': zohopeopleSchemaEntry('attendance.deleteMany'),
	'attendance.get': zohopeopleSchemaEntry('attendance.get'),
	'attendance.list': zohopeopleSchemaEntry('attendance.list'),
	'attendance.update': zohopeopleSchemaEntry('attendance.update'),
	'clients.deleteMany': zohopeopleSchemaEntry('clients.deleteMany'),
	'clients.get': zohopeopleSchemaEntry('clients.get'),
	'clients.list': zohopeopleSchemaEntry('clients.list'),
	'holidays.create': zohopeopleSchemaEntry('holidays.create'),
	'holidays.delete': zohopeopleSchemaEntry('holidays.delete'),
	'holidays.get': zohopeopleSchemaEntry('holidays.get'),
	'holidays.list': zohopeopleSchemaEntry('holidays.list'),
	'holidays.update': zohopeopleSchemaEntry('holidays.update'),
	'jobs.deleteMany': zohopeopleSchemaEntry('jobs.deleteMany'),
	'jobs.get': zohopeopleSchemaEntry('jobs.get'),
	'jobs.list': zohopeopleSchemaEntry('jobs.list'),
	'jobs.updateStatus': zohopeopleSchemaEntry('jobs.updateStatus'),
	'leaveGrants.cancel': zohopeopleSchemaEntry('leaveGrants.cancel'),
	'leaveGrants.create': zohopeopleSchemaEntry('leaveGrants.create'),
	'leaveGrants.delete': zohopeopleSchemaEntry('leaveGrants.delete'),
	'leaveGrants.get': zohopeopleSchemaEntry('leaveGrants.get'),
	'leaveGrants.list': zohopeopleSchemaEntry('leaveGrants.list'),
	'leaveGrants.update': zohopeopleSchemaEntry('leaveGrants.update'),
	'leaves.cancel': zohopeopleSchemaEntry('leaves.cancel'),
	'leaves.create': zohopeopleSchemaEntry('leaves.create'),
	'leaves.delete': zohopeopleSchemaEntry('leaves.delete'),
	'leaves.get': zohopeopleSchemaEntry('leaves.get'),
	'leaves.list': zohopeopleSchemaEntry('leaves.list'),
	'leaves.update': zohopeopleSchemaEntry('leaves.update'),
	'projects.deleteMany': zohopeopleSchemaEntry('projects.deleteMany'),
	'projects.get': zohopeopleSchemaEntry('projects.get'),
	'projects.list': zohopeopleSchemaEntry('projects.list'),
	'projects.updateStatus': zohopeopleSchemaEntry('projects.updateStatus'),
	'shiftMappings.create': zohopeopleSchemaEntry('shiftMappings.create'),
	'shiftMappings.delete': zohopeopleSchemaEntry('shiftMappings.delete'),
	'shiftMappings.get': zohopeopleSchemaEntry('shiftMappings.get'),
	'shiftMappings.list': zohopeopleSchemaEntry('shiftMappings.list'),
	'shifts.listSchedules': zohopeopleSchemaEntry('shifts.listSchedules'),
} satisfies RequiredPluginEndpointSchemas<typeof zohopeopleEndpointsNested>;

export const zohopeopleEndpointMeta = {
	'attendance.createMany': {
		riskLevel: 'write',
		description: 'Add Entries in Zoho People.',
	},
	'attendance.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Specific Entry in Zoho People.',
	},
	'attendance.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Entries in Zoho People.',
	},
	'attendance.get': {
		riskLevel: 'read',
		description: 'Get Specific Entry in Zoho People.',
	},
	'attendance.list': {
		riskLevel: 'read',
		description: 'Get Entries in Zoho People.',
	},
	'attendance.update': {
		riskLevel: 'write',
		description: 'Edit Entry in Zoho People.',
	},
	'clients.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Clients in Zoho People.',
	},
	'clients.get': {
		riskLevel: 'read',
		description: 'Get Client Details in Zoho People.',
	},
	'clients.list': {
		riskLevel: 'read',
		description: 'Get Clients in Zoho People.',
	},
	'holidays.create': {
		riskLevel: 'destructive',
		description: 'Add Holiday in Zoho People.',
	},
	'holidays.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Holiday in Zoho People.',
	},
	'holidays.get': {
		riskLevel: 'read',
		description: 'Get Specific Holiday in Zoho People.',
	},
	'holidays.list': {
		riskLevel: 'read',
		description: 'Get Holidays List in Zoho People.',
	},
	'holidays.update': {
		riskLevel: 'destructive',
		description: 'Edit Holiday in Zoho People.',
	},
	'jobs.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Jobs in Zoho People.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Get Jobs Details in Zoho People.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description: 'Get Jobs List in Zoho People.',
	},
	'jobs.updateStatus': {
		riskLevel: 'write',
		description: 'Change Job Status in Zoho People.',
	},
	'leaveGrants.cancel': {
		riskLevel: 'write',
		description: 'Cancel Leave Grant Request in Zoho People.',
	},
	'leaveGrants.create': {
		riskLevel: 'write',
		description: 'Add Leave Grant Requests in Zoho People.',
	},
	'leaveGrants.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Leave Grant Requests in Zoho People.',
	},
	'leaveGrants.get': {
		riskLevel: 'read',
		description: 'Get Specific Leave Grant Requests in Zoho People.',
	},
	'leaveGrants.list': {
		riskLevel: 'read',
		description: 'Get Leave Grant Request in Zoho People.',
	},
	'leaveGrants.update': {
		riskLevel: 'write',
		description: 'Edit Leave Grant Requests in Zoho People.',
	},
	'leaves.cancel': {
		riskLevel: 'write',
		description: 'Cancel Leave Request in Zoho People.',
	},
	'leaves.create': {
		riskLevel: 'write',
		description: 'Add Leave Request in Zoho People.',
	},
	'leaves.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Leave Requests in Zoho People.',
	},
	'leaves.get': {
		riskLevel: 'read',
		description: 'Get Specific Leave Request in Zoho People.',
	},
	'leaves.list': {
		riskLevel: 'read',
		description: 'Get Leave Requests in Zoho People.',
	},
	'leaves.update': {
		riskLevel: 'write',
		description: 'Edit Leave Request in Zoho People.',
	},
	'projects.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Projects in Zoho People.',
	},
	'projects.get': {
		riskLevel: 'read',
		description: 'Get Project Details in Zoho People.',
	},
	'projects.list': {
		riskLevel: 'read',
		description: 'Get Projects List in Zoho People.',
	},
	'projects.updateStatus': {
		riskLevel: 'write',
		description: 'Change Project Status in Zoho People.',
	},
	'shiftMappings.create': {
		riskLevel: 'write',
		description: 'Map Shift in Zoho People.',
	},
	'shiftMappings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Shift Mapping in Zoho People.',
	},
	'shiftMappings.get': {
		riskLevel: 'read',
		description: 'Get Specific Mapping in Zoho People.',
	},
	'shiftMappings.list': {
		riskLevel: 'read',
		description: 'Get Mapping in Zoho People.',
	},
	'shifts.listSchedules': {
		riskLevel: 'read',
		description: 'Get Schedule in Zoho People.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohopeopleEndpointsNested
>;
