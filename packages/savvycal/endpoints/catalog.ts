// Generated with endpoints/operation-types.ts from Savvycal's OpenAPI spec:
// one entry per operation in savvycal-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { savvycalSchemaEntry } from './openapi-schema';
import { createSavvycalOperation as op } from './operations';

export const savvycalEndpointsNested = {
	events: {
		cancel: op('events.cancel'),
		create: op('events.create'),
		get: op('events.get'),
		list: op('events.list'),
	},
	links: {
		create: op('links.create'),
		createInScope: op('links.createInScope'),
		delete: op('links.delete'),
		duplicate: op('links.duplicate'),
		get: op('links.get'),
		list: op('links.list'),
		toggle: op('links.toggle'),
		update: op('links.update'),
	},
	slots: {
		list: op('slots.list'),
	},
	timeZones: {
		get: op('timeZones.get'),
		list: op('timeZones.list'),
	},
	users: {
		me: op('users.me'),
	},
	webhookSubscriptions: {
		create: op('webhookSubscriptions.create'),
		delete: op('webhookSubscriptions.delete'),
		get: op('webhookSubscriptions.get'),
		list: op('webhookSubscriptions.list'),
	},
	workflowRules: {
		list: op('workflowRules.list'),
	},
	workflows: {
		list: op('workflows.list'),
	},
} as const;

export const savvycalEndpointSchemas = {
	'events.cancel': savvycalSchemaEntry('events.cancel'),
	'events.create': savvycalSchemaEntry('events.create'),
	'events.get': savvycalSchemaEntry('events.get'),
	'events.list': savvycalSchemaEntry('events.list'),
	'links.create': savvycalSchemaEntry('links.create'),
	'links.createInScope': savvycalSchemaEntry('links.createInScope'),
	'links.delete': savvycalSchemaEntry('links.delete'),
	'links.duplicate': savvycalSchemaEntry('links.duplicate'),
	'links.get': savvycalSchemaEntry('links.get'),
	'links.list': savvycalSchemaEntry('links.list'),
	'links.toggle': savvycalSchemaEntry('links.toggle'),
	'links.update': savvycalSchemaEntry('links.update'),
	'slots.list': savvycalSchemaEntry('slots.list'),
	'timeZones.get': savvycalSchemaEntry('timeZones.get'),
	'timeZones.list': savvycalSchemaEntry('timeZones.list'),
	'users.me': savvycalSchemaEntry('users.me'),
	'webhookSubscriptions.create': savvycalSchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.delete': savvycalSchemaEntry(
		'webhookSubscriptions.delete',
	),
	'webhookSubscriptions.get': savvycalSchemaEntry('webhookSubscriptions.get'),
	'webhookSubscriptions.list': savvycalSchemaEntry('webhookSubscriptions.list'),
	'workflowRules.list': savvycalSchemaEntry('workflowRules.list'),
	'workflows.list': savvycalSchemaEntry('workflows.list'),
} satisfies RequiredPluginEndpointSchemas<typeof savvycalEndpointsNested>;

