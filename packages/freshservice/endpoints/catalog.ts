// Generated with endpoints/operation-types.ts from the Freshservice API reference:
// one entry per operation in freshservice-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { freshserviceSchemaEntry } from './openapi-schema';
import { createFreshserviceOperation as op } from './operations';

export const freshserviceEndpointsNested = {
	agents: {
		create: op('agents.create'),
		delete: op('agents.delete'),
		forget: op('agents.forget'),
		get: op('agents.get'),
		list: op('agents.list'),
		update: op('agents.update'),
	},
	approvalChainRule: {
		update: op('approvalChainRule.update'),
	},
	approvalGroups: {
		create: op('approvalGroups.create'),
		list: op('approvalGroups.list'),
		listForChanges: op('approvalGroups.listForChanges'),
		update: op('approvalGroups.update'),
		updateForChanges: op('approvalGroups.updateForChanges'),
	},
	approvals: {
		cancel: op('approvals.cancel'),
		cancelForChanges: op('approvals.cancelForChanges'),
		create: op('approvals.create'),
		get: op('approvals.get'),
		getForChanges: op('approvals.getForChanges'),
		list: op('approvals.list'),
		listForChanges: op('approvals.listForChanges'),
	},
	assets: {
		create: op('assets.create'),
		delete: op('assets.delete'),
		get: op('assets.get'),
		list: op('assets.list'),
		update: op('assets.update'),
	},
	changes: {
		create: op('changes.create'),
		delete: op('changes.delete'),
		get: op('changes.get'),
		list: op('changes.list'),
		moveWorkspace: op('changes.moveWorkspace'),
		update: op('changes.update'),
	},
	communications: {
		create: op('communications.create'),
		get: op('communications.get'),
		list: op('communications.list'),
	},
	components: {
		create: op('components.create'),
		list: op('components.list'),
		update: op('components.update'),
	},
	contracts: {
		list: op('contracts.list'),
	},
	conversations: {
		list: op('conversations.list'),
	},
	csatResponse: {
		list: op('csatResponse.list'),
	},
	departments: {
		create: op('departments.create'),
		delete: op('departments.delete'),
		get: op('departments.get'),
		list: op('departments.list'),
		update: op('departments.update'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		update: op('groups.update'),
	},
	locations: {
		create: op('locations.create'),
		delete: op('locations.delete'),
		get: op('locations.get'),
		list: op('locations.list'),
		update: op('locations.update'),
	},
	notes: {
		create: op('notes.create'),
		createForChanges: op('notes.createForChanges'),
		createForReleases: op('notes.createForReleases'),
		delete: op('notes.delete'),
		deleteForChanges: op('notes.deleteForChanges'),
		deleteForReleases: op('notes.deleteForReleases'),
		list: op('notes.list'),
		listForChanges: op('notes.listForChanges'),
		listForReleases: op('notes.listForReleases'),
		update: op('notes.update'),
	},
	problems: {
		create: op('problems.create'),
		delete: op('problems.delete'),
		get: op('problems.get'),
		list: op('problems.list'),
		moveWorkspace: op('problems.moveWorkspace'),
		update: op('problems.update'),
	},
	releases: {
		delete: op('releases.delete'),
		get: op('releases.get'),
		list: op('releases.list'),
		moveWorkspace: op('releases.moveWorkspace'),
		update: op('releases.update'),
	},
	requesters: {
		delete: op('requesters.delete'),
		forget: op('requesters.forget'),
		get: op('requesters.get'),
		list: op('requesters.list'),
		update: op('requesters.update'),
	},
	requests: {
		list: op('requests.list'),
	},
	tasks: {
		create: op('tasks.create'),
		createForChanges: op('tasks.createForChanges'),
		createForProblems: op('tasks.createForProblems'),
		createForReleases: op('tasks.createForReleases'),
		delete: op('tasks.delete'),
		deleteForChanges: op('tasks.deleteForChanges'),
		deleteForProblems: op('tasks.deleteForProblems'),
		deleteForReleases: op('tasks.deleteForReleases'),
		list: op('tasks.list'),
		listForChanges: op('tasks.listForChanges'),
		listForProblems: op('tasks.listForProblems'),
		listForReleases: op('tasks.listForReleases'),
		update: op('tasks.update'),
		updateForChanges: op('tasks.updateForChanges'),
		updateForProblems: op('tasks.updateForProblems'),
	},
	tickets: {
		create: op('tickets.create'),
		createChildTicket: op('tickets.createChildTicket'),
		createRequestedItems: op('tickets.createRequestedItems'),
		delete: op('tickets.delete'),
		demote: op('tickets.demote'),
		get: op('tickets.get'),
		list: op('tickets.list'),
		listActivities: op('tickets.listActivities'),
		listRequestedItems: op('tickets.listRequestedItems'),
		moveWorkspace: op('tickets.moveWorkspace'),
		promote: op('tickets.promote'),
		search: op('tickets.search'),
		update: op('tickets.update'),
		updateRequestedItems: op('tickets.updateRequestedItems'),
	},
} as const;

export const freshserviceEndpointSchemas = {
	'agents.create': freshserviceSchemaEntry('agents.create'),
	'agents.delete': freshserviceSchemaEntry('agents.delete'),
	'agents.forget': freshserviceSchemaEntry('agents.forget'),
	'agents.get': freshserviceSchemaEntry('agents.get'),
	'agents.list': freshserviceSchemaEntry('agents.list'),
	'agents.update': freshserviceSchemaEntry('agents.update'),
	'approvalChainRule.update': freshserviceSchemaEntry(
		'approvalChainRule.update',
	),
	'approvalGroups.create': freshserviceSchemaEntry('approvalGroups.create'),
	'approvalGroups.list': freshserviceSchemaEntry('approvalGroups.list'),
	'approvalGroups.listForChanges': freshserviceSchemaEntry(
		'approvalGroups.listForChanges',
	),
	'approvalGroups.update': freshserviceSchemaEntry('approvalGroups.update'),
	'approvalGroups.updateForChanges': freshserviceSchemaEntry(
		'approvalGroups.updateForChanges',
	),
	'approvals.cancel': freshserviceSchemaEntry('approvals.cancel'),
	'approvals.cancelForChanges': freshserviceSchemaEntry(
		'approvals.cancelForChanges',
	),
	'approvals.create': freshserviceSchemaEntry('approvals.create'),
	'approvals.get': freshserviceSchemaEntry('approvals.get'),
	'approvals.getForChanges': freshserviceSchemaEntry('approvals.getForChanges'),
	'approvals.list': freshserviceSchemaEntry('approvals.list'),
	'approvals.listForChanges': freshserviceSchemaEntry(
		'approvals.listForChanges',
	),
	'assets.create': freshserviceSchemaEntry('assets.create'),
	'assets.delete': freshserviceSchemaEntry('assets.delete'),
	'assets.get': freshserviceSchemaEntry('assets.get'),
	'assets.list': freshserviceSchemaEntry('assets.list'),
	'assets.update': freshserviceSchemaEntry('assets.update'),
	'changes.create': freshserviceSchemaEntry('changes.create'),
	'changes.delete': freshserviceSchemaEntry('changes.delete'),
	'changes.get': freshserviceSchemaEntry('changes.get'),
	'changes.list': freshserviceSchemaEntry('changes.list'),
	'changes.moveWorkspace': freshserviceSchemaEntry('changes.moveWorkspace'),
	'changes.update': freshserviceSchemaEntry('changes.update'),
	'communications.create': freshserviceSchemaEntry('communications.create'),
	'communications.get': freshserviceSchemaEntry('communications.get'),
	'communications.list': freshserviceSchemaEntry('communications.list'),
	'components.create': freshserviceSchemaEntry('components.create'),
	'components.list': freshserviceSchemaEntry('components.list'),
	'components.update': freshserviceSchemaEntry('components.update'),
	'contracts.list': freshserviceSchemaEntry('contracts.list'),
	'conversations.list': freshserviceSchemaEntry('conversations.list'),
	'csatResponse.list': freshserviceSchemaEntry('csatResponse.list'),
	'departments.create': freshserviceSchemaEntry('departments.create'),
	'departments.delete': freshserviceSchemaEntry('departments.delete'),
	'departments.get': freshserviceSchemaEntry('departments.get'),
	'departments.list': freshserviceSchemaEntry('departments.list'),
	'departments.update': freshserviceSchemaEntry('departments.update'),
	'groups.create': freshserviceSchemaEntry('groups.create'),
	'groups.delete': freshserviceSchemaEntry('groups.delete'),
	'groups.get': freshserviceSchemaEntry('groups.get'),
	'groups.list': freshserviceSchemaEntry('groups.list'),
	'groups.update': freshserviceSchemaEntry('groups.update'),
	'locations.create': freshserviceSchemaEntry('locations.create'),
	'locations.delete': freshserviceSchemaEntry('locations.delete'),
	'locations.get': freshserviceSchemaEntry('locations.get'),
	'locations.list': freshserviceSchemaEntry('locations.list'),
	'locations.update': freshserviceSchemaEntry('locations.update'),
	'notes.create': freshserviceSchemaEntry('notes.create'),
	'notes.createForChanges': freshserviceSchemaEntry('notes.createForChanges'),
	'notes.createForReleases': freshserviceSchemaEntry('notes.createForReleases'),
	'notes.delete': freshserviceSchemaEntry('notes.delete'),
	'notes.deleteForChanges': freshserviceSchemaEntry('notes.deleteForChanges'),
	'notes.deleteForReleases': freshserviceSchemaEntry('notes.deleteForReleases'),
	'notes.list': freshserviceSchemaEntry('notes.list'),
	'notes.listForChanges': freshserviceSchemaEntry('notes.listForChanges'),
	'notes.listForReleases': freshserviceSchemaEntry('notes.listForReleases'),
	'notes.update': freshserviceSchemaEntry('notes.update'),
	'problems.create': freshserviceSchemaEntry('problems.create'),
	'problems.delete': freshserviceSchemaEntry('problems.delete'),
	'problems.get': freshserviceSchemaEntry('problems.get'),
	'problems.list': freshserviceSchemaEntry('problems.list'),
	'problems.moveWorkspace': freshserviceSchemaEntry('problems.moveWorkspace'),
	'problems.update': freshserviceSchemaEntry('problems.update'),
	'releases.delete': freshserviceSchemaEntry('releases.delete'),
	'releases.get': freshserviceSchemaEntry('releases.get'),
	'releases.list': freshserviceSchemaEntry('releases.list'),
	'releases.moveWorkspace': freshserviceSchemaEntry('releases.moveWorkspace'),
	'releases.update': freshserviceSchemaEntry('releases.update'),
	'requesters.delete': freshserviceSchemaEntry('requesters.delete'),
	'requesters.forget': freshserviceSchemaEntry('requesters.forget'),
	'requesters.get': freshserviceSchemaEntry('requesters.get'),
	'requesters.list': freshserviceSchemaEntry('requesters.list'),
	'requesters.update': freshserviceSchemaEntry('requesters.update'),
	'requests.list': freshserviceSchemaEntry('requests.list'),
	'tasks.create': freshserviceSchemaEntry('tasks.create'),
	'tasks.createForChanges': freshserviceSchemaEntry('tasks.createForChanges'),
	'tasks.createForProblems': freshserviceSchemaEntry('tasks.createForProblems'),
	'tasks.createForReleases': freshserviceSchemaEntry('tasks.createForReleases'),
	'tasks.delete': freshserviceSchemaEntry('tasks.delete'),
	'tasks.deleteForChanges': freshserviceSchemaEntry('tasks.deleteForChanges'),
	'tasks.deleteForProblems': freshserviceSchemaEntry('tasks.deleteForProblems'),
	'tasks.deleteForReleases': freshserviceSchemaEntry('tasks.deleteForReleases'),
	'tasks.list': freshserviceSchemaEntry('tasks.list'),
	'tasks.listForChanges': freshserviceSchemaEntry('tasks.listForChanges'),
	'tasks.listForProblems': freshserviceSchemaEntry('tasks.listForProblems'),
	'tasks.listForReleases': freshserviceSchemaEntry('tasks.listForReleases'),
	'tasks.update': freshserviceSchemaEntry('tasks.update'),
	'tasks.updateForChanges': freshserviceSchemaEntry('tasks.updateForChanges'),
	'tasks.updateForProblems': freshserviceSchemaEntry('tasks.updateForProblems'),
	'tickets.create': freshserviceSchemaEntry('tickets.create'),
	'tickets.createChildTicket': freshserviceSchemaEntry(
		'tickets.createChildTicket',
	),
	'tickets.createRequestedItems': freshserviceSchemaEntry(
		'tickets.createRequestedItems',
	),
	'tickets.delete': freshserviceSchemaEntry('tickets.delete'),
	'tickets.demote': freshserviceSchemaEntry('tickets.demote'),
	'tickets.get': freshserviceSchemaEntry('tickets.get'),
	'tickets.list': freshserviceSchemaEntry('tickets.list'),
	'tickets.listActivities': freshserviceSchemaEntry('tickets.listActivities'),
	'tickets.listRequestedItems': freshserviceSchemaEntry(
		'tickets.listRequestedItems',
	),
	'tickets.moveWorkspace': freshserviceSchemaEntry('tickets.moveWorkspace'),
	'tickets.promote': freshserviceSchemaEntry('tickets.promote'),
	'tickets.search': freshserviceSchemaEntry('tickets.search'),
	'tickets.update': freshserviceSchemaEntry('tickets.update'),
	'tickets.updateRequestedItems': freshserviceSchemaEntry(
		'tickets.updateRequestedItems',
	),
} satisfies RequiredPluginEndpointSchemas<typeof freshserviceEndpointsNested>;

export const freshserviceEndpointMeta = {
	'agents.create': {
		riskLevel: 'write',
		description: 'Create an Agent in Freshservice.',
	},
	'agents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deactivate an Agent in Freshservice.',
	},
	'agents.forget': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Forget an Agent in Freshservice.',
	},
	'agents.get': {
		riskLevel: 'read',
		description: 'View an Agent in Freshservice.',
	},
	'agents.list': {
		riskLevel: 'read',
		description: 'List all Agents in Freshservice.',
	},
	'agents.update': {
		riskLevel: 'write',
		description: 'Update an Agent in Freshservice.',
	},
	'approvalChainRule.update': {
		riskLevel: 'write',
		description: 'Update approval chain rule for a service request',
	},
	'approvalGroups.create': {
		riskLevel: 'write',
		description: 'Create Approval Groups for a Service Request',
	},
	'approvalGroups.list': {
		riskLevel: 'read',
		description: 'List all Ticket Approval Groups',
	},
	'approvalGroups.listForChanges': {
		riskLevel: 'read',
		description: 'List all Approval Groups within a Change',
	},
	'approvalGroups.update': {
		riskLevel: 'write',
		description: 'Update Approval Group In A Service Request',
	},
	'approvalGroups.updateForChanges': {
		riskLevel: 'write',
		description: 'Update Approval Group In A Change Request',
	},
	'approvals.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel an approval in Freshservice.',
	},
	'approvals.cancelForChanges': {
		riskLevel: 'destructive',
		description: 'Cancel a Change Approval',
	},
	'approvals.create': {
		riskLevel: 'destructive',
		description: 'Request Approval for a Service Request',
	},
	'approvals.get': {
		riskLevel: 'read',
		description: 'View an Approval in Freshservice.',
	},
	'approvals.getForChanges': {
		riskLevel: 'read',
		description: 'View a Change Approval',
	},
	'approvals.list': {
		riskLevel: 'read',
		description: 'List all Ticket Approvals',
	},
	'approvals.listForChanges': {
		riskLevel: 'read',
		description: 'List all Change Approvals',
	},
	'assets.create': {
		riskLevel: 'write',
		description: 'Create an Asset in Freshservice.',
	},
	'assets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Asset in Freshservice.',
	},
	'assets.get': {
		riskLevel: 'read',
		description: 'View an Asset in Freshservice.',
	},
	'assets.list': {
		riskLevel: 'read',
		description: 'List assets in Freshservice.',
	},
	'assets.update': {
		riskLevel: 'write',
		description: 'Update an Asset in Freshservice.',
	},
	'changes.create': {
		riskLevel: 'write',
		description: 'Create a Change in Freshservice.',
	},
	'changes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Change in Freshservice.',
	},
	'changes.get': {
		riskLevel: 'read',
		description: 'View a Change in Freshservice.',
	},
	'changes.list': {
		riskLevel: 'read',
		description: 'View List of Changes',
	},
	'changes.moveWorkspace': {
		riskLevel: 'write',
		description: 'Move a Change in Freshservice.',
	},
	'changes.update': {
		riskLevel: 'write',
		description: 'Update a Change in Freshservice.',
	},
	'communications.create': {
		riskLevel: 'destructive',
		description: 'Trigger email for a major incident',
	},
	'communications.get': {
		riskLevel: 'read',
		description: 'Retrieve specific emails using ID',
	},
	'communications.list': {
		riskLevel: 'read',
		description: 'Retrieve emails related to a ticket',
	},
	'components.create': {
		riskLevel: 'write',
		description: 'Create a Component in Freshservice.',
	},
	'components.list': {
		riskLevel: 'read',
		description: 'List all Asset Components',
	},
	'components.update': {
		riskLevel: 'write',
		description: 'Update a Component in Freshservice.',
	},
	'contracts.list': {
		riskLevel: 'read',
		description: 'List all associated Contracts',
	},
	'conversations.list': {
		riskLevel: 'read',
		description: 'List all Conversations of a Ticket',
	},
	'csatResponse.list': {
		riskLevel: 'read',
		description: 'CSAT Response in Freshservice.',
	},
	'departments.create': {
		riskLevel: 'write',
		description: 'Create a Department in Freshservice.',
	},
	'departments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Department in Freshservice.',
	},
	'departments.get': {
		riskLevel: 'read',
		description: 'View a Department in Freshservice.',
	},
	'departments.list': {
		riskLevel: 'read',
		description: 'List all Departments',
	},
	'departments.update': {
		riskLevel: 'write',
		description: 'Update a Department in Freshservice.',
	},
	'groups.create': {
		riskLevel: 'write',
		description: 'Create a Group in Freshservice.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Group in Freshservice.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'View a Group in Freshservice.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List all Groups in Freshservice.',
	},
	'groups.update': {
		riskLevel: 'write',
		description: 'Update a Group in Freshservice.',
	},
	'locations.create': {
		riskLevel: 'write',
		description: 'Create a Location in Freshservice.',
	},
	'locations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Location in Freshservice.',
	},
	'locations.get': {
		riskLevel: 'read',
		description: 'View a Location in Freshservice.',
	},
	'locations.list': {
		riskLevel: 'read',
		description: 'List all Locations in Freshservice.',
	},
	'locations.update': {
		riskLevel: 'write',
		description: 'Update a Location in Freshservice.',
	},
	'notes.create': {
		riskLevel: 'write',
		description: 'Create a note in Freshservice.',
	},
	'notes.createForChanges': {
		riskLevel: 'write',
		description: 'Create a Note in Freshservice.',
	},
	'notes.createForReleases': {
		riskLevel: 'write',
		description: 'Create a note in Freshservice.',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a note in Freshservice.',
	},
	'notes.deleteForChanges': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Note in Freshservice.',
	},
	'notes.deleteForReleases': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a note in Freshservice.',
	},
	'notes.list': {
		riskLevel: 'read',
		description: 'View all notes in Freshservice.',
	},
	'notes.listForChanges': {
		riskLevel: 'read',
		description: 'View all Notes in Freshservice.',
	},
	'notes.listForReleases': {
		riskLevel: 'read',
		description: 'View all notes in Freshservice.',
	},
	'notes.update': {
		riskLevel: 'write',
		description: 'Update a Note in Freshservice.',
	},
	'problems.create': {
		riskLevel: 'write',
		description: 'Create a Problem in Freshservice.',
	},
	'problems.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Problem in Freshservice.',
	},
	'problems.get': {
		riskLevel: 'read',
		description: 'View a Problem in Freshservice.',
	},
	'problems.list': {
		riskLevel: 'read',
		description: 'View List of Problems',
	},
	'problems.moveWorkspace': {
		riskLevel: 'write',
		description: 'Move a Problem in Freshservice.',
	},
	'problems.update': {
		riskLevel: 'write',
		description: 'Update a Problem in Freshservice.',
	},
	'releases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Release in Freshservice.',
	},
	'releases.get': {
		riskLevel: 'read',
		description: 'View a Release in Freshservice.',
	},
	'releases.list': {
		riskLevel: 'read',
		description: 'Filter Releases in Freshservice.',
	},
	'releases.moveWorkspace': {
		riskLevel: 'write',
		description: 'Move a Release in Freshservice.',
	},
	'releases.update': {
		riskLevel: 'write',
		description: 'Update a Release in Freshservice.',
	},
	'requesters.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deactivate a Requester/Contact',
	},
	'requesters.forget': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Forget a Requester/Contact',
	},
	'requesters.get': {
		riskLevel: 'read',
		description: 'View a Requester/Contact',
	},
	'requesters.list': {
		riskLevel: 'read',
		description: 'List All Requesters/Contacts',
	},
	'requesters.update': {
		riskLevel: 'write',
		description: 'Update a Requester/Contact',
	},
	'requests.list': {
		riskLevel: 'read',
		description: 'List all Associated Requests',
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Create a Task in Freshservice.',
	},
	'tasks.createForChanges': {
		riskLevel: 'write',
		description: 'Create a Task in Freshservice.',
	},
	'tasks.createForProblems': {
		riskLevel: 'write',
		description: 'Create a Task in Freshservice.',
	},
	'tasks.createForReleases': {
		riskLevel: 'write',
		description: 'Create a Task in Freshservice.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Task in Freshservice.',
	},
	'tasks.deleteForChanges': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Task in Freshservice.',
	},
	'tasks.deleteForProblems': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Task in Freshservice.',
	},
	'tasks.deleteForReleases': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Task in Freshservice.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'View all Tasks in Freshservice.',
	},
	'tasks.listForChanges': {
		riskLevel: 'read',
		description: 'View all Tasks in Freshservice.',
	},
	'tasks.listForProblems': {
		riskLevel: 'read',
		description: 'View all Tasks in Freshservice.',
	},
	'tasks.listForReleases': {
		riskLevel: 'read',
		description: 'View all Tasks in Freshservice.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description: 'Update a Task in Freshservice.',
	},
	'tasks.updateForChanges': {
		riskLevel: 'write',
		description: 'Update a Task in Freshservice.',
	},
	'tasks.updateForProblems': {
		riskLevel: 'write',
		description: 'Update a Task in Freshservice.',
	},
	'tickets.create': {
		riskLevel: 'destructive',
		description: 'Create a Ticket in Freshservice.',
	},
	'tickets.createChildTicket': {
		riskLevel: 'destructive',
		description: 'Create a Child Ticket',
	},
	'tickets.createRequestedItems': {
		riskLevel: 'write',
		description: 'Add Catalog Item to Existing Service Request',
	},
	'tickets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Ticket in Freshservice.',
	},
	'tickets.demote': {
		riskLevel: 'write',
		description: 'Demote an incident from a major incident',
	},
	'tickets.get': {
		riskLevel: 'read',
		description: 'View a Ticket in Freshservice.',
	},
	'tickets.list': {
		riskLevel: 'read',
		description: 'View List of Tickets',
	},
	'tickets.listActivities': {
		riskLevel: 'read',
		description: 'Get Ticket Activity in Freshservice.',
	},
	'tickets.listRequestedItems': {
		riskLevel: 'read',
		description: 'View Requested Items of a Service Request',
	},
	'tickets.moveWorkspace': {
		riskLevel: 'write',
		description: 'Move a Ticket in Freshservice.',
	},
	'tickets.promote': {
		riskLevel: 'write',
		description: 'Promote an incident to a major incident',
	},
	'tickets.search': {
		riskLevel: 'read',
		description: 'Filter Tickets in Freshservice.',
	},
	'tickets.update': {
		riskLevel: 'write',
		description: 'Update a Ticket in Freshservice.',
	},
	'tickets.updateRequestedItems': {
		riskLevel: 'write',
		description: 'Update Requested Items of a Service Request',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof freshserviceEndpointsNested
>;