export const savvycalEndpointMeta = {
	'events.cancel': {
		riskLevel: 'destructive',
		description:
			"Returns `404` when the event is already canceled or can't be canceled. This cancels the meeting and may notify its participants.",
	},
	'events.create': {
		riskLevel: 'destructive',
		description:
			"Note about time slots: You'll only be able to create events that match an available time slot for the underlying scheduling link. You can use the Get available time slots endpoint to query for time slots. Note about conferencing: For some conferencing providers (like Zoom), the meeting information is not guaranteed to appear in the response body. If our initial attempt to create the meeting room fails, we will retry and attach the information to event later. This books the slot on the scheduling link and can notify the invitees.",
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Get event in SavvyCal Meetings.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'When any filter value is invalid, such as an unparseable date, every filter uses its default.',
	},
	'links.create': {
		riskLevel: 'write',
		description: "Creates the link in the current user's personal scope.",
	},
	'links.createInScope': {
		riskLevel: 'write',
		description: 'Create a scheduling link in SavvyCal Meetings.',
	},
	'links.delete': {
		riskLevel: 'destructive',
		description: 'Returns the link with state `deleted`.',
	},
	'links.duplicate': {
		riskLevel: 'write',
		description: 'Duplicate a scheduling link in SavvyCal Meetings.',
	},
	'links.get': {
		riskLevel: 'read',
		description: 'Get a scheduling link in SavvyCal Meetings.',
	},
	'links.list': {
		riskLevel: 'read',
		description: 'List scheduling links in SavvyCal Meetings.',
	},
	'links.toggle': {
		riskLevel: 'destructive',
		description:
			"Disable an active or pending link, or enable a disabled or archived link. An enabled link that can't take bookings yet becomes `pending`.",
	},
	'links.update': {
		riskLevel: 'write',
		description: 'Update a scheduling link in SavvyCal Meetings.',
	},
	'slots.list': {
		riskLevel: 'read',
		description:
			'If the link organizer has configured multiple durations, we\'ll return all possible time slots for each duration. For example, if the organizer allows schedulers to book either 30 or 60 minutes, then you may see slots that start at the same time (or overlap) with different durations: ```javascript [ { start_at: "2021-06-01T00:00:00Z", end_at: "2021-06-01T00:30:00Z", duration: 30, rank: 1 }, { start_at: "2021-06-01T00:00:00Z", end_at: "2021-06-01T01:00:00Z", duration: 60, rank: 1 } ] ``` If the organizer is using ranked availability, then the response may include slots with different `rank` values: ```javascript [ // A slot with "first" preference { start_at: "2021-06-01T00:00:00Z", end_at: "2021-06-01T00:30:00Z", duration: 30, rank: 1 }, // A slot with "second" preference { start_at: "2021-06-01T03:00:00Z", end_at: "2021-06-01T03:30:00Z", duration: 60, rank: 2 } ] ``` Slots with rank `1` are those the organizer prefers the most. Slots with rank `2` (and higher) will include all the slot times from lower ranks, plus additional times available in that rank. This means if you want to get the "expanded" availability (e.g. up to rank 2), you simply need to filter the list for slots where `rank === 2` (not where `rank === 1 || rank === 2`). Here\'s some JavaScript pseudo-code to demonstrate: ```javascript const slots = await fetchSlots(); // Includes just the rank 1 times const preferredAvailability = slots.filter(({ rank }) => rank === 1); // Includes all rank 1 AND rank 2 times const expandedAvailability = slots.filter(({ rank }) => rank === 2); // Includes all rank 1, rank 2 and rank 3 times const moreExpandedAvailability = slots.filter(({ rank }) => rank === 3); ``` On a round robin link that rotates hosts evenly, the slots are the open times of the next host in the rotation.',
	},
	'timeZones.get': {
		riskLevel: 'read',
		description: 'Get time zone in SavvyCal Meetings.',
	},
	'timeZones.list': {
		riskLevel: 'read',
		description: 'List time zones in SavvyCal Meetings.',
	},
	'users.me': {
		riskLevel: 'read',
		description: 'Get current user in SavvyCal Meetings.',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Create webhook in SavvyCal Meetings. Deliveries go to the supplied URL. Copy the signing secret from SavvyCal after creating the subscription.',
	},
	'webhookSubscriptions.delete': {
		riskLevel: 'destructive',
		description: 'Delete webhook in SavvyCal Meetings.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'read',
		description: 'Get webhook in SavvyCal Meetings.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description: 'List webhooks in SavvyCal Meetings.',
	},
	'workflowRules.list': {
		riskLevel: 'read',
		description: 'List workflow rules in SavvyCal Meetings.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description: 'Returns the workflows in scopes the current user manages.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof savvycalEndpointsNested>;
